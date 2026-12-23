"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

const FAQS = [
  {
    q: "Do we have to migrate our hosting or databases to Stepfield?",
    a: "No. Stepfield is an operating layer that connects above your existing infrastructure via OAuth, scoped API tokens, webhooks, SDKs, or lightweight agents. Your repositories, deployments, DNS, and databases remain in your own provider accounts.",
  },
  {
    q: "Which providers and AI coding agents work with Stepfield?",
    a: "Stepfield connects to 14+ core providers including GitHub, Vercel, Railway, Cloudflare, Supabase, Upstash, Sentry, PostHog, Better Stack, Stripe, Resend, AWS, DigitalOcean, and Inngest—alongside governed MCP + API access for Claude Code, Codex, and Cursor.",
  },
  {
    q: "How does Stepfield stop AI agents from making unsafe production changes?",
    a: "Every agent receives explicit, environment-scoped permissions. By default, agents can inspect deploys, logs, and errors freely and propose fixes or rollbacks—while any production mutation requires human sign-off and is written to an immutable audit log.",
  },
  {
    q: "How does cross-service root-cause correlation work?",
    a: "Instead of firing isolated alerts from each dashboard, Stepfield binds commits, builds, config diffs, database metrics, background jobs, and error spikes into a single release graph—so regressions point straight to the change that triggered them.",
  },
  {
    q: "Can solo builders or agencies manage multiple applications in one place?",
    a: "Yes. Solo developers can watch their entire multi-provider stack in one view, and agencies can isolate each client application into its own workspace while keeping unified visibility into uptime, SSL, deployments, and spend.",
  },
  {
    q: "How do we get early access?",
    a: "Click Connect your stack to join the early-access list and share which providers you run today. We are onboarding teams in batches and will reach out directly as your stack connectors open.",
  },
];

export function FaqSection() {
  const { open } = useWaitlist();
  const reducedMotion = useReducedMotion();
  const baseId = useId();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-10">
        <div>
          <div className="flex max-w-[720px] flex-col items-start">
            <Reveal>
              <h2
                id="faq-title"
                className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
              >
                Questions, answered
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-5 max-w-[440px] text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                Evaluating Stepfield for your production stack? Join early access or write
                to us with your provider list.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <button
              type="button"
              onClick={() => open("faq")}
              className="group mt-7 inline-flex cursor-pointer items-center gap-1.5 rounded-full text-[15px] font-medium underline decoration-foreground/25 underline-offset-4 transition-colors duration-200 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Request early access
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>

        <ul className="flex flex-col gap-2">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const buttonId = `${baseId}-btn-${idx}`;
            const panelId = `${baseId}-panel-${idx}`;
            return (
              <Reveal key={item.q} delay={idx * 0.03}>
                <li className="rounded-3xl bg-muted">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-start justify-between gap-6 rounded-3xl py-4 pr-4 pl-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:pl-7"
                    >
                      <span className="py-1.5 text-[17px] leading-6 font-medium tracking-[-0.01em]">
                        {item.q}
                      </span>
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-300 ${
                          isOpen
                            ? "rotate-45 bg-foreground text-background"
                            : "bg-card text-foreground"
                        }`}
                      >
                        <Plus className="size-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[600px] pr-16 pb-6 pl-6 text-[15px] leading-relaxed text-pretty text-muted-foreground sm:pb-7 sm:pl-7">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
