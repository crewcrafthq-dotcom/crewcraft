import type { Metadata } from 'next';

import { TradeCrmPage, type TradeCrmContent } from '@/components/marketing/TradeCrmPage';

/** /for/hvac/crm — aimed at "hvac crm" searches from one- to few-truck shops. */

const TITLE = 'HVAC CRM for Small Contractors';
const DESCRIPTION =
  'A simple HVAC CRM for small shops: customer history, equipment and filter log, and tune-up reminders that email themselves. $29/mo flat, no per-user fees.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/for/hvac/crm' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/for/hvac/crm',
    siteName: 'Toolbelt by Crewcraft',
    type: 'website',
    images: ['/og.png'],
  },
};

const CONTENT: TradeCrmContent = {
  trade: 'hvac',
  name: 'HVAC CRM',
  h1: 'The HVAC CRM for shops too small for a dispatcher',
  intro:
    'Toolbelt keeps your customers, their equipment and their next tune-up in one place on your phone. You don’t fill in a database. The customer list builds itself from the estimates and invoices you already send.',
  screensHeading: 'Look them up before you ring the doorbell',
  screens: [
    {
      src: '/screens/hvac-customers.webp',
      alt: 'Toolbelt customer list on a phone, showing each HVAC customer with contact details and the amount won',
      title: 'Everyone you’ve quoted',
      body: 'Write an estimate and the customer appears. Repeat customers are grouped by email.',
    },
    {
      src: '/screens/hvac-customer-history.webp',
      alt: 'One customer’s page: phone, email, address, totals quoted, won and collected, and a dated history of estimates and invoices',
      title: 'Their whole history',
      body: 'Every estimate and invoice, with what you quoted, won and collected.',
    },
    {
      src: '/screens/hvac-equipment.webp',
      alt: 'Equipment log listing HVAC units by customer with model, serial number, filter size, refrigerant and install year',
      title: 'What’s in the attic',
      body: 'Model, serial, filter size, refrigerant and install year, typed once and kept.',
    },
    {
      src: '/screens/hvac-reminders.webp',
      alt: 'Tune-up reminders listing customers with how often they repeat and the next date due',
      title: 'Who’s due a tune-up',
      body: 'The reminder email goes out on the date, then the next one sets itself.',
    },
  ],
  recordsHeading: 'What an HVAC CRM should remember for you',
  records: [
    [
      'Contact details',
      'Pulled from your estimates and invoices',
      'Calling them back without digging through texts',
    ],
    [
      'Job history',
      'Builds itself as you quote and invoice',
      'Knowing what you charged them last time',
    ],
    ['Equipment', 'You log each unit once', 'Showing up with the right filter on the truck'],
    [
      'Quote status',
      'Updates when they open, sign or decline',
      'Knowing who has read it and gone quiet',
    ],
    [
      'Tune-up dates',
      'You set the first date and how often',
      'Filling the slow weeks in spring and fall',
    ],
  ],
  stepsHeading: 'One customer, from first call to next spring',
  steps: [
    {
      title: 'The call comes in',
      body: 'You quote it from the driveway. Their name, number and address are saved with the estimate.',
    },
    {
      title: 'The quote goes quiet',
      body: 'You can see whether they opened it. Toolbelt sends up to two polite follow-ups, and you can switch them off on any estimate.',
    },
    {
      title: 'They sign and pay',
      body: 'The accepted estimate can become an invoice on its own, and it’s marked paid when they pay online.',
    },
    {
      title: 'You ask for the review',
      body: 'Add your review link, turn it on once, and the request goes out after the invoice is paid.',
    },
    {
      title: 'You see them again in spring',
      body: 'Log the unit, set a six-month reminder, and the next visit starts with an email you didn’t have to send.',
    },
  ],
  limitsIntro:
    'Plenty of HVAC CRMs are built for ten trucks and an office. If that’s you, buy one of those. Here’s where Toolbelt stops.',
  limits: [
    [
      'One person or a small crew, quoting from the truck',
      'Yes, this is who it’s for',
      'Nothing. You’re in the right place',
    ],
    [
      'A dispatcher sending several crews out each day',
      'No dispatch board or GPS tracking',
      'Housecall Pro, FieldPulse',
    ],
    [
      'Books that must sync with QuickBooks',
      'No QuickBooks sync',
      'A platform with that integration',
    ],
    [
      'Office staff who each need their own login',
      'One login per business',
      'A platform with team accounts',
    ],
    ['Thousands of contacts to bring across', 'No contact import', 'Keep your current CRM'],
  ],
  faq: [
    {
      q: 'What is an HVAC CRM?',
      a: 'It’s where an HVAC company keeps its customers: who they are, what you quoted and did, what equipment they own, and when they’re due another visit. CRM stands for customer relationship management.',
    },
    {
      q: 'Does a one-truck HVAC shop need a CRM?',
      a: 'You need the information, not necessarily the software. If you can find a customer’s last price, unit model and filter size in under a minute, what you have works. If that means scrolling through texts, a simple CRM will save you time on every callback.',
    },
    {
      q: 'Do I have to enter all my customers first?',
      a: 'No. Customers appear as you write estimates and invoices, so the list grows with the work. There’s no contact import, so older customers show up the next time you quote them.',
    },
    {
      q: 'How much does it cost?',
      a: '$29/mo flat, with no per-user fees and no contract. Your first 3 estimates are free with no card, so you can see your own customers in it before paying.',
    },
    {
      q: 'Can I use it alongside the software I already have?',
      a: 'Yes. Keep your accounting or dispatch software and use Toolbelt for quoting, follow-ups and tune-up reminders. It doesn’t sync with other systems, so the two stay separate.',
    },
  ],
  closing: 'Quote one job and see your first customer in it',
  links: [
    {
      href: '/blog/hvac-maintenance-plans-recurring-revenue',
      label: 'HVAC maintenance plans: what to include and charge',
    },
    {
      href: '/blog/hvac-fall-tune-up-season',
      label: 'Turning fall tune-ups into a winter of work',
    },
    { href: '/for/hvac#calculator', label: 'Free HVAC estimate calculator' },
  ],
};

export default function HvacCrmPage() {
  return <TradeCrmPage content={CONTENT} />;
}
