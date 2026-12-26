import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { AppScreens, type AppScreen } from './AppScreens';
import { CompareTable } from './CompareTable';
import { HvacCalculator } from './HvacCalculator';

const SCREENS: AppScreen[] = [
  {
    src: '/screens/hvac-line-items.webp',
    alt: 'Toolbelt estimate builder on a phone: labor and materials lines for a 3-ton condenser and coil changeout, each with quantity and price',
    title: 'Check the lines',
    body: 'Labor and materials come back split out. Change any price, quantity or description before it goes anywhere.',
  },
  {
    src: '/screens/hvac-customer-estimate.webp',
    alt: 'The estimate a homeowner sees on their phone: scope of work, then itemized labor and materials for an HVAC changeout',
    title: 'The homeowner gets this',
    body: 'A link, not an attachment. Your company name at the top, the work in plain English, and every line priced.',
  },
  {
    src: '/screens/hvac-sign.webp',
    alt: 'Bottom of the estimate: total, deposit due, balance due, and a box where the homeowner types their full name to e-sign',
    title: 'They sign from the couch',
    body: 'Typing their name accepts it. Connect your Stripe and they can pay the deposit right after.',
  },
];

const APP_TYPES = [
  [
    'Estimate app',
    'Service calls, repairs and residential changeouts you can describe out loud',
    'Turns the job into a priced, signable quote on your phone',
    'No duct takeoffs from drawings, no dispatch board',
    'Toolbelt',
  ],
  [
    'Takeoff software',
    'Commercial and new-construction bids off a plan set',
    'Counts and measures duct, pipe and fittings from drawings',
    'Slow for a capacitor or a changeout; built for a desk',
    'PlanSwift, STACK',
  ],
  [
    'All-in-one field service platform',
    'Shops with a dispatcher and several crews',
    'Runs scheduling, dispatch, quoting and invoicing in one system',
    'More setup, and more than a one- or two-truck shop may need',
    'Housecall Pro, FieldPulse, ServiceTitan',
  ],
  [
    'Load calculation app',
    'Sizing the replacement before you price it',
    'Works out heating and cooling loads',
    'Doesn’t price the job or write the quote',
    'Manual J tools',
  ],
  [
    'Spreadsheet',
    'Checking your own numbers',
    'Whatever you build it to do',
    'Awkward on a phone, no signature, no follow-up',
    'Excel, Google Sheets',
  ],
];

/** HVAC-only sections of /for/hvac: calculator, real screens, and which kind of app fits. */
export function HvacExtras() {
  return (
    <>
      <section id="calculator" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">Free HVAC estimate calculator</h2>
        <p className="mb-8 mt-3 max-w-2xl text-ink-soft">
          Price a job from your own labor rate, material cost and markup. No signup, and nothing you
          type is saved.
        </p>
        <HvacCalculator />
      </section>

      <section className="bg-paper-850">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">What it looks like on your phone</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Screens from the app. The company and customer are made up.
          </p>
          <AppScreens screens={SCREENS} className="mt-8" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold text-ink sm:text-3xl">
          Which kind of HVAC estimating app do you need?
        </h2>
        <p className="mb-8 mt-3 max-w-2xl text-ink-soft">
          “HVAC app” covers five different tools. If your quotes start in a driveway you want the
          first one. If they start with a set of drawings, you want the second.
        </p>
        <CompareTable
          caption="Types of HVAC estimating app compared"
          columns={['Type', 'Best for', 'What it does', 'Where it stops', 'Examples']}
          rows={APP_TYPES}
        />
        <Link
          href="/for/hvac/crm"
          className="group mt-8 inline-flex items-center gap-1.5 font-semibold text-accent-bright transition hover:brightness-110"
        >
          Need customer and equipment history too? See the HVAC CRM
          <ArrowRight className="h-4 w-4 transition duration-150 group-hover:translate-x-0.5" />
        </Link>
      </section>
    </>
  );
}
