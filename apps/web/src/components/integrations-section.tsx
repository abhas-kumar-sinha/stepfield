"use client";

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  BarChart2,
  Bot,
  Bug,
  Cloud,
  Code2,
  CreditCard,
  Database,
  FileCheck,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Mail,
  Server,
  ShieldCheck,
  Terminal,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

interface MarqueeItem {
  label: string;
  icon: LucideIcon;
}

const ROW_1: MarqueeItem[] = [
  { label: "GitHub", icon: GitBranch },
  { label: "Vercel", icon: Zap },
  { label: "Railway", icon: Server },
  { label: "Cloudflare", icon: Globe },
  { label: "AWS", icon: Cloud },
  { label: "DigitalOcean", icon: Layers },
  { label: "Preview Deploys", icon: Code2 },
  { label: "DNS & SSL", icon: ShieldCheck },
];

const ROW_2: MarqueeItem[] = [
  { label: "Supabase", icon: Database },
  { label: "Upstash", icon: Zap },
  { label: "Sentry", icon: Bug },
  { label: "PostHog", icon: BarChart2 },
  { label: "Better Stack", icon: Activity },
  { label: "Stripe", icon: CreditCard },
  { label: "Resend", icon: Mail },
  { label: "Inngest", icon: Workflow },
];

const ROW_3: MarqueeItem[] = [
  { label: "Claude Code", icon: Bot },
  { label: "Codex", icon: Terminal },
  { label: "Cursor", icon: Code2 },
  { label: "Remote MCP", icon: Workflow },
  { label: "OAuth 2.0", icon: KeyRound },
  { label: "Webhooks", icon: Webhook },
  { label: "REST API", icon: Server },
  { label: "Audit Log", icon: FileCheck },
];

function MarqueeRow({
  items,
  duration,
  reverse = false,
}: {
  items: MarqueeItem[];
  duration: string;
  reverse?: boolean;
}) {
  return (
    <div className="overflow-hidden">
      <ul
        style={{ "--marquee-duration": duration } as React.CSSProperties}
        className={`flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3 ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {[0, 1].map((dup) =>
          items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={`${dup}-${item.label}`}
                aria-hidden={dup === 1 ? true : undefined}
                className={`mr-3 flex h-14 shrink-0 items-center gap-3 rounded-2xl bg-muted pr-5 pl-2 ${
                  dup === 1 ? "motion-reduce:hidden" : ""
                }`}
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-foreground/[0.06] bg-card text-foreground/60 shadow-tile dark:shadow-none">
                  <Icon className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="text-[15px] font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}

export function IntegrationsSection() {
  const { open } = useWaitlist();

  return (
    <section
      id="integrations"
      aria-labelledby="integrations-title"
      className="scroll-mt-24 pb-24 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <Reveal>
            <h2
              id="integrations-title"
              className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
            >
              Connects to the stack you already run
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              Stepfield sits above your hosting, databases, error trackers, payments, and
              AI coding agents over OAuth, APIs, webhooks, and MCP—no migration required.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col gap-3 [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] motion-reduce:[mask-image:none] sm:mt-16">
            <MarqueeRow items={ROW_1} duration="64s" />
            <MarqueeRow items={ROW_2} duration="76s" reverse />
            <MarqueeRow items={ROW_3} duration="70s" />
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => open("integrations")}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full text-[15px] font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors duration-200 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Request early access for your stack
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
