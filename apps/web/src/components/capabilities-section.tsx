"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Coins,
  Database,
  FileCode2,
  GitBranch,
  GitCommitHorizontal,
  KeyRound,
  Lock,
  Search,
  Server,
  ShieldCheck,
  Terminal,
  Webhook,
} from "lucide-react";
import { Reveal } from "./reveal";

const LIVE_SERVICES = [
  {
    name: "checkout-api",
    event: "Vercel · rel_2026_041 promoted to production",
    time: "14:18",
    badge: "3",
  },
  {
    name: "billing-worker",
    event: "Railway · invoice batch drain completed (0 errors)",
    time: "13:04",
  },
  {
    name: "edge-gateway",
    event: "Cloudflare · cache policy synced across 3 zones",
    time: "11:12",
  },
  {
    name: "db-primary",
    event: "Supabase · pooler utilization peaked at 96%",
    time: "14:21",
    badge: "1",
  },
  {
    name: "transactional-mail",
    event: "Resend · DKIM and delivery checks passing",
    time: "09:40",
  },
];

const INITIAL_POLICIES = [
  {
    id: "read-telemetry",
    title: "Read telemetry & logs",
    detail: "Claude Code, Codex, Cursor",
    icon: Terminal,
    enabled: true,
  },
  {
    id: "propose-fixes",
    title: "Propose rollbacks & patches",
    detail: "Creates reviewable diff plan",
    icon: GitBranch,
    enabled: true,
  },
  {
    id: "human-gate",
    title: "Human deploy approval",
    detail: "Required before prod writes",
    icon: ShieldCheck,
    enabled: true,
  },
  {
    id: "auto-mutate",
    title: "Autonomous prod mutations",
    detail: "Blocked by default policy",
    icon: Lock,
    enabled: false,
  },
];

const SPEND_BREAKDOWN = [
  { name: "Vercel", amount: "$620", width: "68%", accent: true },
  { name: "Supabase", amount: "$540", width: "58%", accent: false },
  { name: "AWS", amount: "$460", width: "49%", accent: false },
  { name: "Upstash", amount: "$220", width: "26%", accent: true },
];

export function CapabilitiesSection() {
  const [policies, setPolicies] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(INITIAL_POLICIES.map((p) => [p.id, p.enabled]))
  );

  const togglePolicy = (id: string) => {
    setPolicies((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <Reveal>
            <h2
              id="capabilities-title"
              className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
            >
              Built for production teams that ship across tools
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              Health, deployments, spend, and AI agent permissions share one release
              graph—so every signal stays tied to the change that triggered it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:gap-5 xl:grid-cols-6">
          {/* Card 1: Unified Production Health (span 3) */}
          <Reveal className="xl:col-span-3">
            <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-muted">
              <div className="relative h-[352px] overflow-hidden lg:h-[320px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-6 [mask-image:linear-gradient(to_bottom,black_62%,transparent)] sm:inset-x-8 sm:top-8"
                >
                  <div className="rounded-2xl border border-foreground/[0.06] bg-card p-2 text-[13px] leading-5 shadow-tile dark:shadow-none">
                    {LIVE_SERVICES.map((svc) => (
                      <div
                        key={svc.name}
                        className="flex items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-muted"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-muted text-foreground/55">
                          <Server className="size-4" strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{svc.name}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {svc.event}
                          </span>
                        </span>
                        <span className="flex shrink-0 flex-col items-end gap-1">
                          <span className="font-mono text-xs leading-4 text-muted-foreground tabular-nums">
                            {svc.time}
                          </span>
                          {svc.badge ? (
                            <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 font-mono text-[11px] leading-none font-medium text-accent-foreground tabular-nums">
                              {svc.badge}
                            </span>
                          ) : (
                            <span className="h-4.5" />
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pt-2 pb-7 sm:px-8 sm:pb-8">
                <h3 className="text-xl leading-snug font-medium tracking-[-0.02em]">
                  Unified production health
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">
                  See live deploys, runtime logs, uptime checks, and errors across every
                  host in one operational surface—without switching tabs.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Card 2: Root-Cause Release Correlation (span 3) */}
          <Reveal delay={0.05} className="xl:col-span-3">
            <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-muted">
              <div className="relative h-[352px] overflow-hidden lg:h-[320px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-6 text-[13px] leading-5 sm:inset-x-8 sm:top-8"
                >
                  <div className="flex gap-3">
                    <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent ring-1 ring-accent/20">
                      <AlertTriangle className="size-4" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0 flex-1 rounded-2xl border border-foreground/[0.06] bg-card px-3.5 py-3 shadow-tile dark:shadow-none">
                      <p className="flex items-baseline gap-2">
                        <span className="font-medium">Sentry · checkout-api</span>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          14:21
                        </span>
                      </p>
                      <p className="mt-0.5 text-foreground/80">
                        18 upstream 502 timeouts on POST /api/webhooks/stripe
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 pl-11">
                    <div className="flex gap-2.5">
                      <span className="mt-2 flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-foreground/60 ring-1 ring-foreground/[0.08]">
                        <GitCommitHorizontal className="size-3.5" strokeWidth={1.5} />
                      </span>
                      <div className="min-w-0 flex-1 rounded-xl border border-foreground/[0.06] bg-card px-3 py-2 shadow-tile dark:shadow-none">
                        <p className="font-medium">Vercel · Deploy #418</p>
                        <p className="text-foreground/70">
                          Config diff lowered POOL_MAX from 64 to 40 at 14:18.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2.5">
                      <span className="mt-2 flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-foreground/60 ring-1 ring-foreground/[0.08]">
                        <Database className="size-3.5" strokeWidth={1.5} />
                      </span>
                      <div className="min-w-0 flex-1 rounded-xl border border-foreground/[0.06] bg-card px-3 py-2 shadow-tile dark:shadow-none">
                        <p className="font-medium">Supabase · db-primary</p>
                        <p className="text-foreground/70">
                          Active pooler connections hit 40/40 three minutes later.
                        </p>
                      </div>
                    </div>

                    <p className="ml-8.5 inline-flex h-8 w-fit items-center gap-2 rounded-full bg-accent-soft pr-3.5 pl-2.5 font-medium text-accent-ink">
                      <CheckCircle2 className="size-4 text-accent" strokeWidth={1.5} />
                      Root cause linked to rel_2026_041
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 pt-2 pb-7 sm:px-8 sm:pb-8">
                <h3 className="text-xl leading-snug font-medium tracking-[-0.02em]">
                  Root-cause release correlation
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">
                  Stepfield links every error spike, slow query, and failed background
                  job straight back to the exact commit, secret, or deploy that caused it.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Card 3: Inspect Across Every Provider (span 2) */}
          <Reveal delay={0.04} className="xl:col-span-2">
            <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-muted">
              <div className="relative h-[264px] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-6 text-[13px] leading-5 sm:inset-x-7 sm:top-7"
                >
                  <div className="rounded-2xl border border-foreground/[0.06] bg-card p-2 shadow-tile dark:shadow-none">
                    <div className="flex h-10 items-center gap-2.5 rounded-xl bg-muted px-3">
                      <Search className="size-4 text-muted-foreground" strokeWidth={1.5} />
                      <span className="flex items-center text-xs font-medium">
                        stripe webhook
                        <span className="ml-px h-4 w-px animate-caret bg-foreground" />
                      </span>
                    </div>

                    <div className="mt-1.5">
                      <div className="flex items-center gap-3 rounded-xl p-2">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                          <KeyRound className="size-4" strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0 leading-4">
                          <span className="block truncate text-xs">
                            <mark className="rounded-[4px] bg-accent-soft px-0.5 font-medium text-foreground">
                              Stripe webhook
                            </mark>{" "}
                            signing secret
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                            Synced · Vercel &amp; Railway
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-3 rounded-xl p-2">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                          <FileCode2 className="size-4" strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0 leading-4">
                          <span className="block truncate">
                            PR #418 ·{" "}
                            <mark className="rounded-[4px] bg-accent-soft px-0.5 font-medium text-foreground">
                              stripe webhook
                            </mark>{" "}
                            retry
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                            GitHub · merged 14:15
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-3 rounded-xl p-2">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                          <Webhook className="size-4" strokeWidth={1.5} />
                        </span>
                        <span className="min-w-0 leading-4">
                          <span className="block truncate">
                            Inngest ·{" "}
                            <mark className="rounded-[4px] bg-accent-soft px-0.5 font-medium text-foreground">
                              stripe webhook
                            </mark>
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                            3 retries · 14:21 UTC
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pt-2 pb-7 sm:px-8 sm:pb-8">
                <h3 className="text-xl leading-snug font-medium tracking-[-0.02em]">
                  Inspect across every provider
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">
                  Search releases, environment variables, error traces, and audit entries
                  across your entire stack in seconds.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Card 4: Infra Spend & Scaling Intelligence (span 2) */}
          <Reveal delay={0.08} className="xl:col-span-2">
            <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-muted">
              <div className="relative h-[264px] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-6 text-[13px] leading-5 sm:inset-x-7 sm:top-7"
                >
                  <div className="rounded-2xl border border-foreground/[0.06] bg-card p-3.5 shadow-tile dark:shadow-none">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent">
                        <Coins className="size-4" strokeWidth={1.5} />
                      </span>
                      <span className="min-w-0 flex-1 leading-4">
                        <span className="block truncate font-medium">
                          Sample monthly run-rate
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-muted-foreground tabular-nums">
                          $1,840 · 4 providers
                        </span>
                      </span>
                      <span className="flex h-7 shrink-0 items-center rounded-full bg-foreground px-3 text-xs font-medium text-background">
                        Forecast
                      </span>
                    </div>

                    <div className="mt-3.5 flex flex-col gap-2">
                      {SPEND_BREAKDOWN.map((row) => (
                        <div key={row.name} className="flex items-center gap-2.5">
                          <span className="w-16 shrink-0 truncate text-xs text-foreground/65">
                            {row.name}
                          </span>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                            <span
                              className={`block h-full rounded-full ${
                                row.accent ? "bg-accent" : "bg-foreground/30"
                              }`}
                              style={{ width: row.width }}
                            />
                          </span>
                          <span className="w-10 shrink-0 text-right font-mono text-xs text-foreground/65 tabular-nums">
                            {row.amount}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3.5 rounded-xl bg-muted p-2.5">
                      <ul className="flex flex-col gap-1 text-xs">
                        <li className="flex items-center gap-2">
                          <Check className="size-3.5 shrink-0 text-accent" strokeWidth={1.75} />
                          <span className="truncate">
                            Traffic +38% after rel_2026_041
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="size-3.5 shrink-0 text-accent" strokeWidth={1.75} />
                          <span className="truncate">
                            Queue reads projected +$62 this cycle
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pt-2 pb-7 sm:px-8 sm:pb-8">
                <h3 className="text-xl leading-snug font-medium tracking-[-0.02em]">
                  Infra spend &amp; scaling intelligence
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">
                  Track cross-provider cloud spend alongside traffic shifts and catch
                  runaway usage before the monthly invoice lands.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Card 5: Governed AI Agent Permissions (span 2, interactive switches) */}
          <Reveal delay={0.12} className="sm:col-span-2 xl:col-span-2">
            <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-muted">
              <div className="relative h-[264px] overflow-hidden">
                <div className="absolute inset-x-6 top-6 text-[13px] leading-5 sm:inset-x-7 sm:top-7">
                  <div className="rounded-2xl border border-foreground/[0.06] bg-card p-2 shadow-tile dark:shadow-none">
                    {INITIAL_POLICIES.map((item) => {
                      const Icon = item.icon;
                      const checked = Boolean(policies[item.id]);
                      return (
                        <div key={item.id} className="flex items-center gap-3 p-2">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-muted text-foreground/55">
                            <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1 leading-4">
                            <span className="block truncate font-medium">{item.title}</span>
                            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                              {item.detail}
                            </span>
                          </span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={checked}
                            aria-label={item.title}
                            onClick={() => togglePolicy(item.id)}
                            className="group relative h-6 w-10 shrink-0 cursor-pointer rounded-full bg-foreground/15 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-checked:bg-accent"
                          >
                            <span className="absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-[0_1px_2px_rgb(12_12_13/0.2)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-aria-checked:translate-x-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="px-6 pt-2 pb-7 sm:px-8 sm:pb-8">
                <h3 className="flex items-center gap-2 text-xl leading-snug font-medium tracking-[-0.02em]">
                  <Bot className="hidden size-4" aria-hidden="true" />
                  Governed AI agent control
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-pretty text-muted-foreground">
                  Give Claude Code, Codex, and Cursor scoped MCP access to diagnose live
                  systems while human approvals guard every mutation.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
