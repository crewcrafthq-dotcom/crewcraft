'use client';

import { useState } from 'react';

import { Input, Label } from '@/components/ui/Field';
import { cn } from '@/lib/cn';
import { money } from '@/lib/format';
import { hvacEstimate, type HvacCalcInput } from '@/lib/hvac-calc';
import { StartFreeButton } from './StartFree';

type Key = keyof HvacCalcInput;

const COMMON = { laborRate: 110, markupPercent: 35, taxPercent: 0, depositPercent: 30 };

const PRESETS: { label: string; values: HvacCalcInput }[] = [
  { label: '3-ton changeout', values: { ...COMMON, laborHours: 8, materialsCost: 2435, otherCosts: 120 } },
  { label: 'Blower motor', values: { ...COMMON, laborHours: 2, materialsCost: 285, otherCosts: 0, depositPercent: 0 } },
  { label: 'Tune-up', values: { ...COMMON, laborHours: 1.5, materialsCost: 25, otherCosts: 0, depositPercent: 0 } },
];

const FIELDS: { key: Key; label: string; prefix?: string; suffix?: string }[] = [
  { key: 'laborHours', label: 'Labor hours', suffix: 'hr' },
  { key: 'laborRate', label: 'Labor rate', prefix: '$', suffix: '/hr' },
  { key: 'materialsCost', label: 'Equipment & materials (your cost)', prefix: '$' },
  { key: 'markupPercent', label: 'Markup on materials', suffix: '%' },
  { key: 'otherCosts', label: 'Permit, disposal, crane', prefix: '$' },
  { key: 'taxPercent', label: 'Sales tax', suffix: '%' },
  { key: 'depositPercent', label: 'Deposit to schedule', suffix: '%' },
];

const toText = (v: HvacCalcInput) =>
  Object.fromEntries(Object.entries(v).map(([k, n]) => [k, String(n)])) as Record<Key, string>;

/** Free, no-signup HVAC price calculator. Nothing typed here leaves the page. */
export function HvacCalculator() {
  const [preset, setPreset] = useState(PRESETS[0].label);
  // Text, not numbers, so "1." and an emptied field survive typing.
  const [text, setText] = useState(() => toText(PRESETS[0].values));

  const r = hvacEstimate(
    Object.fromEntries(Object.entries(text).map(([k, v]) => [k, parseFloat(v)])) as unknown as HvacCalcInput,
  );
  const markup = Math.max(0, parseFloat(text.markupPercent) || 0);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_360px]">
      <div className="rounded-2xl border border-hairline bg-paper-800 p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Start from an example job">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={preset === p.label}
              onClick={() => {
                setPreset(p.label);
                setText(toText(p.values));
              }}
              className={cn(
                'h-10 cursor-pointer rounded-lg border px-3.5 text-sm font-semibold transition',
                preset === p.label
                  ? 'border-accent bg-accent/10 text-accent-bright'
                  : 'border-hairline text-ink-soft hover:border-hairline-strong hover:text-ink',
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-mute">
          Example numbers, not market prices. Put your own in.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <Label htmlFor={`calc-${f.key}`}>{f.label}</Label>
              <div className="relative">
                {f.prefix ? (
                  <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-ink-mute">
                    {f.prefix}
                  </span>
                ) : null}
                <Input
                  id={`calc-${f.key}`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={text[f.key]}
                  onChange={(e) =>
                    setText((t) => ({ ...t, [f.key]: e.target.value.replace(/[^0-9.]/g, '') }))
                  }
                  className={cn(f.prefix && 'pl-8', f.suffix && 'pr-12')}
                />
                {f.suffix ? (
                  <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-sm text-ink-mute">
                    {f.suffix}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-paper-800 p-5 shadow-card sm:p-6">
        <dl className="space-y-2 text-sm" aria-live="polite">
          <Line label="Labor" value={money(r.labor)} />
          <Line label="Equipment & materials" value={money(r.materialsPrice)} />
          {r.other > 0 ? <Line label="Permit, disposal, crane" value={money(r.other)} /> : null}
          {r.tax > 0 ? <Line label="Sales tax" value={money(r.tax)} /> : null}
          <div className="!mt-4 flex items-center justify-between rounded-xl bg-accent px-4 py-3 text-accent-fg">
            <dt className="font-bold">Price to customer</dt>
            <dd className="text-lg font-bold tabular-nums">{money(r.total)}</dd>
          </div>
          {r.deposit > 0 ? (
            <div className="!mt-4 space-y-2">
              <Line label="Deposit" value={money(r.deposit)} />
              <Line label="Balance on completion" value={money(r.balance)} />
            </div>
          ) : null}
        </dl>
        {r.markupAmount > 0 ? (
          <p className="mt-4 border-t border-hairline pt-4 text-sm leading-relaxed text-ink-soft">
            Your {markup}% markup adds {money(r.markupAmount)}. That’s a{' '}
            {r.materialsMargin.toFixed(1)}% margin on materials, not {markup}%.
          </p>
        ) : null}
        <StartFreeButton size="md" label="Write it up as an estimate" className="mt-5 w-full" />
        <p className="mt-2 text-center text-xs text-ink-mute">
          Free account, no card. You’ll describe the job and get the line items written for you.
        </p>
      </div>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="font-semibold tabular-nums text-ink">{value}</dd>
    </div>
  );
}
