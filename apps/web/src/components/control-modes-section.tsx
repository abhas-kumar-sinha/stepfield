"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { CardGlow } from "./card-glow";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

type LensId = "operator" | "agent";
type ModeId = "observe" | "govern" | "multistack";

interface ModeCard {
  id: ModeId;
  name: string;
  featured?: boolean;
  badge?: string;
  description: Record<LensId, string>;
  headline: Record<LensId, string>;
  subline: Record<LensId, [string, string]>;
  cta: string;
  features: Record<LensId, string[]>;
}

const MODES: ModeCard[] = [
  {
    id: "observe",
    name: "Observe",
    description: {
      operator: "Zero-risk visibility across every connected provider.",
      agent: "Safe read-only telemetry context for your coding agents.",
    },
    headline: {
      operator: "Read",
      agent: "Inspect",
    },
    subline: {
      operator: ["OAuth & webhook", "ingestion only"],
      agent: ["zero write scopes", "enabled by default"],
    },
    cta: "Connect your stack",
    features: {
      operator: [
        "Live deploys, logs, and uptime across 14+ providers",
        "Cross-service root-cause release correlation",
        "Unified spend tracking and scaling alerts",
        "Zero hosting migration required",
      ],
      agent: [
        "Read-only MCP access for Claude Code, Codex, Cursor",
        "Correlated error traces and commit diffs",
        "Environment parity inspection without secret exposure",
        "Full read audit trail",
      ],
    },
  },
  {
    id: "govern",
    name: "Govern",
    featured: true,
    badge: "Recommended",
    description: {
      operator: "Full release control with human-approved execution.",
      agent: "Let agents propose fixes while humans sign off on prod.",
    },
    headline: {
      operator: "Approve",
      agent: "Gate",
    },
    subline: {
      operator: ["readiness gates &", "one-click rollback"],
      agent: ["scoped MCP tools,", "human sign-off"],
    },
    cta: "Request early access",
    features: {
      operator: [
        "Everything in Observe",
        "Env & secrets parity sync across hosts",
        "DNS, SSL, and pre-release readiness checks",
        "One-click cross-provider rollbacks",
        "Immutable audit log for every mutation",
      ],
      agent: [
        "Everything in Observe",
        "Agents propose patches and rollback plans via MCP",
        "Interactive human approval queue with live diffs",
        "Per-environment write policies (preview vs prod)",
        "Signed, immutable agent & human audit stream",
      ],
    },
  },
  {
    id: "multistack",
    name: "Multi-Stack",
    description: {
      operator: "Operate multiple client apps and teams with strict isolation.",
      agent: "Enforce per-workspace agent boundaries and blast-radius limits.",
    },
    headline: {
      operator: "Scale",
      agent: "Isolate",
    },
    subline: {
      operator: ["per-client & team", "workspaces"],
      agent: ["per-agent scopes", "& policy rules"],
    },
    cta: "Join early access",
    features: {
      operator: [
        "Everything in Govern",
        "Isolated client & environment workspaces",
        "Cross-workspace uptime & SSL digest",
        "Consolidated multi-provider spend forecasting",
        "Custom webhook & API automation",
      ],
      agent: [
        "Everything in Govern",
        "Strict workspace-scoped MCP tokens",
        "Custom tool allowlists per coding agent",
        "Multi-reviewer sign-off rules for critical services",
        "Exportable compliance & change history",
      ],
    },
  },
];

interface ComparisonGroup {
  title: string;
  rows: {
    label: string;
    values: Record<ModeId, boolean | string>;
  }[];
}

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    title: "Production health",
    rows: [
      {
        label: "Connected providers",
        values: { observe: "14+ core", govern: "14+ core", multistack: "All + custom" },
      },
      {
        label: "Unified release graph",
        values: { observe: true, govern: true, multistack: true },
      },
      {
        label: "Cross-service root-cause tracing",
        values: { observe: true, govern: true, multistack: true },
      },
      {
        label: "Cross-workspace health digest",
        values: { observe: false, govern: false, multistack: true },
      },
    ],
  },
  {
    title: "Launch & deployment control",
    rows: [
      {
        label: "Repo & preview auto-detection",
        values: { observe: true, govern: true, multistack: true },
      },
      {
        label: "Env & secrets parity sync",
        values: { observe: false, govern: true, multistack: true },
      },
      {
        label: "DNS, SSL & readiness gates",
        values: { observe: false, govern: true, multistack: true },
      },
      {
        label: "One-click cross-provider rollback",
        values: { observe: false, govern: true, multistack: true },
      },
    ],
  },
  {
    title: "Spend & scaling intelligence",
    rows: [
      {
        label: "Cross-provider cost tracking",
        values: { observe: true, govern: true, multistack: true },
      },
      {
        label: "Traffic & scaling anomaly signals",
        values: { observe: true, govern: true, multistack: true },
      },
      {
        label: "Multi-client spend rollups",
        values: { observe: false, govern: false, multistack: true },
      },
    ],
  },
  {
    title: "AI agent governance (MCP + API)",
    rows: [
      {
        label: "Read-only MCP (Claude Code, Codex, Cursor)",
        values: { observe: true, govern: true, multistack: true },
      },
      {
        label: "Human-in-the-loop approval gates",
        values: { observe: false, govern: true, multistack: true },
      },
      {
        label: "Immutable human & agent audit log",
        values: { observe: false, govern: true, multistack: true },
      },
      {
        label: "Per-workspace agent blast-radius scopes",
        values: { observe: false, govern: false, multistack: true },
      },
    ],
  },
];

const SPRING = { type: "spring" as const, stiffness: 480, damping: 40 };

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span>{value}</span>;
  }
  if (value) {
    return (
      <>
        <Check className="size-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  return (
    <>
      <Minus className="size-4 text-foreground/25" strokeWidth={1.5} aria-hidden="true" />
      <span className="sr-only">Not included</span>
    </>
  );
}

export function ControlModesSection() {
  const { open } = useWaitlist();
  const reducedMotion = useReducedMotion();
  const lensGroupId = useId();
  const mobileModeGroupId = useId();
  const [lens, setLens] = useState<LensId>("operator");
  const [mobileMode, setMobileMode] = useState<ModeId>("govern");

  return (
    <section
      id="governance"
      aria-labelledby="governance-title"
      className="scroll-mt-24 pb-24 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <Reveal>
            <h2
              id="governance-title"
              className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
            >
              Control that scales with your stack
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              Start read-only with zero risk. Turn on readiness gates, cross-provider
              rollbacks, and human-approved MCP execution when your team is ready.
            </p>
          </Reveal>
        </div>

        {/* Segmented pill switcher matching Arclight's billing toggle */}
        <Reveal delay={0.08} className="mt-9 flex justify-center">
          <div
            role="group"
            aria-label="Perspective"
            className="inline-flex rounded-full bg-muted p-1"
          >
            {(
              [
                { id: "operator" as const, label: "Operator view" },
                { id: "agent" as const, label: "Agent MCP view", badge: "Governed" },
              ] as const
            ).map((opt) => {
              const active = lens === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLens(opt.id)}
                  className="relative flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm leading-none font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground"
                >
                  {active ? (
                    <motion.span
                      layoutId={lensGroupId}
                      transition={reducedMotion ? { duration: 0 } : SPRING}
                      className="absolute inset-0 rounded-full border border-foreground/[0.06] bg-card shadow-tile dark:shadow-none"
                    />
                  ) : null}
                  <span className="relative">{opt.label}</span>
                  {"badge" in opt && opt.badge ? (
                    <span className="relative flex h-5.5 items-center rounded-full bg-accent-soft px-2 text-xs text-accent-ink">
                      {opt.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 3-card grid with WebGL luminous ember glow on the dark center card */}
        <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {MODES.map((mode, idx) => {
            const isFeatured = Boolean(mode.featured);
            return (
              <Reveal key={mode.id} delay={idx * 0.05}>
                <article
                  className={`relative grid h-full content-start gap-8 rounded-[28px] p-7 sm:p-8 sm:max-lg:grid-cols-2 sm:max-lg:gap-10 ${
                    isFeatured
                      ? "bg-surface pb-14 text-surface-foreground sm:pb-16"
                      : "bg-muted"
                  }`}
                >
                  {isFeatured ? <CardGlow radius={28} /> : null}

                  <div className="relative">
                    <div className="flex h-7 items-center justify-between">
                      <h3 className="text-xl font-medium tracking-[-0.02em]">
                        {mode.name}
                      </h3>
                      {mode.badge ? (
                        <span className="flex h-7 items-center gap-2 rounded-full bg-white/10 px-3 text-xs leading-none font-medium">
                          <span className="size-1.5 rounded-full bg-accent" />
                          {mode.badge}
                        </span>
                      ) : null}
                    </div>

                    <p
                      className={`mt-2 text-[15px] leading-relaxed lg:min-h-12 ${
                        isFeatured
                          ? "text-surface-foreground/75"
                          : "text-muted-foreground"
                      }`}
                    >
                      {mode.description[lens]}
                    </p>

                    <p className="mt-8 flex items-end gap-3">
                      <span className="text-[2.75rem] leading-none font-medium tracking-[-0.04em] sm:text-[3.15rem]">
                        {mode.headline[lens]}
                      </span>
                      <span
                        className={`pb-1 text-sm leading-[1.25] ${
                          isFeatured
                            ? "text-surface-foreground/75"
                            : "text-muted-foreground"
                        }`}
                      >
                        {mode.subline[lens][0]}
                        <br />
                        {mode.subline[lens][1]}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => open(`mode-${mode.id}`)}
                      className={`group mt-8 flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] leading-none font-medium whitespace-nowrap transition-[background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] ${
                        isFeatured
                          ? "border border-black/[0.06] bg-white text-[#0c0c0d] shadow-tile hover:bg-white/85 dark:shadow-none"
                          : "bg-foreground text-background hover:bg-foreground/85"
                      }`}
                    >
                      {mode.cta}
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <ul className="relative flex flex-col gap-3 text-[15px] leading-snug sm:max-lg:pt-1">
                    {mode.features[lens].map((feat) => (
                      <li key={feat} className="flex gap-3">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-accent"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Stepfield is onboarding early-access teams now. Pricing will be shared directly
            before general availability.
          </p>
        </Reveal>

        {/* Zebra-striped capability comparison matrix */}
        <div className="mx-auto mt-20 max-w-[960px] sm:mt-24">
          <Reveal className="flex flex-col items-center">
            <h3 className="text-center text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.12] font-medium tracking-[-0.03em]">
              Compare control modes
            </h3>

            {/* Mobile selector */}
            <div
              role="group"
              aria-label="Control mode to show"
              className="mt-6 inline-flex rounded-full bg-muted p-1 sm:hidden"
            >
              {(
                [
                  { id: "observe" as const, label: "Observe" },
                  { id: "govern" as const, label: "Govern" },
                  { id: "multistack" as const, label: "Multi-Stack" },
                ] as const
              ).map((m) => {
                const active = mobileMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMobileMode(m.id)}
                    className="relative flex h-10 cursor-pointer items-center rounded-full px-4 text-sm leading-none font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground"
                  >
                    {active ? (
                      <motion.span
                        layoutId={mobileModeGroupId}
                        transition={reducedMotion ? { duration: 0 } : SPRING}
                        className="absolute inset-0 rounded-full border border-foreground/[0.06] bg-card shadow-tile dark:shadow-none"
                      />
                    ) : null}
                    <span className="relative">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div
              role="table"
              aria-label="Stepfield control mode comparison"
              className="mt-8 text-[15px] leading-snug sm:mt-10"
            >
              <div role="rowgroup">
                <div
                  role="row"
                  className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-x-4 px-4 pb-1 sm:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] sm:px-6"
                >
                  <span role="columnheader">
                    <span className="sr-only">Capability</span>
                  </span>
                  <span
                    role="columnheader"
                    className={`text-center font-medium ${
                      mobileMode === "observe" ? "" : "max-sm:hidden"
                    }`}
                  >
                    Observe
                  </span>
                  <span
                    role="columnheader"
                    className={`text-center font-medium ${
                      mobileMode === "govern" ? "" : "max-sm:hidden"
                    }`}
                  >
                    Govern
                  </span>
                  <span
                    role="columnheader"
                    className={`text-center font-medium ${
                      mobileMode === "multistack" ? "" : "max-sm:hidden"
                    }`}
                  >
                    Multi-Stack
                  </span>
                </div>
              </div>

              {COMPARISON_GROUPS.map((group) => (
                <div key={group.title} role="rowgroup" className="mt-6">
                  <div role="row">
                    <span
                      role="columnheader"
                      className="block px-4 pb-2 text-sm text-muted-foreground sm:px-6"
                    >
                      {group.title}
                    </span>
                  </div>
                  {group.rows.map((row) => (
                    <div
                      key={row.label}
                      role="row"
                      className="grid min-h-12 grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-x-4 rounded-xl px-4 py-3 even:bg-muted sm:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] sm:px-6"
                    >
                      <span role="rowheader">{row.label}</span>
                      <span
                        role="cell"
                        className={`flex justify-center text-center text-foreground ${
                          mobileMode === "observe" ? "" : "max-sm:hidden"
                        }`}
                      >
                        <CellValue value={row.values.observe} />
                      </span>
                      <span
                        role="cell"
                        className={`flex justify-center text-center text-foreground ${
                          mobileMode === "govern" ? "" : "max-sm:hidden"
                        }`}
                      >
                        <CellValue value={row.values.govern} />
                      </span>
                      <span
                        role="cell"
                        className={`flex justify-center text-center text-foreground ${
                          mobileMode === "multistack" ? "" : "max-sm:hidden"
                        }`}
                      >
                        <CellValue value={row.values.multistack} />
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
