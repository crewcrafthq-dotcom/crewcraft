import type Stripe from 'stripe';

/**
 * The subscription an invoice belongs to, or null for a one-off invoice.
 *
 * Stripe moved this from `invoice.subscription` to
 * `invoice.parent.subscription_details.subscription` in the 2025 "basil" API.
 * Webhook payloads follow the API version set on the endpoint in the Stripe
 * dashboard, not our SDK's, so either shape can arrive — read both.
 */
export function invoiceSubscriptionId(invoice: Stripe.Invoice): string | null {
  const ref =
    invoice.parent?.subscription_details?.subscription ??
    (invoice as { subscription?: string | { id: string } | null }).subscription ??
    null;
  return typeof ref === 'string' ? ref : ref?.id ?? null;
}
