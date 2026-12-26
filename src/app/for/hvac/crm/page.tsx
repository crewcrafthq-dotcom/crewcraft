import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { AppScreens, type AppScreen } from '@/components/marketing/AppScreens';
import { CompareTable } from '@/components/marketing/CompareTable';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import { SlimHeader } from '@/components/marketing/SlimHeader';
import { StartFreeButton, TrustLine } from '@/components/marketing/StartFree';
import { MetaEvent } from '@/components/MetaEvent';
import { TradeIcon } from '@/components/TradeIcon';
import { TradeTheme } from '@/components/TradeTheme';

/**
 * /for/hvac/crm — aimed at "hvac crm" searches from one- to few-truck shops.
 * Keep it honest: every feature here ships today, and the page says out loud
 * what Toolbelt doesn't do (dispatch, QuickBooks sync, import, team logins).
 * If one of those ships, update LIMITS and FAQ together.
 */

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

const SCREENS: AppScreen[] = [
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
];

const RECORDS = [
  ['Contact details', 'Pulled from your estimates and invoices', 'Calling them back without digging through texts'],
  ['Job history', 'Builds itself as you quote and invoice', 'Knowing what you charged them last time'],
  ['Equipment', 'You log each unit once', 'Showing up with the right filter on the truck'],
  ['Quote status', 'Updates when they open, sign or decline', 'Knowing who has read it and gone quiet'],
  ['Tune-up dates', 'You set the first date and how often', 'Filling the slow weeks in spring and fall'],
];

const STEPS = [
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
];

const LIMITS = [
  ['One person or a small crew, quoting from the truck', 'Yes, this is who it’s for', 'Nothing. You’re in the right place'],
  ['A dispatcher sending several crews out each day', 'No dispatch board or GPS tracking', 'Housecall Pro, FieldPulse'],
  ['Books that must sync with QuickBooks', 'No QuickBooks sync', 'A platform with that integration'],
  ['Office staff who each need their own login', 'One login per business', 'A platform with team accounts'],
  ['Thousands of contacts to bring across', 'No contact import', 'Keep your current CRM'],
];

const FAQ = [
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
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Toolbelt', item: 'https://crewcraftapp.com' },
        { '@type': 'ListItem', position: 2, name: 'HVAC', item: 'https://crewcraftapp.com/for/hvac' },
        { '@type': 'ListItem', position: 3, name: 'HVAC CRM', item: 'https://crewcraftapp.com/for/hvac/crm' },
      ],
    },
  ],
};

const GUIDES = [
  { href: '/blog/hvac-maintenance-plans-recurring-revenue', label: 'HVAC maintenance plans: what to include and charge' },
  { href: '/blog/hvac-fall-tune-up-season', label: 'Turning fall tune-ups into a winter of work' },
  { href: '/for/hvac#calculator', label: 'Free HVAC estimate calculator' },
];

export default function HvacCrmPage() {
  return (
    <TradeTheme trade="hvac">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <MetaEvent
        event="ViewContent"
        params={{ content_name: 'for-hvac-crm', content_category: 'trade-page' }}
      />
      <div className="overflow-x-hidden">
        <SlimHeader />

        <section className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-6 lg:pb-16">
          <nav aria-label="Breadcrumb">
            <Link
              href="/for/hvac"
              className="eyebrow inline-flex items-center gap-2 transition hover:brightness-110"
            >
              <TradeIcon trade="hvac" className="h-4 w-4" />
              Toolbelt for HVAC contractors
            </Link>
          </nav>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
            The HVAC CRM for shops too small for a dispatcher
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Toolbelt keeps your customers, their equipment and their next tune-up in one place on
            your phone. You don’t fill in a database. The customer list builds itself from the
            estimates and invoices you already send.
          </p>
          <div className="mt-7">
            <StartFreeButton />
          </div>
          <TrustLine className="mt-4" />
        </section>

        <section className="bg-paper-850">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Look them up before you ring the doorbell
            </h2>
            <p className="mt-3 max-w-2xl text-ink-soft">
              Screens from the app. The customers are made up.
            </p>
            <AppScreens screens={SCREENS} className="mt-8" />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            What an HVAC CRM should remember for you
          </h2>
          <div className="mt-8">
            <CompareTable
              caption="Customer records Toolbelt keeps, where they come from and what they are for"
              columns={['Record', 'How it gets there', 'What it’s good for']}
              rows={RECORDS}
            />
          </div>
        </section>

        <section className="bg-paper-850">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              One customer, from first call to next spring
            </h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-accent font-bold text-accent-fg">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-ink">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">When you need something bigger</h2>
          <p className="mb-8 mt-3 max-w-2xl text-ink-soft">
            Plenty of HVAC CRMs are built for ten trucks and an office. If that’s you, buy one of
            those. Here’s where Toolbelt stops.
          </p>
          <CompareTable
            caption="What Toolbelt does not do and what to use instead"
            columns={['What you need', 'Toolbelt', 'Look at instead']}
            rows={LIMITS}
          />
        </section>

        <section className="bg-paper-850">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">HVAC CRM questions</h2>
            <div className="mt-6 space-y-6">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="rounded-2xl border border-hairline bg-paper-800 p-5 shadow-card">
                  <h3 className="font-bold text-ink">{q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-12 text-center sm:px-6 sm:py-20">
          <h2 className="text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
            Quote one job and see your first customer in it
          </h2>
          <div className="mt-7 flex justify-center">
            <StartFreeButton />
          </div>
          <TrustLine className="mt-4" />
          <ul className="mt-12 space-y-3">
            {GUIDES.map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent-bright transition hover:brightness-110"
                >
                  {g.label}
                  <ArrowRight className="h-3.5 w-3.5 flex-none transition duration-150 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <SiteFooter />
      </div>
    </TradeTheme>
  );
}
