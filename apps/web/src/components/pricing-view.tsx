"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { CardGlow } from "./card-glow";
import { ClosingCtaSection } from "./closing-cta-section";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

type BillingCycle = "monthly" | "yearly";
type TierId = "starter" | "pro" | "team";

interface PricingTier {
  id: TierId;
  name: string;
  featured?: boolean;
  badge?: string;
  description: string;
  price: Record<BillingCycle, string>;
  unit: Record<BillingCycle, [string, string]>;
  cta: string;
  features: string[];
}

const TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For solo developers and indie apps connecting their first production stack.",
    price: { monthly: "$0", yearly: "$0" },
    unit: {
      monthly: ["free during", "early access"],
      yearly: ["free during", "early access"],
    },
    cta: "Connect your stack",
    features: [
      "1 workspace & live infra board",
      "Up to 5 connected providers",
      "Always-on sentinel alerts (7-day logs)",
      "Read-only MCP for Claude Code, Codex, Cursor",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    featured: true,
    badge: "Most popular",
    description:
      "For technical founders and teams running always-on diagnosis and MCP rollbacks.",
    price: { monthly: "$36", yearly: "$29" },
    unit: {
      monthly: ["per workspace / mo,", "billed monthly"],
      yearly: ["per workspace / mo,", "billed yearly"],
    },
    cta: "Request Pro early access",
    features: [
      "Unlimited services on the Live Infra Board",
      "All 14+ hosting, DB, error & billing connectors",
      "Always-on sentinel root-cause diagnosis",
      "Human-approved MCP rollbacks & config patches",
      "Env/secrets parity, SSL checks & 90-day audit log",
    ],
  },
  {
    id: "team",
    name: "Team",
    description:
      "For multi-app agencies and engineering orgs that need strict workspace isolation.",
    price: { monthly: "$99", yearly: "$79" },
    unit: {
      monthly: ["per team / mo,", "billed monthly"],
      yearly: ["per team / mo,", "billed yearly"],
    },
    cta: "Join Team waitlist",
    features: [
      "Everything in Pro",
      "Isolated client & environment workspaces",
      "Multi-approver MCP policies & tool allowlists",
      "Cross-workspace cloud spend & scaling forecasts",
      "1-year immutable audit log & custom webhooks",
    ],
  },
];

interface CompareGroup {
  title: string;
  rows: {
    label: string;
    values: Record<TierId, boolean | string>;
  }[];
}

const COMPARE_GROUPS: CompareGroup[] = [
  {
    title: "Live Infra Board & Stack",
    rows: [
      {
        label: "Connected providers",
        values: { starter: "Up to 5", pro: "14+ core", team: "All + custom" },
      },
      {
        label: "Multi-provider topology board",
        values: { starter: true, pro: true, team: true },
      },
      {
        label: "Isolated client workspaces",
        values: { starter: false, pro: false, team: true },
      },
    ],
  },
  {
    title: "Always-On Sentinel Agent",
    rows: [
      {
        label: "24/7 log watching & anomaly alerts",
        values: { starter: true, pro: true, team: true },
      },
      {
        label: "Log & trace retention",
        values: { starter: "7 days", pro: "30 days", team: "1 year" },
      },
      {
        label: "Cross-service root-cause correlation",
        values: { starter: false, pro: true, team: true },
      },
      {
        label: "Cross-provider spend & scaling forecasts",
        values: { starter: false, pro: true, team: true },
      },
    ],
  },
  {
    title: "AI Agent Governance (MCP + API)",
    rows: [
      {
        label: "Read-only MCP (Claude Code, Codex, Cursor)",
        values: { starter: true, pro: true, team: true },
      },
      {
        label: "Human-in-the-loop prod approval queue",
        values: { starter: false, pro: true, team: true },
      },
      {
        label: "One-click coordinated rollbacks",
        values: { starter: false, pro: true, team: true },
      },
      {
        label: "Custom tool allowlists & multi-approvers",
        values: { starter: false, pro: false, team: true },
      },
      {
        label: "Immutable human & agent audit stream",
        values: { starter: "7 days", pro: "90 days", team: "1 year" },
      },
    ],
  },
];

const SPRING = { type: "spring" as const, stiffness: 460, damping: 38 };

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <span>{value}</span>;
  if (value) {
    return (
      <>
        <Check className="size-4 text-accent" strokeWidth={1.6} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  return (
    <>
      <Minus className="size-4 text-foreground/25" strokeWidth={1.6} aria-hidden="true" />
      <span className="sr-only">Not included</span>
    </>
  );
}

export function PricingView() {
  const { open } = useWaitlist();
  const reducedMotion = useReducedMotion();
  const cycleId = useId();
  const mobileTierId = useId();
  const [cycle, setCycle] = useState<BillingCycle>("yearly");
  const [mobileTier, setMobileTier] = useState<TierId>("pro");

  return (
    <div className="pt-32 sm:pt-40">
      <section aria-labelledby="pricing-title" className="pb-24 sm:pb-32">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
            <Reveal>
              <h1
                id="pricing-title"
                className="text-[clamp(2.2rem,4.2vw,3.35rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
              >
                Pricing that scales with your stack
              </h1>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                Start free during early access with zero hosting migration. Upgrade when
                your team needs always-on root-cause diagnosis and governed MCP rollbacks.
              </p>
            </Reveal>
          </div>

          {/* Billing cycle switcher */}
          <Reveal delay={0.08} className="mt-9 flex justify-center">
            <div
              role="group"
              aria-label="Billing period"
              className="inline-flex rounded-full border border-white/[0.08] bg-muted p-1"
            >
              {(
                [
                  { id: "monthly" as const, label: "Monthly" },
                  { id: "yearly" as const, label: "Yearly", badge: "Save 20%" },
                ] as const
              ).map((opt) => {
                const active = cycle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCycle(opt.id)}
                    className="relative flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm leading-none font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:text-foreground"
                  >
                    {active ? (
                      <motion.span
                        layoutId={cycleId}
                        transition={reducedMotion ? { duration: 0 } : SPRING}
                        className="absolute inset-0 rounded-full border border-white/[0.08] bg-card"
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

          {/* 3-card grid with WebGL luminous ember glow on Pro */}
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {TIERS.map((tier, idx) => {
              const isFeatured = Boolean(tier.featured);
              return (
                <Reveal key={tier.id} delay={idx * 0.05}>
                  <article
                    className={`relative grid h-full content-start gap-8 rounded-[28px] border p-7 sm:p-8 sm:max-lg:grid-cols-2 sm:max-lg:gap-10 ${
                      isFeatured
                        ? "border-accent/35 bg-surface pb-14 text-surface-foreground sm:pb-16"
                        : "border-white/[0.08] bg-muted"
                    }`}
                  >
                    {isFeatured ? <CardGlow radius={28} /> : null}

                    <div className="relative">
                      <div className="flex h-7 items-center justify-between">
                        <h2 className="text-xl font-medium tracking-[-0.02em]">
                          {tier.name}
                        </h2>
                        {tier.badge ? (
                          <span className="flex h-7 items-center gap-2 rounded-full bg-white/10 px-3 text-xs leading-none font-medium">
                            <span className="size-1.5 rounded-full bg-accent" />
                            {tier.badge}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground lg:min-h-12">
                        {tier.description}
                      </p>

                      <p className="mt-8 flex items-end gap-3">
                        <span className="text-[3.15rem] leading-none font-medium tracking-[-0.04em] tabular-nums">
                          {tier.price[cycle]}
                        </span>
                        <span className="pb-1 text-sm leading-[1.25] text-muted-foreground">
                          {tier.unit[cycle][0]}
                          <br />
                          {tier.unit[cycle][1]}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => open(`pricing-${tier.id}`)}
                        className={`group mt-8 flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] leading-none font-medium whitespace-nowrap transition-[background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] ${
                          isFeatured
                            ? "bg-[#f7f3ec] text-[#0a0a09] hover:bg-white"
                            : "border border-white/[0.12] bg-card text-foreground hover:border-white/25 hover:bg-white/[0.08]"
                        }`}
                      >
                        {tier.cta}
                        <ArrowRight
                          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <ul className="relative flex flex-col gap-3 text-[15px] leading-snug sm:max-lg:pt-1">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex gap-3">
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-accent"
                            strokeWidth={1.6}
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
              Planned early-access pricing in USD. No card required to join the waitlist;
              founding teams lock early-access rates prior to general availability.
            </p>
          </Reveal>

          {/* Zebra-striped plan comparison matrix */}
          <div className="mx-auto mt-20 max-w-[960px] sm:mt-24">
            <Reveal className="flex flex-col items-center">
              <h2 className="text-center text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em]">
                Compare plans
              </h2>

              <div
                role="group"
                aria-label="Plan to inspect"
                className="mt-6 inline-flex rounded-full border border-white/[0.08] bg-muted p-1 sm:hidden"
              >
                {(
                  [
                    { id: "starter" as const, label: "Starter" },
                    { id: "pro" as const, label: "Pro" },
                    { id: "team" as const, label: "Team" },
                  ] as const
                ).map((item) => {
                  const active = mobileTier === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMobileTier(item.id)}
                      className="relative flex h-10 cursor-pointer items-center rounded-full px-4 text-sm leading-none font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:text-foreground"
                    >
                      {active ? (
                        <motion.span
                          layoutId={mobileTierId}
                          transition={reducedMotion ? { duration: 0 } : SPRING}
                          className="absolute inset-0 rounded-full border border-white/[0.08] bg-card"
                        />
                      ) : null}
                      <span className="relative">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div
                role="table"
                aria-label="Stepfield plan comparison"
                className="mt-8 text-[15px] leading-snug sm:mt-10"
              >
                <div role="rowgroup">
                  <div
                    role="row"
                    className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-x-4 px-4 pb-1 sm:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] sm:px-6"
                  >
                    <span role="columnheader">
                      <span className="sr-only">Feature</span>
                    </span>
                    <span
                      role="columnheader"
                      className={`text-center font-medium ${
                        mobileTier === "starter" ? "" : "max-sm:hidden"
                      }`}
                    >
                      Starter
                    </span>
                    <span
                      role="columnheader"
                      className={`text-center font-medium ${
                        mobileTier === "pro" ? "" : "max-sm:hidden"
                      }`}
                    >
                      Pro
                    </span>
                    <span
                      role="columnheader"
                      className={`text-center font-medium ${
                        mobileTier === "team" ? "" : "max-sm:hidden"
                      }`}
                    >
                      Team
                    </span>
                  </div>
                </div>

                {COMPARE_GROUPS.map((group) => (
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
                            mobileTier === "starter" ? "" : "max-sm:hidden"
                          }`}
                        >
                          <CellValue value={row.values.starter} />
                        </span>
                        <span
                          role="cell"
                          className={`flex justify-center text-center text-foreground ${
                            mobileTier === "pro" ? "" : "max-sm:hidden"
                          }`}
                        >
                          <CellValue value={row.values.pro} />
                        </span>
                        <span
                          role="cell"
                          className={`flex justify-center text-center text-foreground ${
                            mobileTier === "team" ? "" : "max-sm:hidden"
                          }`}
                        >
                          <CellValue value={row.values.team} />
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

      <ClosingCtaSection />
    </div>
  );
}
