import type { PostMeta } from './types';

export const meta: PostMeta = {
  slug: 'past-due-invoice-email',
  title: 'Past due invoice email: three to copy, and when to send each',
  metaTitle: 'Past Due Invoice Email Templates',
  description:
    'Three past due invoice emails for contractors, for day 3, day 10 and day 30. Copy the wording, see what to put in the subject line, and what to leave out.',
  published: '2026-12-26',
  readingMinutes: 5,
  topic: 'Getting paid',
  faq: [
    {
      q: 'How do you politely ask for a past due payment?',
      a:
        'Assume they missed it. Name the job, the amount and the due date, link to the invoice again, and ask them to tell you if something looks wrong. Two or three sentences is enough.',
    },
    {
      q: 'When should you send the first past due email?',
      a:
        'About three days after the due date. That leaves time for a payment already on its way to land, and the job is still fresh enough that nobody has to look it up.',
    },
    {
      q: 'Should you mention a late fee?',
      a:
        'Only if it was in the terms they signed. If it was, name the amount and the date it applies in the day 30 email. If it was not, leave it out, because it gives them something to argue about besides the bill.',
    },
  ],
};

export function Body() {
  return (
    <>
      <p>
        A good <strong>past due invoice email</strong> is short, says exactly what is owed, and
        links to the invoice. Send the first one three days after the due date, a firmer one around
        day 10 with a phone call, and a formal one at day 30. Here are all three. Change the parts
        in brackets.
      </p>

      <h2>Day 3: they probably missed it</h2>
      <p>
        <strong>Subject:</strong> Invoice [INV-1042] for the [water heater]
      </p>
      <blockquote>
        <p>Hi [Sarah],</p>
        <p>
          Just a note that invoice [INV-1042] for the [water heater replacement] was due on [March
          3]. The total is [$2,180].
        </p>
        <p>
          You can see it and pay here: [link]. If you’ve already sent it, thank you, and ignore
          this. If anything on it looks off, reply and I’ll sort it out.
        </p>
        <p>[Mike, Ellison Plumbing, phone number]</p>
      </blockquote>
      <p>
        The last line matters most. Some late invoices are late because the customer has a question
        and doesn’t want an awkward conversation. This gives them an easy way to ask it.
      </p>

      <h2>Day 10: call, then send this</h2>
      <p>
        Phone first. If you reach them, the email confirms what you agreed. If you don’t, it shows
        that you tried.
      </p>
      <p>
        <strong>Subject:</strong> [INV-1042], now 10 days past due
      </p>
      <blockquote>
        <p>Hi [Sarah],</p>
        <p>
          I tried calling today about invoice [INV-1042] for [$2,180], which was due on [March 3].
        </p>
        <p>
          Is there a problem with the work or the invoice? If so, I’d like to fix it. If it’s just
          timing, tell me what date works, or we can split it into two payments.
        </p>
        <p>Here’s the invoice again: [link].</p>
        <p>[Mike, Ellison Plumbing, phone number]</p>
      </blockquote>
      <p>
        Offer the split only if you mean it. If they take it, reply with both dates and both amounts
        so it’s in writing.
      </p>

      <h2>Day 30: the formal one</h2>
      <p>
        This email may be read by someone other than the customer later on, so keep it to facts and
        leave out how you feel about it.
      </p>
      <p>
        <strong>Subject:</strong> Final notice: invoice [INV-1042], [$2,180]
      </p>
      <blockquote>
        <p>Dear [Sarah Whitlock],</p>
        <p>
          Invoice [INV-1042] for [water heater replacement at 14 Pine St], completed on [February
          26], is 30 days past due. The amount owed is [$2,180].
        </p>
        <p>
          I emailed on [March 6] and called and emailed on [March 13]. The signed estimate and the
          invoice are attached.
        </p>
        <p>
          Please pay in full by [April 12]. If it isn’t paid by then, I’ll look at the options open
          to me, which may include small claims court or a lien where the law allows it.
        </p>
        <p>[Mike Ellison, Ellison Plumbing, license number, phone number]</p>
      </blockquote>
      <p>
        Lien deadlines are short, vary by state and often run from your last day on site, so don’t
        wait for day 30 to look yours up. For what comes after this email, see{' '}
        <a href="/blog/what-to-do-when-a-customer-wont-pay">what to do when a customer won’t pay</a>.
      </p>

      <h2>What goes in the subject line</h2>
      <p>
        The invoice number and the job. “Following up” gets skipped, and “URGENT” reads like spam or
        a threat. “Invoice INV-1042 for the water heater” tells them what it is before they open it,
        and they can find it again when they sit down to pay.
      </p>

      <h2>What to leave out</h2>
      <ul>
        <li>
          <strong>Your own bills.</strong> “I have a crew to pay” is true, but it moves the talk
          away from what they owe.
        </li>
        <li>
          <strong>Apologies.</strong> You did the work. “Sorry to bother you” makes paying you sound
          optional.
        </li>
        <li>
          <strong>Threats you won’t carry out.</strong> Mention court once, at day 30, and only if
          you’d go.
        </li>
        <li>
          <strong>A late fee they never agreed to.</strong> Put it in your{' '}
          <a href="/blog/contractor-payment-terms">payment terms</a> before the next job instead.
        </li>
      </ul>

      <h2>Getting the first one out without remembering</h2>
      <p>
        The day 3 email is the easiest to write and the easiest to forget. Toolbelt sends it for you:
        when an invoice passes its due date, the customer gets a reminder with a link back to it, and
        a second one if it stays quiet. It stops at two, because after that it should be you on the
        phone. You can turn it off for any invoice. Three free estimates, no card.
      </p>

      <p>
        Fewer invoices go late in the first place when you{' '}
        <a href="/blog/contractor-deposits-how-much-to-ask">take a deposit</a> and{' '}
        <a href="/blog/how-to-get-paid-faster-as-a-contractor">invoice the day you finish</a>.
      </p>
    </>
  );
}
