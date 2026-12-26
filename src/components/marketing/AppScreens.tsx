import { cn } from '@/lib/cn';

export interface AppScreen {
  src: string;
  alt: string;
  title: string;
  body: string;
}

/** Real app screenshots (390×590 @2x) of the shipped UI, with made-up customers. */
export function AppScreens({ screens, className }: { screens: AppScreen[]; className?: string }) {
  return (
    <ul
      className={cn(
        'grid gap-8 sm:grid-cols-2',
        screens.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4',
        className,
      )}
    >
      {screens.map((s) => (
        <li key={s.src}>
          {/* Plain <img>: already sized and compressed, no optimizer needed. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.src}
            alt={s.alt}
            width={780}
            height={1180}
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-full max-w-[300px] rounded-2xl border border-hairline-strong shadow-card"
          />
          <h3 className="mt-4 font-bold text-ink">{s.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
        </li>
      ))}
    </ul>
  );
}
