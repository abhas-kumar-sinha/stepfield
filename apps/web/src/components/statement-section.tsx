"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Bell, LayoutGrid, ShieldCheck } from "lucide-react";
import { Reveal } from "./reveal";

const STATEMENT =
  "An AI-first operating layer watches every deploy, log stream, and cloud bill in one place. Your always-on sentinel catches regressions before users do—and every fix waits for your sign-off.";

const WORDS = STATEMENT.split(" ");

const PILLARS = [
  {
    icon: Bell,
    title: "Always-on log sentinel",
    body: "A dedicated AI agent streams runtime logs, errors, and deploy diffs 24/7—notifying you with root cause instead of noisy alerts.",
  },
  {
    icon: LayoutGrid,
    title: "One live infra board",
    body: "See every Vercel app, Railway service, Supabase database, and Cloudflare route wired together with zero migration.",
  },
  {
    icon: ShieldCheck,
    title: "Governed over MCP",
    body: "Claude Code, Codex, and Cursor inspect live production and draft fixes behind human approval gates and immutable audit logs.",
  },
];

function ScrubWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  // Fast, crisp sequential fill across the upper-middle viewport
  const start = (index / total) * 0.62;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.46, 1]);

  return (
    <motion.span style={reduced ? undefined : { opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function StatementSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.92", "start 0.34"],
  });

  return (
    <section
      aria-label="Stepfield product thesis"
      className="pb-20 pt-32 sm:pt-36 lg:pt-40"
    >
      <div
        ref={containerRef}
        className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-10"
      >
        <p className="max-w-230 text-[clamp(1.625rem,3vw,2.45rem)] leading-[1.24] font-medium tracking-[-0.03em] text-foreground">
          {WORDS.map((word, idx) => (
            <ScrubWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              total={WORDS.length}
              progress={scrollYProgress}
              reduced={reduced}
            />
          ))}
        </p>

        <div className="mt-16 grid gap-8 sm:mt-20 sm:grid-cols-3 sm:gap-10">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <h2 className="flex items-center gap-2.5 text-[17px] leading-snug font-medium tracking-[-0.015em] text-foreground">
                  <Icon
                    className="size-4.5 shrink-0 text-accent"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>{pillar.title}</span>
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-pretty text-muted-foreground">
                  {pillar.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
