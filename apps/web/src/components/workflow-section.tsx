"use client";

import { useState } from "react";
import {
  Bell,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  GitBranch,
  Link2,
  ListChecks,
  Pin,
  Plug,
  Server,
  ShieldCheck,
  X,
} from "lucide-react";
import { Reveal } from "./reveal";

const CONNECTORS = ["GitHub", "Vercel", "Supabase", "Sentry"] as const;

const RELEASE_SURFACES = [
  { group: "Production", name: "checkout-api", meta: "Vercel · rel_2026_041" },
  { group: "Production", name: "billing-worker", meta: "Railway · rel_2026_039" },
  { group: "Edge & Data", name: "edge-gateway", meta: "Cloudflare · 3 zones" },
  { group: "Edge & Data", name: "db-primary", meta: "Supabase · pooler v2" },
] as const;

const APPROVAL_CHECKS = [
  { id: "migration", label: "Verify database schema stays backward-compatible" },
  { id: "webhooks", label: "Confirm Stripe webhook retry queue is draining" },
  { id: "promote", label: "Approve production rollback to dpl_8b2f09a" },
] as const;

export function WorkflowSection() {
  const [copied, setCopied] = useState(false);
  const [pinned, setPinned] = useState<string>("checkout-api");
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    migration: true,
    webhooks: true,
    promote: false,
  });

  const copyEndpoint = () => {
    navigator.clipboard?.writeText("https://mcp.stepfield.dev/acme-prod").catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-title"
      className="scroll-mt-24 pb-24 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <Reveal>
            <h2
              id="workflow-title"
              className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
            >
              Connected to your stack in minutes
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              There is no hosting migration to plan. Authorize your existing providers,
              stream every release into one graph, and govern changes safely.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 flex flex-col gap-4 sm:mt-16 lg:gap-6">
          {/* Step 1 */}
          <li className="relative z-10 lg:sticky lg:top-24">
            <Reveal>
              <article className="grid origin-top gap-2 rounded-[32px] bg-muted p-2.5 ring-1 ring-background lg:h-[520px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:p-3">
                <div className="flex flex-col px-4 pt-6 pb-6 sm:px-7 sm:pt-8 lg:px-9 lg:py-10">
                  <span className="flex size-9 items-center justify-center rounded-full bg-card text-foreground/75">
                    <Plug className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
                    Connect without migrating
                  </h3>
                  <p className="mt-4 max-w-[420px] text-[17px] leading-relaxed text-pretty text-muted-foreground">
                    Link your providers over OAuth, scoped API tokens, webhooks, or
                    lightweight agents. Your code and databases never leave your accounts.
                  </p>
                  <ul className="mt-8 flex flex-col gap-3 text-[15px] leading-snug lg:mt-auto">
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Zero hosting migration or DNS cutover required
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Auto-detects repositories, previews, and env parity
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Starts read-only until you enable write policies
                    </li>
                  </ul>
                </div>

                <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[22px] bg-background px-6 py-12">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[length:28px_28px] bg-top bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
                  />
                  <div className="relative w-full max-w-[380px] text-[13px] leading-5">
                    <div className="rounded-2xl border border-foreground/[0.06] bg-card p-5 shadow-tile dark:shadow-none">
                      <p className="text-[15px] font-medium">
                        Connect providers to acme-prod
                      </p>
                      <p className="mt-0.5 text-muted-foreground">
                        Stream deploys, logs, and spend with zero lock-in.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 rounded-xl bg-muted p-2">
                        {CONNECTORS.map((name) => (
                          <span
                            key={name}
                            className="flex h-7 items-center gap-1.5 rounded-full border border-foreground/[0.06] bg-card pr-2 pl-2.5 font-medium"
                          >
                            <span className="size-1.5 rounded-full bg-status-ok" />
                            {name}
                            <X
                              className="size-3 text-muted-foreground"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </span>
                        ))}
                        <span className="flex h-7 items-center px-1.5 text-muted-foreground">
                          Add provider…
                        </span>
                      </div>

                      <div className="mt-2 flex h-10 items-center justify-between rounded-xl bg-muted px-3">
                        <span className="text-muted-foreground">Default scope</span>
                        <span className="flex items-center gap-1 font-medium">
                          Read + webhooks
                          <ChevronDown
                            className="size-3.5 text-muted-foreground"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <div className="mt-2 flex h-10 items-center gap-2 rounded-xl bg-muted pr-1 pl-3">
                        <Link2
                          className="size-4 shrink-0 text-muted-foreground"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-xs text-foreground/75">
                          mcp.stepfield.dev/acme-prod
                        </span>
                        <button
                          type="button"
                          onClick={copyEndpoint}
                          className="ml-auto h-8 w-[76px] shrink-0 cursor-pointer rounded-lg border border-foreground/[0.06] bg-card font-medium transition-colors duration-200 hover:bg-card/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <span aria-live="polite">{copied ? "Copied" : "Copy URL"}</span>
                        </button>
                      </div>

                      <p className="mt-4 flex h-10 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
                        Authorize 4 connectors
                      </p>
                    </div>

                    <div className="absolute -right-3 -bottom-6 flex items-center gap-2 rounded-full border border-foreground/[0.06] bg-card py-2 pr-4 pl-3 font-medium shadow-float sm:-right-8 dark:shadow-none">
                      <span className="size-2 rounded-full bg-status-ok" />
                      0 hosts migrated
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>

          {/* Step 2 */}
          <li className="relative z-20 lg:sticky lg:top-28">
            <Reveal>
              <article className="grid origin-top gap-2 rounded-[32px] bg-muted p-2.5 ring-1 ring-background lg:h-[520px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:p-3">
                <div className="flex flex-col px-4 pt-6 pb-6 sm:px-7 sm:pt-8 lg:px-9 lg:py-10">
                  <span className="flex size-9 items-center justify-center rounded-full bg-card text-foreground/75">
                    <GitBranch className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
                    Ship through one release graph
                  </h3>
                  <p className="mt-4 max-w-[420px] text-[17px] leading-relaxed text-pretty text-muted-foreground">
                    Every pull request, preview environment, DNS/SSL check, and
                    production deploy binds to one timeline you can inspect or roll back.
                  </p>
                  <ul className="mt-8 flex flex-col gap-3 text-[15px] leading-snug lg:mt-auto">
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Environment variable and secrets parity checks
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      DNS, TLS certificate, and preview readiness gates
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      One-click rollbacks synced to exact provider versions
                    </li>
                  </ul>
                </div>

                <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[22px] bg-background px-6 py-12">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[length:28px_28px] bg-top bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
                  />
                  <div className="relative w-full max-w-[380px] text-[13px] leading-5">
                    <div className="rounded-2xl border border-foreground/[0.06] bg-card p-2 pb-10 shadow-tile dark:shadow-none">
                      {(["Production", "Edge & Data"] as const).map((group) => (
                        <div key={group}>
                          <p className="px-2 pt-2 pb-1 text-xs text-muted-foreground">{group}</p>
                          {RELEASE_SURFACES.filter((s) => s.group === group).map((svc) => {
                            const isPinned = pinned === svc.name;
                            return (
                              <div key={svc.name} className="flex items-center gap-3 p-2">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-muted text-muted-foreground">
                                  <Server className="size-4" strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <span className="min-w-0 flex-1 leading-4">
                                  <span className="block font-medium">{svc.name}</span>
                                  <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                                    {svc.meta}
                                  </span>
                                </span>
                                <button
                                  type="button"
                                  aria-pressed={isPinned}
                                  aria-label={`Pin ${svc.name}`}
                                  onClick={() => setPinned(svc.name)}
                                  className={`flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                                    isPinned ? "text-accent" : "text-foreground/30"
                                  }`}
                                >
                                  <Pin
                                    className={`size-4 ${isPinned ? "fill-current" : ""}`}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>

                    <div className="absolute -bottom-8 -left-3 flex w-[252px] items-center gap-3 rounded-2xl border border-foreground/[0.06] bg-card p-2.5 shadow-float sm:-left-8 dark:shadow-none">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-accent">
                        <ListChecks className="size-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 leading-4">
                        <span className="flex justify-between font-medium">
                          Readiness gates
                          <span className="font-mono text-xs font-normal text-muted-foreground tabular-nums">
                            12/12
                          </span>
                        </span>
                        <span className="mt-2 block h-1 overflow-hidden rounded-full bg-foreground/10">
                          <span className="block h-full w-full rounded-full bg-accent" />
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>

          {/* Step 3 */}
          <li className="relative z-30 lg:sticky lg:top-32">
            <Reveal>
              <article className="grid origin-top gap-2 rounded-[32px] bg-muted p-2.5 ring-1 ring-background lg:h-[520px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:p-3">
                <div className="flex flex-col px-4 pt-6 pb-6 sm:px-7 sm:pt-8 lg:px-9 lg:py-10">
                  <span className="flex size-9 items-center justify-center rounded-full bg-card text-foreground/75">
                    <ShieldCheck className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[clamp(1.625rem,2.6vw,2.125rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
                    Govern humans and AI agents together
                  </h3>
                  <p className="mt-4 max-w-[420px] text-[17px] leading-relaxed text-pretty text-muted-foreground">
                    Connect Claude Code, Codex, or Cursor over Stepfield MCP. Agents
                    inspect production freely while human approvals gate every live change.
                  </p>
                  <ul className="mt-8 flex flex-col gap-3 text-[15px] leading-snug lg:mt-auto">
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Scoped tool permissions per agent and environment
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Human-in-the-loop approval gates with full diff context
                    </li>
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Immutable audit log for every read and write action
                    </li>
                  </ul>
                </div>

                <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[22px] bg-background px-6 py-12">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[length:28px_28px] bg-top bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
                  />
                  <div className="relative w-full max-w-[380px] text-[13px] leading-5">
                    <div className="rounded-2xl border border-foreground/[0.06] bg-card p-5 shadow-tile dark:shadow-none">
                      <p className="inline-flex h-6 items-center gap-1.5 rounded-full bg-accent-soft pr-2.5 pl-2 text-xs font-medium text-accent-ink">
                        <CheckCircle2 className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                        MCP Approval Gate
                      </p>
                      <p className="mt-3 text-lg leading-snug font-medium tracking-[-0.02em]">
                        Rollback checkout-api to dpl_8b2f09a
                      </p>
                      <p className="mt-2.5 flex items-center gap-2 text-muted-foreground">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                          <Bot className="size-3" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        Claude Code
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-xs">production</span>
                      </p>

                      <ul className="-mx-2 mt-4">
                        {APPROVAL_CHECKS.map((item) => {
                          const checked = Boolean(checkedIds[item.id]);
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                role="checkbox"
                                aria-checked={checked}
                                onClick={() => toggleCheck(item.id)}
                                className="flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left transition-colors duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                              >
                                <span
                                  className={`flex size-4.5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                                    checked
                                      ? "border-accent bg-accent text-accent-foreground"
                                      : "border-foreground/25"
                                  }`}
                                >
                                  {checked ? (
                                    <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                                  ) : null}
                                </span>
                                <span
                                  className={`transition-colors duration-200 ${
                                    checked ? "text-muted-foreground line-through" : ""
                                  }`}
                                >
                                  {item.label}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>

                      <p className="mt-3 font-mono text-xs text-muted-foreground">
                        Audit entry #8841 · waiting for human sign-off
                      </p>
                    </div>

                    <div className="absolute -top-5 -right-3 flex items-center gap-2 rounded-full border border-foreground/[0.06] bg-card py-2 pr-4 pl-3 font-medium shadow-float sm:-right-8 dark:shadow-none">
                      <Bell className="size-4 text-foreground/50" strokeWidth={1.5} aria-hidden="true" />
                      Human sign-off required
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}
