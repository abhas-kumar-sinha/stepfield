"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronsUpDown,
  Clock,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  GitCommitHorizontal,
  Globe,
  Layers,
  ListChecks,
  PanelRight,
  Search,
  Send,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { StepfieldMark } from "@stepfield/ui/logo";
import { LightField } from "./light-field";
import { useWaitlist } from "./waitlist-provider";

type ServiceKey = "checkout-api" | "billing-worker" | "edge-gateway" | "mcp-approvals";

interface TimelineEntry {
  id: string;
  actor: string;
  source: string;
  time: string;
  body: string;
  kind: "deploy" | "alert" | "agent";
  attachment?: { title: string; meta: string };
  pills?: { label: string; highlight?: boolean }[];
}

interface ServiceView {
  id: ServiceKey;
  name: string;
  subtitle: string;
  release: string;
  unread?: boolean;
  summary: string;
  gates: { title: string; detail: string }[];
  stack: { name: string; status: "ok" | "warn" }[];
  entries: TimelineEntry[];
}

const SERVICE_VIEWS: Record<ServiceKey, ServiceView> = {
  "checkout-api": {
    id: "checkout-api",
    name: "checkout-api",
    subtitle: "rel_2026_041 · main@9c4a12f",
    release: "rel_2026_041",
    summary: "Correlated deploy, database pooler metrics, and Stripe webhook errors across Vercel, Supabase, and Sentry.",
    gates: [
      { title: "SSL & DNS checks", detail: "Cloudflare · 14/14 passing" },
      { title: "Env & secrets parity", detail: "Vercel ↔ Railway · synced" },
    ],
    stack: [
      { name: "Vercel", status: "ok" },
      { name: "Supabase", status: "warn" },
      { name: "Sentry", status: "warn" },
      { name: "Stripe", status: "ok" },
    ],
    entries: [
      {
        id: "e1",
        actor: "Vercel Deploy",
        source: "dpl_9c4a12f",
        time: "14:18",
        kind: "deploy",
        body: "Promoted production build across edge regions from GitHub main. All pre-deploy readiness checks passed.",
        attachment: {
          title: "PR #418 · Retry idempotency key on Stripe webhooks",
          meta: "GitHub · merged 14:15 UTC",
        },
      },
      {
        id: "e2",
        actor: "Sentry + Supabase",
        source: "Root cause linked",
        time: "14:21",
        kind: "alert",
        body: "18 webhook 502 timeouts correlated to rel_2026_041. Connection pooler saturated at 40/40 active slots.",
        pills: [
          { label: "Root cause: rel_2026_041", highlight: true },
          { label: "p95 +420ms" },
        ],
      },
      {
        id: "e3",
        actor: "Claude Code via MCP",
        source: "Approval requested",
        time: "14:22",
        kind: "agent",
        body: "Proposed raising db-primary pool ceiling to 64 and rolling checkout-api back to dpl_8b2f09a pending review.",
      },
    ],
  },
  "billing-worker": {
    id: "billing-worker",
    name: "billing-worker",
    subtitle: "rel_2026_039 · main@4e2c8a1",
    release: "rel_2026_039",
    unread: true,
    summary: "Background invoice sync and transactional receipt jobs across Railway, Inngest, Stripe, and Resend.",
    gates: [
      { title: "Queue depth ceiling", detail: "Inngest · 12 active runs" },
      { title: "DKIM & bounce rate", detail: "Resend · 99.8% delivered" },
    ],
    stack: [
      { name: "Railway", status: "ok" },
      { name: "Inngest", status: "ok" },
      { name: "Resend", status: "ok" },
      { name: "Stripe", status: "ok" },
    ],
    entries: [
      {
        id: "b1",
        actor: "Railway Release",
        source: "srv_billing_039",
        time: "13:04",
        kind: "deploy",
        body: "Rolled out worker container with batch webhook flush enabled. Zero dropped jobs during drain.",
        attachment: {
          title: "inngest/invoice-reconcile.ts",
          meta: "Commit 4e2c8a1 · +48 −19 lines",
        },
      },
      {
        id: "b2",
        actor: "Spend Forecast",
        source: "Upstash + Railway",
        time: "13:30",
        kind: "alert",
        body: "Queue read throughput increased 24% after batching; monthly run-rate stays within forecasted ceiling.",
        pills: [
          { label: "Within budget", highlight: true },
          { label: "$412 / mo est." },
        ],
      },
      {
        id: "b3",
        actor: "Codex via MCP",
        source: "Read-only inspection",
        time: "13:45",
        kind: "agent",
        body: "Verified retry backoff configuration against Stripe rate limits. No production mutation requested.",
      },
    ],
  },
  "edge-gateway": {
    id: "edge-gateway",
    name: "edge-gateway",
    subtitle: "rel_2026_040 · edge@7f910b2",
    release: "rel_2026_040",
    summary: "DNS routing, TLS certificates, rate limiting, and Redis session lookups on Cloudflare and Upstash.",
    gates: [
      { title: "TLS certificate expiry", detail: "Cloudflare · 84 days left" },
      { title: "Global synthetic checks", detail: "Better Stack · 6/6 regions" },
    ],
    stack: [
      { name: "Cloudflare", status: "ok" },
      { name: "Upstash", status: "ok" },
      { name: "Better Stack", status: "ok" },
      { name: "PostHog", status: "ok" },
    ],
    entries: [
      {
        id: "g1",
        actor: "Cloudflare Worker",
        source: "edge_7f910b2",
        time: "11:12",
        kind: "deploy",
        body: "Deployed updated cache headers for public documentation routes. Origin hit rate dropped 41%.",
        attachment: {
          title: "wrangler.toml · edge cache rules",
          meta: "Verified across 3 zones",
        },
      },
      {
        id: "g2",
        actor: "Better Stack",
        source: "Synthetic probe",
        time: "11:15",
        kind: "alert",
        body: "Global edge latency dropped to 34ms median across US-East, EU-Central, and AP-South.",
        pills: [
          { label: "All probes green", highlight: true },
          { label: "34ms median" },
        ],
      },
    ],
  },
  "mcp-approvals": {
    id: "mcp-approvals",
    name: "mcp-approvals",
    subtitle: "2 pending · human sign-off required",
    release: "policy_prod_v3",
    unread: true,
    summary: "Scoped MCP tool requests from Claude Code, Codex, and Cursor awaiting human approval before execution.",
    gates: [
      { title: "Prod write gate", detail: "Human sign-off enforced" },
      { title: "Audit stream", detail: "Immutable · signed entries" },
    ],
    stack: [
      { name: "Claude Code", status: "warn" },
      { name: "Cursor", status: "ok" },
      { name: "Codex", status: "ok" },
      { name: "GitHub", status: "ok" },
    ],
    entries: [
      {
        id: "m1",
        actor: "Claude Code",
        source: "mcp: deploy.rollback",
        time: "14:22",
        kind: "agent",
        body: "Requested rollback of checkout-api from dpl_9c4a12f to dpl_8b2f09a with env diff attached.",
        attachment: {
          title: "Diff: POOL_MAX 40 → 64 · checkout-api",
          meta: "Scope: production · requires 1 approver",
        },
      },
      {
        id: "m2",
        actor: "Cursor",
        source: "mcp: env.verify",
        time: "14:09",
        kind: "deploy",
        body: "Inspected STRIPE_WEBHOOK_SECRET parity across preview and production. Read-only policy allowed automatically.",
        pills: [
          { label: "Auto-allowed (read)", highlight: true },
          { label: "Audited" },
        ],
      },
    ],
  },
};

const SERVICE_LIST: ServiceKey[] = [
  "checkout-api",
  "billing-worker",
  "edge-gateway",
  "mcp-approvals",
];

function EntryBadge({ kind }: { kind: TimelineEntry["kind"] }) {
  if (kind === "deploy") {
    return (
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-foreground/70 ring-1 ring-foreground/[0.08]">
        <GitCommitHorizontal className="size-4" strokeWidth={1.5} aria-hidden="true" />
      </span>
    );
  }
  if (kind === "alert") {
    return (
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent ring-1 ring-accent/20">
        <AlertTriangle className="size-4" strokeWidth={1.5} aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
      <Bot className="size-4" strokeWidth={1.5} aria-hidden="true" />
    </span>
  );
}

export function HeroSection() {
  const { open } = useWaitlist();
  const reducedMotion = useReducedMotion();
  const [activeService, setActiveService] = useState<ServiceKey>("checkout-api");
  const [approved, setApproved] = useState(false);

  const view = SERVICE_VIEWS[activeService];

  return (
    <section id="top" aria-labelledby="hero-title" className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative isolate mx-auto max-w-[1800px] overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[40px]">
        <LightField
          className="[--field-ceiling:490px] sm:[--field-ceiling:590px] lg:[--field-ceiling:640px]"
          reach={0.66}
          seed={0}
        />

        <div className="relative mx-auto flex max-w-[960px] flex-col items-center px-5 pt-32 text-center sm:pt-38 lg:pt-42">
          <h1
            id="hero-title"
            className="animate-appear text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance [animation-delay:80ms]"
          >
            Follow every release{" "}
            <br className="hidden sm:inline" />
            across your stack{" "}
            <br className="hidden sm:inline" />
            from one place
          </h1>

          <p className="mt-6 max-w-[620px] animate-appear text-[17px] leading-[1.55] text-pretty text-foreground/70 [animation-delay:160ms] sm:text-xl sm:leading-[1.5]">
            Stepfield connects to your existing hosting, databases, and observability
            tools—correlating deploys, errors, spend, and AI agent changes with zero
            migration.
          </p>

          <div className="mt-8 animate-appear [animation-delay:240ms]">
            <button
              type="button"
              onClick={() => open("hero")}
              className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/[0.06] bg-white px-6 text-[15px] leading-none font-medium whitespace-nowrap text-[#0c0c0d] shadow-tile transition-[background-color,transform] duration-200 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:shadow-none"
            >
              Connect your stack
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Cropped frosted-glass control plane preview matching Arclight's signature window */}
        <div className="relative mx-auto mt-12 h-[330px] max-w-[1136px] animate-appear px-3 [--appear-y:48px] [animation-delay:340ms] sm:mt-14 sm:h-[395px] sm:px-6 lg:h-[435px]">
          <div className="rounded-[26px] border border-white/60 bg-white/35 p-2 shadow-window backdrop-blur-md sm:rounded-[30px] sm:p-3 dark:border-white/[0.08] dark:bg-white/[0.05] dark:shadow-none">
            <div className="overflow-hidden rounded-[18px] border border-foreground/[0.06] bg-muted">
              <div
                role="group"
                aria-label="Interactive sample Stepfield release control plane"
                className="grid h-[560px] text-left text-[13px] leading-5 text-foreground md:grid-cols-[224px_minmax(0,1fr)] xl:grid-cols-[224px_minmax(0,1fr)_264px]"
              >
                {/* Left Sidebar */}
                <div className="hidden flex-col px-2.5 pt-3 md:flex">
                  <div className="flex items-center gap-2 pr-0.5 pl-1.5">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
                      <StepfieldMark size={14} />
                    </span>
                    <span className="text-sm font-medium">acme-prod</span>
                    <ChevronsUpDown
                      className="size-3.5 text-foreground/35"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="ml-auto rounded-md bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-foreground/75">
                      Sample
                    </span>
                  </div>

                  <div className="mt-3 flex h-8 items-center gap-2 rounded-lg bg-foreground/[0.05] px-2.5 text-muted-foreground">
                    <Search className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span className="truncate">Search releases</span>
                    <span className="ml-auto font-mono text-[11px] tracking-tight">⌘K</span>
                  </div>

                  <ul className="mt-3">
                    <li className="flex h-8 items-center gap-2.5 px-2.5 text-foreground/80">
                      <Layers className="size-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                      Release graph
                      <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
                        4
                      </span>
                    </li>
                    <li className="flex h-8 items-center gap-2.5 px-2.5 text-foreground/80">
                      <Activity className="size-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                      Incidents
                      <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
                        1
                      </span>
                    </li>
                    <li className="flex h-8 items-center gap-2.5 px-2.5 text-foreground/80">
                      <ShieldCheck className="size-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                      Agent queue
                      <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
                        {approved ? "1" : "2"}
                      </span>
                    </li>
                  </ul>

                  <p className="mt-4 flex h-7 items-center justify-between px-2.5 text-xs text-muted-foreground">
                    Services
                    <GitBranch className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </p>

                  <ul className="flex flex-col gap-0.5">
                    {SERVICE_LIST.map((key) => {
                      const item = SERVICE_VIEWS[key];
                      const active = activeService === key;
                      return (
                        <li key={key}>
                          <button
                            type="button"
                            aria-pressed={active}
                            onClick={() => setActiveService(key)}
                            className={`flex h-8 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring ${
                              active
                                ? "bg-card font-medium text-foreground shadow-[0_1px_2px_rgb(12_12_13/0.06)] dark:bg-white/[0.08] dark:shadow-none"
                                : "text-foreground/65 hover:bg-foreground/[0.05]"
                            }`}
                          >
                            <Terminal
                              className={`size-3.5 ${
                                active ? "text-foreground/70" : "text-foreground/40"
                              }`}
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span className="truncate">{item.name}</span>
                            {item.unread && !active ? (
                              <span className="mr-0.5 ml-auto size-1.5 rounded-full bg-accent" />
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <p className="mt-4 flex h-7 items-center justify-between px-2.5 text-xs text-muted-foreground">
                    Connected stack
                    <Globe className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </p>
                  <ul>
                    {view.stack.slice(0, 3).map((provider) => (
                      <li
                        key={provider.name}
                        className="flex h-8 items-center gap-2.5 px-2.5 text-foreground/80"
                      >
                        <span className="flex size-5 items-center justify-center rounded-md bg-card text-[11px] font-semibold text-foreground/80 ring-1 ring-foreground/[0.08]">
                          {provider.name.slice(0, 1)}
                        </span>
                        <span className="truncate">{provider.name}</span>
                        <span
                          className={`mr-0.5 ml-auto size-1.5 rounded-full ${
                            provider.status === "ok" ? "bg-status-ok" : "bg-accent"
                          }`}
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Center Panel */}
                <div className="m-2 flex min-w-0 flex-col rounded-[14px] border border-foreground/[0.06] bg-card md:ml-0 xl:mr-0">
                  <div className="flex h-15 shrink-0 items-center gap-3 px-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-muted text-foreground/60">
                      <Terminal className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 leading-4">
                      <p className="truncate text-sm leading-5 font-medium">{view.name}</p>
                      <p className="truncate font-mono text-xs text-muted-foreground">
                        {view.subtitle}
                      </p>
                    </div>
                    <div className="ml-auto flex shrink-0 items-center gap-2">
                      <div className="hidden items-center gap-1 sm:flex">
                        {view.stack.slice(0, 3).map((p) => (
                          <span
                            key={p.name}
                            className="inline-flex h-6 items-center gap-1.5 rounded-full bg-muted px-2.5 text-xs text-foreground/70"
                          >
                            <span
                              className={`size-1.5 rounded-full ${
                                p.status === "ok" ? "bg-status-ok" : "bg-accent"
                              }`}
                            />
                            {p.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Mobile service tabs */}
                  <div className="flex gap-2 overflow-x-auto px-4 pb-3 md:hidden">
                    {SERVICE_LIST.map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveService(key)}
                        className={`min-h-9 shrink-0 cursor-pointer rounded-full px-3.5 text-xs font-medium whitespace-nowrap ${
                          activeService === key
                            ? "bg-foreground text-background"
                            : "bg-muted text-foreground/80"
                        }`}
                      >
                        {key}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col gap-4 px-4 pt-1"
                    >
                      {view.entries.map((entry) => (
                        <div key={entry.id} className="flex gap-3">
                          <EntryBadge kind={entry.kind} />
                          <div className="min-w-0 flex-1">
                            <p className="flex flex-wrap items-baseline gap-2">
                              <span className="font-medium">{entry.actor}</span>
                              <span className="font-mono text-[11px] text-muted-foreground">
                                {entry.source}
                              </span>
                              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                                {entry.time}
                              </span>
                            </p>
                            <p className="mt-0.5 text-pretty text-foreground/80">
                              {entry.body}
                            </p>

                            {entry.attachment ? (
                              <div className="mt-2 inline-flex max-w-full items-center gap-2.5 rounded-xl bg-muted py-1.5 pr-4 pl-1.5">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-accent">
                                  <FileCode2
                                    className="size-4"
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                  />
                                </span>
                                <span className="min-w-0 leading-4">
                                  <span className="block truncate font-medium">
                                    {entry.attachment.title}
                                  </span>
                                  <span className="block truncate text-xs text-muted-foreground">
                                    {entry.attachment.meta}
                                  </span>
                                </span>
                              </div>
                            ) : null}

                            {entry.pills ? (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {entry.pills.map((pill) => (
                                  <span
                                    key={pill.label}
                                    className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs tabular-nums ${
                                      pill.highlight
                                        ? "bg-accent-soft font-medium text-accent-ink"
                                        : "bg-muted text-foreground/65"
                                    }`}
                                  >
                                    {pill.label}
                                  </span>
                                ))}
                              </div>
                            ) : null}

                            {entry.kind === "agent" &&
                            (activeService === "checkout-api" ||
                              activeService === "mcp-approvals") ? (
                              <div className="mt-2 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setApproved((prev) => !prev)}
                                  className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                                    approved
                                      ? "bg-status-ok/15 text-status-ok"
                                      : "bg-foreground text-background hover:bg-foreground/85"
                                  }`}
                                >
                                  {approved ? (
                                    <>
                                      <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                                      Approved &amp; logged
                                    </>
                                  ) : (
                                    "Approve rollback"
                                  )}
                                </button>
                                <span className="text-xs text-muted-foreground">
                                  Interactive sample
                                </span>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  <div className="mx-3 mt-auto mb-3 flex h-11 shrink-0 items-center gap-3 rounded-xl bg-muted pr-1.5 pl-3.5 text-muted-foreground">
                    <span className="truncate">
                      Inspect {view.name} or filter {view.release}…
                    </span>
                    <span className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
                      <Send className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </div>

                {/* Right Details Panel */}
                <div className="m-2 hidden flex-col rounded-[14px] border border-foreground/[0.06] bg-card p-4 xl:flex">
                  <p className="flex h-7 items-center justify-between text-sm font-medium">
                    Release details
                    <PanelRight
                      className="size-4 text-muted-foreground"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </p>

                  <p className="mt-4 text-xs text-muted-foreground">Correlated scope</p>
                  <p className="mt-1.5 text-pretty text-foreground/80">{view.summary}</p>

                  <p className="mt-5 text-xs text-muted-foreground">Readiness gates</p>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {view.gates.map((gate) => (
                      <li
                        key={gate.title}
                        className="flex items-center gap-2.5 rounded-xl bg-muted p-1.5"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-card text-foreground/70">
                          <ListChecks
                            className="size-4"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="min-w-0 leading-4">
                          <span className="block truncate font-medium">{gate.title}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {gate.detail}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 flex justify-between text-xs text-muted-foreground">
                    Governed agents
                    <span className="font-mono tabular-nums">3</span>
                  </p>
                  <ul className="mt-2.5 flex flex-col gap-2.5">
                    {[
                      { name: "Claude Code", scope: "Propose", icon: Cpu, active: true },
                      { name: "Codex", scope: "Read-only", icon: Database, active: true },
                      { name: "Cursor", scope: "Read-only", icon: CheckCircle2, active: true },
                    ].map((agent) => (
                      <li key={agent.name} className="flex items-center gap-2.5">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-foreground/70 ring-1 ring-foreground/[0.08]">
                          <agent.icon
                            className="size-3.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="truncate font-medium">{agent.name}</span>
                        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                          {agent.scope}
                          <Clock className="hidden size-3" aria-hidden="true" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
