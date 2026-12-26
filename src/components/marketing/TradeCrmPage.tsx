import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { MetaEvent } from '@/components/MetaEvent';
import { TradeIcon } from '@/components/TradeIcon';
import { TradeTheme } from '@/components/TradeTheme';
import { getTheme } from '@/lib/trades';
import type { Trade } from '@/lib/types';
import { AppScreens, type AppScreen } from './AppScreens';
import { CompareTable } from './CompareTable';
import { SiteFooter } from './SiteFooter';
import { SlimHeader } from './SlimHeader';
import { StartFreeButton, TrustLine } from './StartFree';

export interface TradeCrmContent {
  trade: Trade;
  /** e.g. "HVAC CRM" — used in the FAQ heading and breadcrumb markup. */
  name: string;
  h1: string;
  intro: string;
  screensHeading: string;
  screens: AppScreen[];
  recordsHeading: string;
  records: string[][];
  stepsHeading: string;
  steps: { title: string; body: string }[];
  limitsIntro: string;
  limits: string[][];
  faq: { q: string; a: string }[];
  closing: string;
  links: { href: string; label: string }[];
}

/**
 * Layout for /for/<trade>/crm. The layout is shared; the words must not be.
 * Google treats near-identical pages with the trade name swapped as doorway
 * pages, so each trade gets its own records, steps, FAQ and screenshots.
 * Every page also says what Toolbelt doesn't do (dispatch, QuickBooks sync,
 * contact import, team logins): if one ships, update every page's limits + faq.
 */
export function TradeCrmPage({ content: c }: { content: TradeCrmContent }) {
  const label = getTheme(c.trade).label;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: c.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { name: 'Toolbelt', item: 'https://crewcraftapp.com' },
          { name: label, item: `https://crewcraftapp.com/for/${c.trade}` },
          { name: c.name, item: `https://crewcraftapp.com/for/${c.trade}/crm` },
        ].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
      },
    ],
  };

  return (
    <TradeTheme trade={c.trade}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MetaEvent
        event="ViewContent"
        params={{ content_name: `for-${c.trade}-crm`, content_category: 'trade-page' }}
      />
      <div className="overflow-x-hidden">
        <SlimHeader />

        <section className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-6 lg:pb-16">
          <nav aria-label="Breadcrumb">
            <Link
              href={`/for/${c.trade}`}
              className="eyebrow inline-flex items-center gap-2 transition hover:brightness-110"
            >
              <TradeIcon trade={c.trade} className="h-4 w-4" />
              Toolbelt for {label} contractors
            </Link>
          </nav>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
            {c.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{c.intro}</p>
          <div className="mt-7">
            <StartFreeButton />
          </div>
          <TrustLine className="mt-4" />
        </section>

        <section className="bg-paper-850">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">{c.screensHeading}</h2>
            <p className="mt-3 max-w-2xl text-ink-soft">
              Screens from the app. The customers are made up.
            </p>
            <AppScreens screens={c.screens} className="mt-8" />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">{c.recordsHeading}</h2>
          <div className="mt-8">
            <CompareTable
              caption="Customer records Toolbelt keeps, where they come from and what they are for"
              columns={['Record', 'How it gets there', 'What it’s good for']}
              rows={c.records}
            />
          </div>
        </section>

        <section className="bg-paper-850">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">{c.stepsHeading}</h2>
            <ol className="mt-8 space-y-6">
              {c.steps.map((s, i) => (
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
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">
            When you need something bigger
          </h2>
          <p className="mb-8 mt-3 max-w-2xl text-ink-soft">{c.limitsIntro}</p>
          <CompareTable
            caption="What Toolbelt does not do and what to use instead"
            columns={['What you need', 'Toolbelt', 'Look at instead']}
            rows={c.limits}
          />
        </section>

        <section className="bg-paper-850">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">{c.name} questions</h2>
            <div className="mt-6 space-y-6">
              {c.faq.map(({ q, a }) => (
                <div
                  key={q}
                  className="rounded-2xl border border-hairline bg-paper-800 p-5 shadow-card"
                >
                  <h3 className="font-bold text-ink">{q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-12 text-center sm:px-6 sm:py-20">
          <h2 className="text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
            {c.closing}
          </h2>
          <div className="mt-7 flex justify-center">
            <StartFreeButton />
          </div>
          <TrustLine className="mt-4" />
          <ul className="mt-12 space-y-3">
            {c.links.map((g) => (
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
