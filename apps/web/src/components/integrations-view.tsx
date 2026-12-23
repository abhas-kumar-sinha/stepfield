"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Lock } from "lucide-react";
import { PROVIDERS } from "@/lib/stack";
import { BrandMark, type BrandMarkId } from "./provider-marks";
import { ClosingCtaSection } from "./closing-cta-section";
import { LightField } from "./light-field";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

type CategoryId = "all" | "hosting" | "data" | "observability" | "agents";

interface CatalogItem {
  id: BrandMarkId;
  name: string;
  role: string;
  category: Exclude<CategoryId, "all">;
  method: string;
  signals: string;
}

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All connections" },
  { id: "hosting", label: "Source & hosting" },
  { id: "data", label: "Data & jobs" },
  { id: "observability", label: "Observability & billing" },
  { id: "agents", label: "MCP agents" },
];

const CATEGORY_MAP: Record<string, { cat: Exclude<CategoryId, "all">; method: string }> = {
  github: { cat: "hosting", method: "OAuth + Webhook" },
  vercel: { cat: "hosting", method: "OAuth + Webhook" },
  railway: { cat: "hosting", method: "Scoped Token" },
  cloudflare: { cat: "hosting", method: "Scoped Token" },
  aws: { cat: "hosting", method: "IAM Read Role" },
  digitalocean: { cat: "hosting", method: "OAuth + Token" },
  supabase: { cat: "data", method: "OAuth + API" },
  upstash: { cat: "data", method: "Scoped Token" },
  inngest: { cat: "data", method: "Webhook + API" },
  sentry: { cat: "observability", method: "OAuth + Webhook" },
  posthog: { cat: "observability", method: "Scoped API Key" },
  "better-stack": { cat: "observability", method: "Webhook + API" },
  stripe: { cat: "observability", method: "Restricted Key" },
  resend: { cat: "observability", method: "Webhook + API" },
};

const CATALOG: CatalogItem[] = [
  ...PROVIDERS.map((p) => {
    const meta = CATEGORY_MAP[p.id] ?? { cat: "hosting" as const, method: "OAuth" };
    return {
      id: p.id as BrandMarkId,
      name: p.name,
      role: p.role,
      category: meta.cat,
      method: meta.method,
      signals: p.signals,
    };
  }),
  {
    id: "claude",
    name: "Claude Code",
    role: "MCP Agent",
    category: "agents",
    method: "Remote MCP",
    signals: "Reads live logs and release diffs; drafts rollbacks behind human approval gates.",
  },
  {
    id: "codex",
    name: "OpenAI Codex",
    role: "MCP Agent",
    category: "agents",
    method: "Remote MCP",
    signals: "Inspects live topology and validates dry-run configuration fixes without raw cloud keys.",
  },
  {
    id: "cursor",
    name: "Cursor",
    role: "MCP Agent",
    category: "agents",
    method: "Remote MCP",
    signals: "Streams production context directly into the editor over policy-scoped MCP tools.",
  },
];

const ACCESS_MATRIX = [
  {
    layer: "Source & hosting (GitHub, Vercel, Railway, Cloudflare)",
    reads: "Commits, PR diffs, preview/prod deploys, build logs, DNS & SSL state",
    writes: "Coordinated rollbacks & env sync only after named human approval",
  },
  {
    layer: "Databases & queues (Supabase, Upstash, Inngest)",
    reads: "Pool utilization, slow-query spikes, cache hit ratios, dead-letter queues",
    writes: "Dry-run diff verification; job replays gated by environment policy",
  },
  {
    layer: "Errors, uptime & billing (Sentry, Better Stack, PostHog, Stripe)",
    reads: "Error bursts, uptime incidents, traffic surges, invoice & cloud spend",
    writes: "Read-only correlation; incident summaries written to alert channels",
  },
  {
    layer: "Coding agents (Claude Code, Codex, Cursor)",
    reads: "Scoped read tools over mcp.stepfield.dev (no raw provider admin keys)",
    writes: "Zero unapproved writes; every execution requires approval & logs audit",
  },
];

export function IntegrationsView() {
  const { open } = useWaitlist();
  const [activeCat, setActiveCat] = useState<CategoryId>("all");

  const filtered =
    activeCat === "all"
      ? CATALOG
      : CATALOG.filter((item) => item.category === activeCat);

  return (
    <>
      <section aria-labelledby="integrations-hero-title" className="px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="relative isolate mx-auto max-w-[1800px] overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[40px]">
          <LightField
            className="[--field-ceiling:300px] sm:[--field-ceiling:360px] lg:[--field-ceiling:400px]"
            reach={0.6}
            seed={2.1}
          />

          <div className="relative mx-auto flex max-w-[820px] flex-col items-center px-5 pt-32 pb-20 text-center sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
            <h1
              id="integrations-hero-title"
              className="animate-appear text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] font-medium tracking-[-0.038em] text-balance text-foreground [animation-delay:80ms]"
            >
              Works with the stack you already run
            </h1>

            <p className="mt-5 max-w-[600px] animate-appear text-[16px] leading-[1.55] text-pretty text-foreground/75 [animation-delay:150ms] sm:text-[18px]">
              Connect 14+ cloud hosts, databases, error trackers, and billing tools over
              OAuth, webhooks, and scoped tokens—and plug every coding agent in over Remote
              MCP.
            </p>

            <div className="mt-8 flex animate-appear flex-wrap items-center justify-center gap-3 [animation-delay:220ms]">
              <button
                type="button"
                onClick={() => open("integrations-hero")}
                className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f6f5f2] px-6 text-[15px] leading-none font-medium text-[#0a0a09] transition-[background-color,transform] duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
              >
                Connect your stack
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
              <Link
                href="/mcp"
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 px-6 text-[15px] leading-none font-medium text-foreground backdrop-blur-md transition-colors hover:border-white/25 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Inspect MCP policies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable connector directory */}
      <section aria-labelledby="directory-title" className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <h2
                id="directory-title"
                className="max-w-[540px] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance"
              >
                Zero-migration connectors and MCP agents
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-[400px] text-[15px] leading-[1.6] text-pretty text-muted-foreground sm:text-[17px]">
                Every provider starts read-only and feeds the same unified release graph.
              </p>
            </Reveal>
          </div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Filter integrations by category"
            className="mt-10 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCat(cat.id)}
                  className={`h-9 cursor-pointer rounded-full border px-4 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-[13px] ${
                    active
                      ? "border-white/30 bg-[#f6f5f2] text-[#0a0a09]"
                      : "border-border bg-muted text-muted-foreground hover:border-white/20 hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[20px] border border-white/[0.08] bg-gradient-to-b from-[#17181c] to-[#121316] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-white/[0.09] bg-[#101114] text-foreground">
                      <BrandMark id={item.id} className="size-5" />
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                      {item.role}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[17px] font-medium text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-pretty text-muted-foreground">
                    {item.signals}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5 font-mono text-xs">
                  <span className="text-muted-foreground">{item.method}</span>
                  <span className="inline-flex items-center gap-1 text-status-ok">
                    <Check className="size-3" strokeWidth={2.2} aria-hidden="true" />
                    Zero migration
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Least-privilege access matrix */}
      <section aria-labelledby="access-title" className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <h2
                id="access-title"
                className="max-w-[540px] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance"
              >
                Least-privilege access across every connection
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-[400px] text-[15px] leading-[1.6] text-pretty text-muted-foreground sm:text-[17px]">
                Every read and write is declared up front and logged to your immutable audit
                stream.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 overflow-hidden rounded-[22px] border border-border bg-muted">
            <div className="hidden grid-cols-[minmax(0,1.2fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] gap-4 border-b border-border bg-card/70 px-6 py-3.5 font-mono text-xs text-muted-foreground lg:grid">
              <span>Layer</span>
              <span>Stepfield reads</span>
              <span>Stepfield writes</span>
            </div>
            <div className="divide-y divide-border">
              {ACCESS_MATRIX.map((row) => (
                <div
                  key={row.layer}
                  className="grid gap-3 px-6 py-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.3fr)_minmax(0,1.3fr)] lg:items-center lg:gap-4"
                >
                  <p className="text-sm font-medium text-foreground">{row.layer}</p>
                  <p className="text-[14px] leading-relaxed text-muted-foreground">
                    <span className="mr-1.5 font-mono text-xs text-foreground/70 lg:hidden">
                      Reads:
                    </span>
                    {row.reads}
                  </p>
                  <p className="text-[14px] leading-relaxed text-foreground/90">
                    <span className="mr-1.5 font-mono text-xs text-accent-ink lg:hidden">
                      Writes:
                    </span>
                    {row.writes}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-border bg-background/60 px-6 py-3.5 text-xs text-muted-foreground">
              <Lock className="size-3.5 text-accent" aria-hidden="true" />
              <span>
                Need a custom internal service? Connect any MCP-compatible server alongside
                your cloud stack.
              </span>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
