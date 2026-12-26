'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { toast } from '@/components/ui/toast';
import { cn } from '@/lib/cn';
import { BUTTON_LABELS, buttonSnippet, type ButtonLabel } from '@/lib/embed';

const WHERE = [
  ['WordPress', 'Edit the page, add a “Custom HTML” block, paste.'],
  ['Wix', 'Add Elements → Embed Code → Embed HTML, paste.'],
  ['Squarespace', 'Edit the page, add a “Code” block, paste.'],
  ['Someone else runs it', 'Send them the code. They’ll know what to do with it.'],
];

/** Builds the copy-paste button for the contractor's own website, with a live preview. */
export function WebsiteButton({
  leadUrl,
  accent,
  accentFg,
}: {
  leadUrl: string;
  accent: string;
  accentFg: string;
}) {
  const [label, setLabel] = useState<ButtonLabel>(BUTTON_LABELS[0]);
  const [credit, setCredit] = useState(true);
  const [copied, setCopied] = useState(false);
  const code = buttonSnippet({ leadUrl, label, accent, accentFg, credit });

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast('Button code copied. Paste it into your website.');
    } catch {
      toast('Could not copy. Press and hold the code to select it.', 'error');
    }
  }

  return (
    <section className="mt-5 rounded-2xl border border-hairline bg-paper-800 p-5 shadow-card">
      <h2 className="text-lg font-bold text-ink">Put a button on your website</h2>
      <p className="mt-1 max-w-2xl text-sm text-ink-soft">
        Visitors tap it, fill in the form, and the lead lands in your inbox below. Pick the wording,
        copy the code, paste it into your site.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Button wording">
        {BUTTON_LABELS.map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={label === l}
            onClick={() => setLabel(l)}
            className={cn(
              'h-10 cursor-pointer rounded-lg border px-3.5 text-sm font-semibold transition',
              label === l
                ? 'border-accent bg-accent/10 text-accent-bright'
                : 'border-hairline text-ink-soft hover:border-hairline-strong hover:text-ink',
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* white, because that's what most websites are */}
        <div className="grid min-h-[132px] place-items-center rounded-xl border border-hairline bg-white p-5">
          {/* Same string they paste, so the preview can't drift from the code.
              Built from fixed labels, our theme colors and our own URL, escaped. */}
          <div dangerouslySetInnerHTML={{ __html: code }} />
        </div>
        <div className="min-w-0">
          <pre
            tabIndex={0}
            aria-label="Button code"
            className="max-h-[132px] overflow-auto whitespace-pre-wrap break-all rounded-xl border border-hairline bg-paper-850 p-3 font-mono text-xs leading-relaxed text-ink-soft"
          >
            {code}
          </pre>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
          <input
            type="checkbox"
            checked={credit}
            onChange={(e) => setCredit(e.target.checked)}
            className="h-5 w-5 accent-[rgb(var(--accent))]"
          />
          Show the small “Powered by Toolbelt” link
        </label>
        <Button onClick={copy} size="sm">
          {copied ? <Check /> : <Copy />}
          {copied ? 'Copied' : 'Copy button code'}
        </Button>
      </div>

      <details className="mt-4 border-t border-hairline pt-4 text-sm">
        <summary className="cursor-pointer font-semibold text-ink">Where do I paste it?</summary>
        <dl className="mt-3 space-y-2">
          {WHERE.map(([site, how]) => (
            <div key={site} className="sm:flex sm:gap-3">
              <dt className="font-semibold text-ink sm:w-44 sm:flex-none">{site}</dt>
              <dd className="text-ink-soft">{how}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-ink-soft">
          Already have a button you like? Copy your public link above and point the button at that.
        </p>
      </details>
    </section>
  );
}
