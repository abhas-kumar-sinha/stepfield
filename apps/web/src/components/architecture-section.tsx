"use client";

import { useState } from "react";
import { Building2, Check, Code2, ShieldCheck, Users } from "lucide-react";
import { StepfieldLogo } from "@stepfield/ui/logo";
import { Reveal } from "./reveal";

const GUARANTEES = [
  {
    value: "0",
    label: "hosting migrations or provider lock-in required",
  },
  {
    value: "14+",
    label: "hosting, database, error, and spend connectors",
  },
  {
    value: "1",
    label: "release graph correlating deploys, logs, and cost",
  },
  {
    value: "100%",
    label: "human approval required before agent prod writes",
  },
];

const AUDIENCES = [
  {
    icon: Code2,
    title: "Solo developers & AI-native builders",
    role: "Shipping across multi-provider stacks",
    body: "Operate live apps across Vercel, Supabase, Stripe, and Cloudflare from one surface without migrating infrastructure or tab-switching through six dashboards.",
  },
  {
    icon: Users,
    title: "Technical founders & small teams",
    role: "Consistent releases without a platform team",
    body: "Enforce env parity and readiness gates, trace cross-service regressions to the exact commit, watch spend drift, and keep every AI coding agent auditable.",
  },
  {
    icon: Building2,
    title: "Multi-app agencies",
    role: "Dozens of client stacks in one plane",
    body: "Track uptime, SSL expiry, preview deployments, and monthly cloud spend across isolated client workspaces without giving up strict per-client boundaries.",
  },
];

export function ArchitectureSection() {
  const [simulated, setSimulated] = useState(false);

  return (
    <>
      {/* Dark obsidian architectural callout block */}
      <section aria-labelledby="guarantees-title" className="pb-24 sm:pb-32">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 rounded-[32px] bg-surface px-6 py-12 text-surface-foreground sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-14 lg:py-16">
            <Reveal>
              <h2
                id="guarantees-title"
                className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
              >
                An operating layer, not another cloud host
              </h2>
              <p className="mt-5 max-w-[400px] text-[17px] leading-relaxed text-pretty text-surface-foreground/75">
                Stepfield connects directly above your existing accounts via OAuth, APIs,
                webhooks, and Remote MCP—so you keep full ownership of your stack.
              </p>
            </Reveal>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 sm:gap-y-12">
              {GUARANTEES.map((item, idx) => (
                <Reveal key={item.label} delay={idx * 0.05} className="flex flex-col">
                  <dt className="order-last mt-3 max-w-[220px] text-[15px] leading-snug text-pretty text-surface-foreground/75">
                    {item.label}
                  </dt>
                  <dd className="text-[clamp(2.25rem,4.8vw,4rem)] leading-none font-medium tracking-[-0.04em] tabular-nums">
                    {item.value}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Architecture showcase + 3 audience cards */}
      <section
        id="architecture"
        aria-labelledby="architecture-title"
        className="scroll-mt-24 pb-24 sm:pb-32"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
            <Reveal>
              <h2
                id="architecture-title"
                className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
              >
                Built for humans and coding agents alike
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                Solo builders, small engineering teams, and agencies use Stepfield to keep
                every release inspectable and every production write governed.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="mt-14 sm:mt-16">
            <div className="grid gap-2 rounded-[32px] bg-muted p-2.5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:p-3">
              {/* Left dark technical MCP policy inspector (replaces stock portrait) */}
              <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[22px] bg-surface p-6 text-surface-foreground sm:p-8 lg:min-h-[456px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[length:28px_28px] bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_80%)]"
                />
                <div className="relative flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-surface-foreground/65">
                    <ShieldCheck className="size-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    mcp.stepfield.dev · Sample policy
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-surface-foreground/80">
                    {simulated ? "approved" : "awaiting_human"}
                  </span>
                </div>

                <pre className="relative my-6 overflow-x-auto rounded-2xl border border-white/10 bg-black/35 p-4 font-mono text-xs leading-6 text-surface-foreground/85">
                  <code>{`{
  "agent": "claude-code",
  "tool": "stepfield.deployments.rollback",
  "service": "checkout-api",
  "target": "dpl_8b2f09a",
  "environment": "production",
  "policy": {
    "read_telemetry": "allow",
    "mutate_prod": "require_human_approval",
    "audit_stream": "immutable"
  }
}`}</code>
                </pre>

                <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-xs text-surface-foreground/75">
                    {simulated
                      ? "Signed & recorded in audit stream #8841"
                      : "Dry-run verified · 0 unapproved writes"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSimulated((prev) => !prev)}
                    className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      simulated
                        ? "bg-status-ok/20 text-status-ok"
                        : "bg-white text-[#0c0c0d] hover:bg-white/85"
                    }`}
                  >
                    {simulated ? (
                      <>
                        <Check className="size-3.5" strokeWidth={2} aria-hidden="true" />
                        Approved (sample)
                      </>
                    ) : (
                      "Simulate sign-off"
                    )}
                  </button>
                </div>
              </div>

              {/* Right editorial explanation */}
              <div className="flex flex-col px-4 pt-7 pb-6 sm:px-7 sm:pt-8 lg:px-10 lg:py-10">
                <div className="self-start text-foreground/80">
                  <StepfieldLogo markSize={22} />
                </div>

                <p className="mt-7 text-[clamp(1.375rem,2.3vw,1.875rem)] leading-[1.28] font-medium tracking-[-0.025em] text-pretty">
                  AI coding agents can diagnose a broken deploy in seconds. Stepfield
                  gives them safe read access to your live release graph while keeping
                  final production authority in human hands.
                </p>

                <div className="mt-7 text-sm leading-5">
                  <span className="block font-medium">Governed MCP + API Control Layer</span>
                  <span className="block text-muted-foreground">
                    Native support for Claude Code, Codex, and Cursor
                  </span>
                </div>

                <dl className="mt-10 grid grid-cols-3 gap-x-4 lg:mt-auto lg:gap-x-8 lg:pt-10">
                  <div className="flex flex-col">
                    <dt className="order-last mt-2 text-sm leading-snug text-pretty text-muted-foreground">
                      live deploys, logs, and spend
                    </dt>
                    <dd className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-none font-medium tracking-[-0.03em]">
                      Read
                    </dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="order-last mt-2 text-sm leading-snug text-pretty text-muted-foreground">
                      diffs and rollback plans
                    </dt>
                    <dd className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-none font-medium tracking-[-0.03em]">
                      Propose
                    </dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="order-last mt-2 text-sm leading-snug text-pretty text-muted-foreground">
                      human-gated prod writes
                    </dt>
                    <dd className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-none font-medium tracking-[-0.03em]">
                      Approve
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          {/* 3 audience cards matching Arclight's card rhythm */}
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-5">
            {AUDIENCES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <Reveal delay={idx * 0.05} className="h-full">
                    <article className="flex h-full flex-col rounded-[28px] bg-muted p-7 sm:p-8">
                      <p className="text-[17px] leading-[1.6] text-pretty text-foreground/85">
                        {item.body}
                      </p>
                      <div className="mt-auto flex items-center gap-3 pt-8">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-foreground/[0.06] bg-card text-foreground/70 shadow-tile dark:shadow-none">
                          <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <span className="text-sm leading-5">
                          <span className="block font-medium">{item.title}</span>
                          <span className="block text-muted-foreground">{item.role}</span>
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
