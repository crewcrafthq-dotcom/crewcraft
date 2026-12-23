'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

import { StartFreeButton } from './StartFree';
import { ToolbeltLockup } from './ToolbeltLockup';

const ID = 'mobile-menu';

function setOpen(open: boolean) {
  const box = document.getElementById(ID) as HTMLInputElement | null;
  if (box) box.checked = open;
}

/** Enter/Space on a label acting as a button — labels only get this for free on click. */
function onKey(open: boolean) {
  return (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    setOpen(open);
  };
}

/**
 * The menu is a CSS checkbox toggle, NOT React state, on purpose: it has to
 * open on a slow phone before hydration, and when a script fails to load at
 * all. JavaScript only adds the niceties (Escape, close on link tap).
 * The button and the panel are separate so the panel can sit at the page root,
 * outside the hero's overflow clipping.
 */
export function MobileMenuButton() {
  return (
    <label
      htmlFor={ID}
      role="button"
      tabIndex={0}
      onKeyDown={onKey(true)}
      aria-label="Open menu"
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-ink transition hover:bg-paper-800 md:hidden"
    >
      <Menu className="h-6 w-6" />
    </label>
  );
}

/** Right slide-in mobile nav with a dark overlay backdrop. Render at page root. */
export function MobileMenuPanel({ links }: { links: { label: string; href: string }[] }) {
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      {/* scroll lock while open lives in globals.css, keyed on this id */}
      <input id={ID} type="checkbox" autoComplete="off" aria-hidden tabIndex={-1} className="peer hidden" />

      {/* overlay — above the cookie banner (z-50), below the demo modal (z-70) */}
      <label
        htmlFor={ID}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[55] bg-black/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 peer-checked:pointer-events-auto peer-checked:opacity-100"
      />

      {/* panel */}
      <aside className="invisible fixed right-0 top-0 z-[55] flex h-full w-[80%] max-w-xs translate-x-full flex-col overflow-y-auto border-l border-hairline bg-paper-900 p-6 shadow-lift transition-[transform,visibility] duration-300 ease-out-soft peer-checked:visible peer-checked:translate-x-0">
        <div className="flex items-center justify-between">
          <ToolbeltLockup />
          <label
            htmlFor={ID}
            role="button"
            tabIndex={0}
            onKeyDown={onKey(false)}
            aria-label="Close menu"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-ink transition hover:bg-paper-800"
          >
            <X className="h-6 w-6" />
          </label>
        </div>

        <nav className="mt-8 flex flex-col gap-1">
          {[...links, { label: 'Log in', href: '/login' }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="rounded-lg px-3 py-3 text-base font-medium text-ink-soft transition hover:bg-paper-800 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6">
          <StartFreeButton size="md" label="Start free" withArrow={false} className="w-full" />
        </div>
      </aside>
    </div>
  );
}
