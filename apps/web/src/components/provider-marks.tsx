import type { ProviderId } from "@/lib/stack";

export type BrandMarkId = ProviderId | "claude" | "codex" | "cursor";

export function BrandMark({
  id,
  className = "size-7",
}: {
  id: BrandMarkId;
  className?: string;
}) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3.5L22 20.5H2L12 3.5Z" />
        </svg>
      );

    case "railway":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-9.95 9h14.4c1.55 0 2.72 1.24 2.5 2.77a2.5 2.5 0 0 1-2.48 2.15H3.14A10 10 0 0 0 12 22a10 10 0 1 0 0-20Zm-5.2 6.2h7.6a3.4 3.4 0 0 1 3.22 2.3H6.8c-.44 0-.8-.36-.8-.8v-.7c0-.44.36-.8.8-.8Z" />
        </svg>
      );

    case "cloudflare":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16.95 17.5H6.4a3.4 3.4 0 0 1-.42-6.77 5.25 5.25 0 0 1 10.18-.9 3.65 3.65 0 0 1 4.46 3.57 3.85 3.85 0 0 1-3.67 4.1Z" />
        </svg>
      );

    case "supabase":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.52 21.46c-.57.72-1.73.32-1.74-.6l-.15-8.57h8.23c1.49 0 2.32 1.72 1.39 2.89l-7.73 6.28Z" />
          <path
            d="M10.48 2.54c.57-.72 1.73-.32 1.74.6l.15 8.57H4.14c-1.49 0-2.32-1.72-1.39-2.89l7.73-6.28Z"
            fillOpacity="0.72"
          />
        </svg>
      );

    case "upstash":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M4.5 14.5a7.5 7.5 0 0 1 15 0" />
          <path d="M8 14.5a4 4 0 0 1 8 0" />
          <circle cx="12" cy="14.5" r="1.4" fill="currentColor" stroke="none" />
          <path d="M6.5 18.5h11" strokeOpacity="0.65" />
        </svg>
      );

    case "sentry":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.26 3.72a1.45 1.45 0 0 0-2.52 0L6.6 10.9a9.1 9.1 0 0 1 6.72 8.43h2.15a11.2 11.2 0 0 0-7.92-10.3l2.22-3.85a.35.35 0 0 1 .6 0l8.04 13.93a.35.35 0 0 1-.3.53h-2.64v2h3.07a1.95 1.95 0 0 0 1.69-2.92L13.26 3.72ZM5.4 13.02l-2.83 4.9A1.95 1.95 0 0 0 4.26 20.8h5.35a6.85 6.85 0 0 0-4.2-7.78Zm-.78 5.78 1.25-2.16a4.7 4.7 0 0 1 1.62 2.16H4.62Z" />
        </svg>
      );

    case "posthog":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4 17.5h16v-2.2H4v2.2Zm1.4-4.2h2.8V9.2H5.4v4.1Zm4.4 0h2.8V6.5H9.8v6.8Zm4.4 0H17V10.4h-2.8v2.9Zm4.2 0H20v-4.8h-1.6v4.8Z" />
        </svg>
      );

    case "better-stack":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3.5 3.5 8.2 12 12.9l8.5-4.7L12 3.5Zm0 11.9-6.6-3.65L3.5 12.8 12 17.5l8.5-4.7-1.9-1.05L12 15.4Zm0 3.7-6.6-3.65L3.5 16.5 12 21.2l8.5-4.7-1.9-1.05L12 19.1Z" />
        </svg>
      );

    case "stripe":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M11.34 9.52c0-.7.58-.97 1.54-.97 1.38 0 3.12.42 4.5 1.16V5.5c-1.5-.6-2.99-.84-4.5-.84-3.68 0-6.12 1.92-6.12 5.13 0 5.01 6.9 4.21 6.9 6.37 0 .83-.72 1.1-1.72 1.1-1.49 0-3.4-.61-4.91-1.44v4.26c1.67.72 3.36 1.03 4.91 1.03 3.77 0 6.36-1.86 6.36-5.11-.01-5.41-6.96-4.45-6.96-6.48Z" />
        </svg>
      );

    case "resend":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M5.5 4.5h8.1c3.1 0 5.2 1.78 5.2 4.55 0 2.04-1.18 3.58-3.04 4.18l3.74 6.27h-3.95l-3.28-5.75H8.95v5.75H5.5v-15Zm3.45 6.45h4.3c1.38 0 2.2-.7 2.2-1.85 0-1.15-.82-1.82-2.2-1.82h-4.3v3.67Z" />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <text
            x="12"
            y="12.5"
            textAnchor="middle"
            fontSize="8.6"
            fontWeight="700"
            fontFamily="var(--font-sans), system-ui, sans-serif"
            letterSpacing="-0.03em"
          >
            aws
          </text>
          <path
            d="M4.2 15.6c2.6 1.95 5.45 2.8 8.35 2.8 2.45 0 4.9-.64 7.05-1.85.32-.18.6.18.28.46-2.26 2-5.15 3.14-8.2 3.14-3.15 0-6.25-1.22-8.22-3.36-.26-.28.12-.72.46-.46l.28.27Z"
          />
          <path d="M18.1 15.1c1.1-.14 2.24-.08 2.7.2.28.18.12 1.38-.42 2.42-.16.3-.48.16-.36-.16.3-.78.42-1.46.24-1.66-.22-.22-1.12-.2-2.1-.08-.34.04-.4-.68-.06-.72Z" />
        </svg>
      );

    case "digitalocean":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.5a9.5 9.5 0 1 0 0 19v-3.7a5.8 5.8 0 1 1 5.8-5.8h3.7A9.5 9.5 0 0 0 12 2.5Z" />
          <rect x="8.6" y="15.4" width="3.4" height="3.4" />
          <rect x="5.9" y="12.7" width="2.7" height="2.7" />
          <rect x="3.9" y="15.4" width="2" height="2" />
        </svg>
      );

    case "inngest":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="4.5" height="15" rx="1.2" />
          <path d="M10.5 4.5h9.5a1.2 1.2 0 0 1 1.2 1.2v3.3a1.2 1.2 0 0 1-1.2 1.2H15v9.3h-4.5v-15Z" />
          <rect x="16.5" y="12.5" width="4.5" height="7" rx="1.2" fillOpacity="0.72" />
        </svg>
      );

    case "claude":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M14.1 4.5h3.15l4.25 15h-3.15l-4.25-15Zm-5.8 0h3.3l4.25 15h-3.1l-.85-3.25H7.2l-.85 3.25H3.25l5.05-15Zm2.65 9.05L9.55 8.1l-1.45 5.45h2.85Z" />
        </svg>
      );

    case "codex":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3.2a4.4 4.4 0 0 1 3.8 2.2l2.1 3.6a4.4 4.4 0 0 1-.8 5.2l-2.9 2.9" />
          <path d="M19.6 7.6a4.4 4.4 0 0 1 0 4.4l-2.1 3.6a4.4 4.4 0 0 1-4.9 2l-4-.9" />
          <path d="M19.6 16.4a4.4 4.4 0 0 1-3.8 2.2h-4.2a4.4 4.4 0 0 1-4.1-3.2L6.5 11.5" />
          <path d="M12 20.8a4.4 4.4 0 0 1-3.8-2.2L6.1 15a4.4 4.4 0 0 1 .8-5.2l2.9-2.9" />
          <path d="M4.4 16.4a4.4 4.4 0 0 1 0-4.4l2.1-3.6a4.4 4.4 0 0 1 4.9-2l4 .9" />
          <path d="M4.4 7.6a4.4 4.4 0 0 1 3.8-2.2h4.2a4.4 4.4 0 0 1 4.1 3.2l1 3.9" />
        </svg>
      );

    case "cursor":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.5 20.5 7.4v9.2L12 21.5l-8.5-4.9V7.4L12 2.5Zm0 2.1L5.8 8.2 12 11.8l6.2-3.6L12 4.6Zm6.7 5.2-6 3.5v6l6-3.5v-6Z" />
        </svg>
      );
  }
}
