import type { Metadata } from "next";
import { IntegrationsView } from "@/components/integrations-view";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Connect GitHub, Vercel, Railway, Cloudflare, Supabase, Upstash, Sentry, PostHog, Better Stack, Stripe, Resend, AWS, DigitalOcean, Inngest, and MCP coding agents with zero migration.",
};

export default function IntegrationsPage() {
  return <IntegrationsView />;
}
