export type ProviderId =
  | "github"
  | "vercel"
  | "railway"
  | "cloudflare"
  | "supabase"
  | "upstash"
  | "sentry"
  | "posthog"
  | "better-stack"
  | "stripe"
  | "resend"
  | "aws"
  | "digitalocean"
  | "inngest";

export interface Provider {
  id: ProviderId;
  name: string;
  role: string;
  signals: string;
}

/** The 14 confirmed zero-migration connectors (PRODUCT.md). */
export const PROVIDERS: Provider[] = [
  { id: "github", name: "GitHub", role: "Source", signals: "Commits, pull requests, and workflow runs that start each release." },
  { id: "vercel", name: "Vercel", role: "Hosting", signals: "Preview and production deployments, build output, and runtime logs." },
  { id: "railway", name: "Railway", role: "Hosting", signals: "Service deploys, environments, and runtime health." },
  { id: "cloudflare", name: "Cloudflare", role: "Edge", signals: "DNS, SSL, Workers, and edge routing state." },
  { id: "supabase", name: "Supabase", role: "Database", signals: "Database health, auth, and storage usage." },
  { id: "upstash", name: "Upstash", role: "Data", signals: "Redis and queue usage tied to each release." },
  { id: "sentry", name: "Sentry", role: "Errors", signals: "Errors and regressions traced back to the release that caused them." },
  { id: "posthog", name: "PostHog", role: "Analytics", signals: "Product traffic patterns before and after a release." },
  { id: "better-stack", name: "Better Stack", role: "Uptime", signals: "Uptime checks, incidents, and log streams." },
  { id: "stripe", name: "Stripe", role: "Payments", signals: "Payment failures and spend that move with a release." },
  { id: "resend", name: "Resend", role: "Email", signals: "Delivery health for transactional email." },
  { id: "aws", name: "AWS", role: "Cloud", signals: "Compute, storage, and cost across accounts." },
  { id: "digitalocean", name: "DigitalOcean", role: "Cloud", signals: "Droplets, apps, and monthly spend." },
  { id: "inngest", name: "Inngest", role: "Jobs", signals: "Background job runs and failures linked to releases." },
];

export const AGENTS = ["Claude Code", "Codex", "Cursor"] as const;

export function provider(id: ProviderId): Provider {
  const found = PROVIDERS.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown provider ${id}`);
  return found;
}
