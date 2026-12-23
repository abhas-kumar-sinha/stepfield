"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";

export interface BurnSegment {
  text: string;
  className?: string;
  /** Optional responsive <br> className placed after this segment (e.g. "" for always, "hidden sm:inline"). */
  breakAfter?: string;
  /** If true, glue directly onto the previous word so punctuation never wraps orphaned. */
  attachPrev?: boolean;
}

interface BurnChar {
  ch: string;
  className?: string;
}

interface BurnWord {
  chars: BurnChar[];
  breakAfter?: string;
}

interface BurnHeadingProps {
  /** Plain string heading (use `segments` instead for explicit breaks or accent punctuation). */
  text?: string;
  /** Rich line/punctuation segments preserving responsive line breaks and accent tokens. */
  segments?: BurnSegment[];
  /** "load" triggers immediately via CSS keyframes for hero <h1>; "view" triggers on scroll. */
  trigger?: "load" | "view";
  /** Base delay in ms before the first character starts burning in. */
  delayMs?: number;
  className?: string;
}

function buildWords(segments: BurnSegment[]): { words: BurnWord[]; plainText: string } {
  const words: BurnWord[] = [];
  const plainParts: string[] = [];

  for (let s = 0; s < segments.length; s++) {
    const seg = segments[s];
    plainParts.push(s === 0 || seg.attachPrev ? seg.text : ` ${seg.text}`);

    const parts = seg.text.split(" ").filter(Boolean);
    for (let p = 0; p < parts.length; p++) {
      const chars: BurnChar[] = Array.from(parts[p]).map((ch) => ({
        ch,
        className: seg.className,
      }));
      const isLastPart = p === parts.length - 1;

      if (p === 0 && seg.attachPrev && words.length > 0) {
        const prev = words[words.length - 1];
        prev.chars.push(...chars);
        if (isLastPart && seg.breakAfter !== undefined) {
          prev.breakAfter = seg.breakAfter;
        }
      } else {
        words.push({
          chars,
          breakAfter: isLastPart ? seg.breakAfter : undefined,
        });
      }
    }
  }

  return { words, plainText: plainParts.join("") };
}

/**
 * Render-inspired per-character thermal burn reveal tuned to Stepfield's signal-ember palette.
 * - Identical SSR & client DOM markup (zero hydration mismatch under prefers-reduced-motion).
 * - Full accessible heading string stays inside `.sr-only`; animated spans are `aria-hidden`.
 * - Dynamic stagger matches Render's pacing: `min(24ms, 760ms / charCount)`.
 */
export function BurnHeading({
  text,
  segments,
  trigger = "view",
  delayMs = 0,
  className,
}: BurnHeadingProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(trigger === "load");

  const resolvedSegments: BurnSegment[] = segments ?? [{ text: text ?? "" }];
  const { words, plainText } = buildWords(resolvedSegments);

  let totalChars = 0;
  for (const w of words) totalChars += w.chars.length;
  const stepMs = Math.min(24, 760 / Math.max(totalChars, 1));

  useEffect(() => {
    if (trigger !== "view") return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -2% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger]);

  let charIdx = 0;

  return (
    <span
      ref={ref}
      className={className ? `sf-burn ${className}` : "sf-burn"}
      data-on={trigger}
      data-in={inView ? "true" : undefined}
      style={
        {
          "--burn-step": `${stepMs.toFixed(2)}ms`,
          "--burn-delay": `${delayMs}ms`,
        } as CSSProperties
      }
    >
      <span className="sr-only">{plainText}</span>
      <span aria-hidden="true">
        {words.map((word, wIdx) => (
          <Fragment key={wIdx}>
            {wIdx > 0 && words[wIdx - 1]?.breakAfter === undefined ? " " : null}
            <span className="sf-burn-word">
              {word.chars.map((item, cIdx) => {
                const i = charIdx++;
                return (
                  <span
                    key={`${i}-${cIdx}`}
                    className={
                      item.className
                        ? `sf-burn-char ${item.className}`
                        : "sf-burn-char"
                    }
                    style={{ "--i": i } as CSSProperties}
                  >
                    {item.ch}
                  </span>
                );
              })}
            </span>
            {word.breakAfter !== undefined ? (
              <br className={word.breakAfter || undefined} />
            ) : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
