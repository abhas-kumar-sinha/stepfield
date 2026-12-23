"use client";

import { ArrowRight } from "lucide-react";
import { LightField } from "./light-field";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

export function ClosingCtaSection() {
  const { open } = useWaitlist();

  return (
    <section
      id="early-access"
      aria-labelledby="cta-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[32px]">
          <LightField
            className="[--field-ceiling:215px] sm:[--field-ceiling:250px] lg:[--field-ceiling:300px]"
            reach={0.62}
            seed={2.4}
          />

          <div className="relative mx-auto flex max-w-[760px] flex-col items-center px-5 pt-20 pb-24 text-center sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-44">
            <Reveal>
              <h2
                id="cta-title"
                className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] font-medium tracking-[-0.04em] text-balance"
              >
                Follow every release in one place
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-5 max-w-[500px] text-[17px] leading-relaxed text-pretty text-foreground/70 sm:text-xl sm:leading-[1.5]">
                Connect your existing providers with zero migration. Request early access
                for your team or solo production stack.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => open("closing-cta")}
                  className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/[0.06] bg-white px-6 text-[15px] leading-none font-medium whitespace-nowrap text-[#0c0c0d] shadow-tile transition-[background-color,transform] duration-200 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:shadow-none"
                >
                  Connect your stack
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
                <a
                  href="#capabilities"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/50 bg-white/35 px-6 text-[15px] leading-none font-medium whitespace-nowrap text-foreground backdrop-blur-md transition-[background-color,transform] duration-200 hover:bg-white/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:border-white/10 dark:bg-black/40 dark:hover:bg-black/55"
                >
                  Explore capabilities
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
