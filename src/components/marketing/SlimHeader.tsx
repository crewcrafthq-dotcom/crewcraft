import Link from 'next/link';

import { StartFreeButton } from './StartFree';
import { ToolbeltLockup } from './ToolbeltLockup';

/** Search landing pages' header: logo home, login, one CTA. */
export function SlimHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5 sm:px-6">
      <Link href="/" aria-label="Toolbelt by Crewcraft — home">
        <ToolbeltLockup />
      </Link>
      <div className="flex items-center gap-3">
        <Link href="/login" className="text-sm font-medium text-ink-soft transition hover:text-ink">
          Log in
        </Link>
        <StartFreeButton size="md" label="Start free" withArrow={false} />
      </div>
    </header>
  );
}
