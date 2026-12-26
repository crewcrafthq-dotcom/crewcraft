import type { Metadata } from 'next';

import { TradeCrmPage, type TradeCrmContent } from '@/components/marketing/TradeCrmPage';

/** /for/plumbing/crm — aimed at "plumbing crm" searches from one- to few-truck shops. */

const TITLE = 'Plumbing CRM for Small Shops';
const DESCRIPTION =
  'A simple plumbing CRM: 2am requests answered, every water heater’s age on file, permits tracked and quotes chased for you. $29/mo flat, no per-user fees.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/for/plumbing/crm' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/for/plumbing/crm',
    siteName: 'Toolbelt by Crewcraft',
    type: 'website',
    images: ['/og.png'],
  },
};

const CONTENT: TradeCrmContent = {
  trade: 'plumbing',
  name: 'Plumbing CRM',
  h1: 'A plumbing CRM that knows how old their water heater is',
  intro:
    'Most of your next jobs are in houses you’ve already been to. Toolbelt keeps who called, what you quoted, what you installed and which permit is still open, all on your phone and mostly without typing it twice.',
  screensHeading: 'From the 2am leak to the signed-off permit',
  screens: [
    {
      src: '/screens/plumbing-leads.webp',
      alt: 'Lead inbox on a phone listing plumbing requests with names, phone numbers, what is leaking and one-tap Call and Email buttons',
      title: 'Requests land here',
      body: 'Your request page replies by email straight away. You see what’s wrong and tap to call.',
    },
    {
      src: '/screens/plumbing-customers.webp',
      alt: 'Customer list in Toolbelt with contact details and the amount won from each plumbing customer',
      title: 'Your customers, collected',
      body: 'Anyone you quote or invoice is added, with what they’ve been worth to you.',
    },
    {
      src: '/screens/plumbing-equipment.webp',
      alt: 'Equipment log listing water heaters and a sump pump by customer with brand, serial number, install year and notes',
      title: 'What you put in, and when',
      body: 'Log the heater once. In ten years you’ll know whose is about to go.',
    },
    {
      src: '/screens/plumbing-permits.webp',
      alt: 'Permit tracker listing plumbing jobs with permit numbers, status and inspection dates',
      title: 'Permits nobody forgets',
      body: 'Status by job, and an email to you the day before each inspection.',
    },
  ],
  recordsHeading: 'What’s worth keeping on a plumbing customer',
  records: [
    ['What’s in the house', 'You log the heater, softener or pump once', 'Calling before a 12-year-old tank lets go'],
    ['What you quoted', 'Saved with every estimate', 'Picking up the repipe they put off last year'],
    ['How they reached you', 'Website and lead page requests are marked', 'Knowing which button is bringing work in'],
    ['Open permits', 'You add the job and inspection date', 'Not having an inspector turn up to a locked door'],
    ['Paid or not', 'Marks itself when they pay online', 'Chasing the right people'],
  ],
  stepsHeading: 'A water heater job, start to finish',
  steps: [
    {
      title: '2:10am: no hot water, wet floor',
      body: 'They find your request page and fill it in. If they left an email they get a reply with your name and number straight away, and you get the details.',
    },
    {
      title: '7am: you call and quote',
      body: 'Send tank and tankless side by side from the garage. They pick one and sign on their phone.',
    },
    {
      title: 'The permit goes on the list',
      body: 'Add the inspection date and you’re emailed the day before it.',
    },
    {
      title: 'Job done, invoice out',
      body: 'The signed estimate becomes the invoice. If it goes overdue, up to two reminders go out without you.',
    },
    {
      title: 'The heater goes in the log',
      body: 'Brand, serial and year. Set a yearly reminder and they’ll get an email when it’s time for a check and a flush.',
    },
  ],
  limitsIntro:
    'Toolbelt suits a plumber who answers their own phone. Past that point, other tools do more.',
  limits: [
    ['You quote, you do the work, you chase the money', 'Yes, that’s who it’s for', 'Nothing. You’re in the right place'],
    ['Someone in the office moving trucks around all day', 'No dispatch board or live truck map', 'Housecall Pro, FieldPulse'],
    ['Calls recorded and logged to the customer', 'No phone system', 'A platform with call tracking'],
    ['Accounts in QuickBooks, kept in step', 'No QuickBooks sync', 'A platform with that integration'],
    ['A login for each plumber', 'One login per business', 'A platform with team accounts'],
  ],
  faq: [
    {
      q: 'What does a plumbing CRM do?',
      a: 'It keeps each customer’s details, quotes, invoices and what’s installed in their house in one place, so you can call back, quote again or follow up without hunting through texts and old paperwork.',
    },
    {
      q: 'Can it answer emergency requests at night?',
      a: 'It can answer the ones that come through your request page. If the customer leaves an email they get a reply straight away with your business name and phone number, and you’re emailed the details. It doesn’t answer phone calls.',
    },
    {
      q: 'Can I put the request form on my own website?',
      a: 'Yes. Toolbelt gives you a button to paste into your site. It opens your request page, and those leads are marked as coming from your website.',
    },
    {
      q: 'Can I bring in my existing customer list?',
      a: 'Not as an import. Customers are added when you quote or invoice them, so regulars show up quickly and one-off jobs from years ago stay where they are.',
    },
    {
      q: 'What does it cost?',
      a: '$29/mo flat, whether you send five quotes or fifty. There’s no contract, and your first 3 estimates are free with no card.',
    },
  ],
  closing: 'Put tomorrow’s first job in it',
  links: [
    { href: '/for/plumbing', label: 'The plumbing estimate app' },
    { href: '/blog/how-plumbers-price-water-heater-replacement', label: 'How to price a water heater replacement' },
    { href: '/blog/past-due-invoice-email', label: 'Past due invoice emails you can copy' },
  ],
};

export default function PlumbingCrmPage() {
  return <TradeCrmPage content={CONTENT} />;
}
