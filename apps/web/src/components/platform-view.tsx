"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Bot,
  Check,
  Coins,
  GitBranch,
  LayoutGrid,
  Radio,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { BurnHeading } from "./burn-heading";
import { ClosingCtaSection } from "./closing-cta-section";
import { LightField } from "./light-field";
import { OrganicMist, type MistPalette } from "./organic-mist";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

interface SurfaceBlock {
  num: string;
  title: string;
  subtitle: string;
  palette: MistPalette;
  icon: typeof LayoutGrid;
  highlights: string[];
  readoutTitle: string;
  readoutRows: { label: string; value: string; accent?: boolean }[];
}

const SURFACES: SurfaceBlock[] = [
  {
    num: "01",
    title: "Live Infra Board",
    subtitle:
      "Every Vercel frontend, Railway API, Upstash cache, Supabase database, and Inngest queue mapped on one dotted multi-provider topology canvas—with zero hosting migration.",
    palette: "titanium",
    icon: LayoutGrid,
    highlights: [
      "Auto-discovers services, branches, and volumes via OAuth & webhooks",
      "Shows real upstream/downstream request paths across cloud boundaries",
      "Highlights live deploy drift, error spikes, and pool saturation inline",
    ],
    readoutTitle: "Topology · acme-prod (sample)",
    readoutRows: [
      { label: "Connected hosts", value: "5 services · 4 clouds" },
      { label: "Active edge", value: "core-api → postgres-db", accent: true },
      { label: "Board sync", value: "Live webhooks" },
    ],
  },
  {
    num: "02",
    title: "Always-On Log Sentinel",
    subtitle:
      "A background AI watcher continuously tails runtime logs, status codes, and queue depths 24/7—correlating regressions to the exact commit before notifying your team.",
    palette: "cobalt-steel",
    icon: Radio,
    highlights: [
      "Tails 18+ provider streams continuously in strict read-only scope",
      "Filters noisy transient errors and alerts with concrete root cause",
      "Attaches affected endpoints, commit SHA, and blast radius to every brief",
    ],
    readoutTitle: "Sentinel · watch-418 (sample)",
    readoutRows: [
      { label: "Detection", value: "18× 502 spike · 1.4s" },
      { label: "Root cause", value: "PR #418 · pool_max 64→40", accent: true },
      { label: "Write scope", value: "Read-only blocked" },
    ],
  },
  {
    num: "03",
    title: "Remote MCP Control Layer",
    subtitle:
      "Give Claude Code, Codex, and Cursor live production telemetry and dry-run rollback tools over one Remote MCP endpoint—without handing out raw cloud admin keys.",
    palette: "steel-teal",
    icon: Bot,
    highlights: [
      "Scoped read tools for logs, topology, and release diffs out of the box",
      "Dry-run validation verifies every rollback or env patch before review",
      "Every production mutation pauses for named human approval and audit",
    ],
    readoutTitle: "Policy · mcp.stepfield.dev/prod",
    readoutRows: [
      { label: "Agents", value: "Claude Code · Codex · Cursor" },
      { label: "Prod writes", value: "Human sign-off required", accent: true },
      { label: "Audit log", value: "Immutable stream" },
    ],
  },
  {
    num: "04",
    title: "Readiness, Rollbacks & Spend Intel",
    subtitle:
      "Verify env parity, SSL/DNS health, and rollback snapshots before promoting—while tracking cross-provider cloud run-rate alongside real traffic surges.",
    palette: "champagne-bronze",
    icon: Coins,
    highlights: [
      "Cross-checks env vars and secrets parity across Vercel & Railway",
      "One-click coordinated rollbacks back to pinned healthy snapshots",
      "Forecasts monthly spend across Vercel, Render, Supabase, and Upstash",
    ],
    readoutTitle: "Readiness & Spend · sample",
    readoutRows: [
      { label: "Release gates", value: "Env parity · SSL/DNS · Snapshot" },
      { label: "Cloud forecast", value: "$1,840/mo · 4 clouds", accent: true },
      { label: "Rollback pin", value: "dpl_8b2f09a ready" },
    ],
  },
];

const PRINCIPLES = [
  {
    num: "01",
    title: "Zero migration",
    body: "Stepfield sits above your existing accounts. Keep Vercel, Render, Railway, Fly.io, Supabase, Neon, and Cloudflare DNS right where they run.",
    icon: Server,
  },
  {
    num: "02",
    title: "Correlate before paging",
    body: "Every anomaly is tied directly to the commit, env var change, or pooler shift that triggered it before an alert fires.",
    icon: GitBranch,
  },
  {
    num: "03",
    title: "Dry-run before write",
    body: "Agents inspect freely and validate diffs in dry-run, never mutating live infrastructure without explicit human sign-off.",
    icon: ShieldCheck,
  },
  {
    num: "04",
    title: "One immutable record",
    body: "Every sentinel alert, MCP tool invocation, approval click, and rollback lands in one inspectable audit timeline.",
    icon: Workflow,
  },
];

export function PlatformView() {
  const { open } = useWaitlist();

  return (
    <>
      {/* Arclight dark LightField hero */}
      <section aria-labelledby="platform-hero-title" className="px-2 pt-2 sm:px-3 sm:pt-3">
        <div className="relative isolate mx-auto max-w-[1800px] overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[40px]">
          <LightField
            className="[--field-ceiling:320px] sm:[--field-ceiling:380px] lg:[--field-ceiling:420px]"
            reach={0.62}
            seed={1.4}
          />

          <div className="relative mx-auto flex max-w-[820px] flex-col items-center px-5 pt-32 pb-20 text-center sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
            <h1
              id="platform-hero-title"
              className="text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] font-medium tracking-[-0.038em] text-balance text-foreground"
            >
              <BurnHeading
                trigger="load"
                delayMs={80}
                text="One operating layer for live software production"
              />
            </h1>

            <p className="mt-5 max-w-[600px] animate-appear text-[16px] leading-[1.55] text-pretty text-foreground/75 [animation-delay:150ms] sm:text-[18px]">
              Stepfield brings together your multi-provider topology, always-on log
              sentinel, release correlation graph, and human-gated Remote MCP control in
              one system.
            </p>

            <div className="mt-8 flex animate-appear flex-wrap items-center justify-center gap-3 [animation-delay:220ms]">
              <button
                type="button"
                onClick={() => open("platform-hero")}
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
                Explore Remote MCP
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Four core architectural surfaces */}
      <section aria-labelledby="surfaces-title" className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="surfaces-title"
              className="max-w-[540px] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance"
            >
              <BurnHeading text="How the Stepfield platform is organized" />
            </h2>
            <Reveal delay={0.05}>
              <p className="max-w-[400px] text-[15px] leading-[1.6] text-pretty text-muted-foreground sm:text-[17px]">
                Four connected surfaces sharing one live release graph and one permission
                boundary.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {SURFACES.map((surface, idx) => {
              const Icon = surface.icon;
              return (
                <Reveal key={surface.num} delay={idx * 0.04}>
                  <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.11] bg-gradient-to-b from-[#191a1e] to-[#121316] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:p-8">
                    <div>
                      {/* Compact metallic header banner */}
                      <div className="relative isolate flex items-center justify-between overflow-hidden rounded-2xl border border-white/[0.12] px-4 py-3.5">
                        <OrganicMist
                          palette={surface.palette}
                          metallic
                          grain={0.06}
                          seed={1.5 + idx}
                        />
                        <div className="relative z-10 flex items-center gap-2.5">
                          <span className="flex size-8 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-white backdrop-blur-sm">
                            <Icon className="size-4" strokeWidth={1.65} aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-medium text-white">
                            {surface.num}
                          </span>
                        </div>
                        <span className="relative z-10 rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-xs text-white/90 backdrop-blur-sm">
                          {surface.readoutTitle}
                        </span>
                      </div>

                      <h3 className="mt-6 text-[22px] leading-snug font-medium tracking-[-0.02em] text-foreground">
                        {surface.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-pretty text-muted-foreground">
                        {surface.subtitle}
                      </p>

                      <ul className="mt-5 space-y-2 text-[14px] text-foreground/90">
                        {surface.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 size-4 shrink-0 text-accent"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <dl className="mt-6 space-y-1.5 rounded-xl border border-white/[0.07] bg-background/85 p-3.5 font-mono text-xs">
                      {surface.readoutRows.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-3"
                        >
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd
                            className={`truncate ${
                              row.accent ? "text-accent-ink" : "text-foreground/90"
                            }`}
                          >
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture principles */}
      <section aria-labelledby="principles-title" className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="principles-title"
              className="max-w-[540px] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance"
            >
              <BurnHeading text="Built for human authority over automated production" />
            </h2>
            <Reveal delay={0.05}>
              <p className="max-w-[400px] text-[15px] leading-[1.6] text-pretty text-muted-foreground sm:text-[17px]">
                Every capability follows the same four operational guarantees from day one.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={idx * 0.04}>
                  <div className="flex h-full flex-col rounded-[20px] border border-border bg-muted p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                        {item.num}
                      </span>
                      <Icon
                        className="size-4 text-foreground/70"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 text-[17px] font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-pretty text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card/70 px-6 py-4">
            <div className="flex items-center gap-3 text-sm text-foreground/90">
              <Bell className="size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                Ready to inspect every provider Stepfield connects to without migration?
              </span>
            </div>
            <Link
              href="/integrations"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              Browse all 18+ integrations
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
