import type { ReactNode } from "react";

interface ProviderLogoItem {
  name: string;
  mark: ReactNode;
}

const FEATURED_PROVIDERS: ProviderLogoItem[] = [
  {
    name: "GitHub",
    mark: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="size-[18px]" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10 1.8a8.2 8.2 0 0 0-2.59 15.98c.41.08.56-.18.56-.4v-1.4c-2.28.5-2.76-1.1-2.76-1.1-.37-.95-.91-1.2-.91-1.2-.75-.51.06-.5.06-.5.83.06 1.26.85 1.26.85.73 1.26 1.93.9 2.4.69.07-.53.29-.9.52-1.1-1.82-.21-3.73-.91-3.73-4.05 0-.9.32-1.63.84-2.2-.08-.2-.36-1.04.08-2.17 0 0 .69-.22 2.25.84a7.8 7.8 0 0 1 4.1 0c1.56-1.06 2.25-.84 2.25-.84.44 1.13.16 1.97.08 2.17.52.57.84 1.3.84 2.2 0 3.15-1.92 3.84-3.74 4.04.3.26.56.76.56 1.54v2.28c0 .22.15.48.57.4A8.2 8.2 0 0 0 10 1.8Z"
        />
      </svg>
    ),
  },
  {
    name: "Vercel",
    mark: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="size-[16px]" aria-hidden="true">
        <path d="M10 3 18 16.5H2L10 3Z" />
      </svg>
    ),
  },
  {
    name: "Cloudflare",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-[18px]" aria-hidden="true">
        <path d="M5.5 14.5h9.2a3.3 3.3 0 0 0 .5-6.56A4.8 4.8 0 0 0 6 6.8a3.8 3.8 0 0 0-.5 7.7Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    mark: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="size-[16px]" aria-hidden="true">
        <path d="M11.1 2.4 4.2 11h5.1l-.4 6.6 6.9-8.6h-5.1l.4-6.6Z" />
      </svg>
    ),
  },
  {
    name: "Sentry",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-[17px]" aria-hidden="true">
        <path d="M10 3.2 17 15.5h-3.4a4.6 4.6 0 0 0-4.6-4.6" />
        <path d="M6.4 9.5 3 15.5h3.2a2.2 2.2 0 0 1 2.2-2.2" />
      </svg>
    ),
  },
  {
    name: "Stripe",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="size-[17px]" aria-hidden="true">
        <rect x="3" y="4.5" width="14" height="11" rx="2.5" />
        <path d="M3 8.5h14" />
      </svg>
    ),
  },
];

export function StackStrip() {
  return (
    <section aria-label="Zero-migration infrastructure connectors" className="pt-12 sm:pt-14">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <ul className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURED_PROVIDERS.map((provider) => (
            <li
              key={provider.name}
              className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.02em] text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {provider.mark}
              <span>{provider.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
