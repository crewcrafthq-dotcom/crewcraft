import Stripe from 'stripe';
import { beforeEach, describe, expect, it, vi } from 'vitest';

/** Posts signed events at the real route; only the DB, Stripe reads and mail are faked. */

const h = vi.hoisted(() => ({
  row: {} as Record<string, unknown>,
  status: 'past_due',
  retrieve: vi.fn(),
  send: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('@/lib/email/send', () => ({ sendAppEmail: h.send }));
vi.mock('@/lib/supabase/admin', () => ({
  createAdminClient: () => ({
    from: () => ({
      update: (patch: Record<string, unknown>) => ({
        eq: async () => {
          Object.assign(h.row, patch);
          return { error: null };
        },
      }),
      select: () => ({
        eq: () => ({ maybeSingle: async () => ({ data: { ...h.row }, error: null }) }),
      }),
    }),
  }),
}));
vi.mock('@/lib/stripe', () => ({
  getStripe: () => ({ webhooks: stripe.webhooks, subscriptions: { retrieve: h.retrieve } }),
}));

const SECRET = 'whsec_test';
const stripe = new Stripe('sk_test_x');

const current = { parent: { type: 'subscription_details', subscription_details: { subscription: 'sub_1' } } };
const legacy = { subscription: 'sub_1' };

async function post(type: string, invoice: Record<string, unknown>) {
  const { POST } = await import('./route');
  const payload = JSON.stringify({
    id: 'evt_1',
    object: 'event',
    type,
    data: {
      object: {
        object: 'invoice',
        customer: 'cus_1',
        billing_reason: 'subscription_cycle',
        attempt_count: 1,
        next_payment_attempt: 1_800_000_000,
        ...invoice,
      },
    },
  });
  const signature = stripe.webhooks.generateTestHeaderString({ payload, secret: SECRET });
  const res = await POST(
    new Request('http://x/api/stripe/webhook', {
      method: 'POST',
      body: payload,
      headers: { 'stripe-signature': signature },
    }) as never,
  );
  expect(res.status).toBe(200);
}

beforeEach(() => {
  process.env.STRIPE_WEBHOOK_SECRET = SECRET;
  h.row = { name: 'Summit HVAC', email: 'owner@example.com', grace_until: null };
  h.status = 'past_due';
  h.send.mockReset().mockResolvedValue({});
  h.retrieve.mockReset().mockImplementation(async (id: string) => ({ id, status: h.status }));
});

describe('invoice.payment_failed', () => {
  it.each([
    ['current', current],
    ['legacy', legacy],
  ])('emails the contractor and keeps Pro (%s payload shape)', async (_n, shape) => {
    await post('invoice.payment_failed', shape);
    expect(h.retrieve).toHaveBeenCalledWith('sub_1');
    expect(h.send).toHaveBeenCalledTimes(1);
    expect(h.send.mock.calls[0][0]).toMatchObject({ to: 'owner@example.com' });
    expect(h.send.mock.calls[0][0].html).toContain('Nothing has been switched off');
    expect(h.row).toMatchObject({ plan: 'pro', subscription_status: 'past_due' });
    expect(h.row.grace_until).toBeTruthy();
  });

  it('stays quiet on middle retries and never moves the deadline', async () => {
    await post('invoice.payment_failed', current);
    const deadline = h.row.grace_until;
    await post('invoice.payment_failed', { ...current, attempt_count: 2 });
    expect(h.send).toHaveBeenCalledTimes(1);
    expect(h.row.grace_until).toBe(deadline);
  });

  it('sends a final notice that promises no date', async () => {
    h.status = 'canceled';
    await post('invoice.payment_failed', { ...current, attempt_count: 4, next_payment_attempt: null });
    expect(h.send.mock.calls[0][0].subject).toContain('Last try');
    expect(h.send.mock.calls[0][0].html).not.toContain('Nothing has been switched off');
    expect(h.row.plan).toBe('free');
  });

  it('ignores a declined first payment and one-off invoices', async () => {
    await post('invoice.payment_failed', { ...current, billing_reason: 'subscription_create' });
    await post('invoice.payment_failed', { parent: null });
    expect(h.send).not.toHaveBeenCalled();
    expect(h.row.grace_until).toBeNull();
  });
});

it('invoice.payment_succeeded closes the grace window', async () => {
  h.row.grace_until = '2099-01-01T00:00:00.000Z';
  h.status = 'active';
  await post('invoice.payment_succeeded', current);
  expect(h.row).toMatchObject({ plan: 'pro', subscription_status: 'active', grace_until: null });
});
