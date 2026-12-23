"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import {
  CHANGELOG_RELEASES,
  RELEASE_FILTER_TABS,
  RELEASE_TAG_LABELS,
  UPCOMING_V1_SCOPE,
  type ChangelogRelease,
  type ReleaseCategory,
} from "@/lib/changelog";
import { BurnHeading } from "./burn-heading";
import { ClosingCtaSection } from "./closing-cta-section";
import { Reveal } from "./reveal";
import { useWaitlist } from "./waitlist-provider";

const SPRING = { type: "spring" as const, stiffness: 460, damping: 38 };

const SECTION_HEADING_TONE: Record<string, string> = {
  Added: "text-status-ok",
  Improved: "text-accent-ink",
  Integrations: "text-[#8ec5ff]",
  Fixed: "text-foreground/85",
};

function matchesQuery(release: ChangelogRelease, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (
    release.version.toLowerCase().includes(q) ||
    release.title.toLowerCase().includes(q) ||
    release.date.toLowerCase().includes(q) ||
    release.summary?.toLowerCase().includes(q)
  ) {
    return true;
  }
  return release.sections.some(
    (section) =>
      section.heading.toLowerCase().includes(q) ||
      section.items.some(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
  );
}

export function ChangelogView() {
  const { open } = useWaitlist();
  const reducedMotion = Boolean(useReducedMotion());
  const tabId = useId();
  const searchId = useId();
  const [category, setCategory] = useState<ReleaseCategory>("all");
  const [query, setQuery] = useState("");

  const hasPublishedReleases = CHANGELOG_RELEASES.length > 0;

  const filteredReleases = useMemo(() => {
    return CHANGELOG_RELEASES.filter((release) => {
      if (category !== "all" && !release.tags.includes(category)) return false;
      return matchesQuery(release, query);
    });
  }, [category, query]);

  const filteredUpcomingSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UPCOMING_V1_SCOPE.filter((section) => {
      if (category === "integration" && section.heading !== "Integrations") {
        return false;
      }
      if (category === "feature" && section.heading !== "Added") {
        return false;
      }
      if (category === "improvement" || category === "fix") {
        return false;
      }
      if (!q) return true;
      return (
        section.heading.toLowerCase().includes(q) ||
        section.items.some(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        )
      );
    });
  }, [category, query]);

  return (
    <>
      <section
        aria-labelledby="changelog-title"
        className="pt-32 pb-14 sm:pt-40 sm:pb-20 lg:pb-24"
      >
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-10">
          {/* Header matching revolte.ai/changelog hierarchy */}
          <div className="max-w-180">
            <h1
              id="changelog-title"
              className="text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.036em] text-balance text-foreground"
            >
              <BurnHeading
                trigger="load"
                delayMs={80}
                text="What's new in Stepfield"
              />
            </h1>
            <p className="mt-5 max-w-145 text-[16px] leading-[1.6] text-pretty text-muted-foreground sm:text-[18px]">
              New features, improvements, integrations, and fixes, in the order they ship
              starting with Stepfield v1.0.0.
            </p>
          </div>

          {/* Filter tabs & search bar */}
          <div className="mt-10 flex flex-col gap-3 border-b border-white/10 pb-6 sm:mt-12 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter releases"
              className="inline-flex w-fit max-w-full overflow-x-auto rounded-full border border-white/10 bg-muted p-1 sf-no-scrollbar"
            >
              {RELEASE_FILTER_TABS.map((tab) => {
                const selected = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(tab.id)}
                    className="relative flex h-9 shrink-0 cursor-pointer items-center rounded-full px-3.5 text-xs font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-selected:text-foreground sm:px-4 sm:text-sm"
                  >
                    {selected ? (
                      <motion.span
                        layoutId={tabId}
                        transition={reducedMotion ? { duration: 0 } : SPRING}
                        className="absolute inset-0 rounded-full border border-white/10 bg-card"
                      />
                    ) : null}
                    <span className="relative">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <label htmlFor={searchId} className="relative block w-full lg:w-72">
              <span className="sr-only">Search releases</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search releases"
                className="h-10.5 w-full rounded-full border border-white/10 bg-muted pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground/80 focus:border-accent focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 right-2.5 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </label>
          </div>

          {/* 2-column sticky-date release timeline */}
          <div id="changelog-releases" className="divide-y divide-white/9">
            {hasPublishedReleases ? (
              filteredReleases.length > 0 ? (
                filteredReleases.map((release, idx) => (
                  <Reveal key={release.slug} delay={idx * 0.03}>
                    <article className="grid gap-6 py-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 lg:py-16">
                      <div>
                        <div className="lg:sticky lg:top-28">
                          <time
                            dateTime={release.isoDate}
                            className="block text-sm font-medium text-muted-foreground tabular-nums"
                          >
                            {release.date}
                          </time>
                          <p className="mt-1 font-mono text-xs text-foreground/75">
                            {release.version}
                          </p>
                        </div>
                      </div>

                      <div className="max-w-190">
                        <div className="flex flex-wrap items-center gap-2">
                          {release.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-foreground/85"
                            >
                              {RELEASE_TAG_LABELS[tag]}
                            </span>
                          ))}
                        </div>

                        <h2
                          id={release.slug}
                          className="mt-4 scroll-mt-28 text-[clamp(1.6rem,2.8vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.03em] text-foreground"
                        >
                          {release.title}
                        </h2>

                        {release.summary ? (
                          <p className="mt-3 text-[15px] leading-[1.6] text-pretty text-muted-foreground sm:text-[16px]">
                            {release.summary}
                          </p>
                        ) : null}

                        <div className="mt-8 space-y-8">
                          {release.sections.map((section) => (
                            <div key={section.heading}>
                              <h3
                                className={`text-sm font-medium ${
                                  SECTION_HEADING_TONE[section.heading] ?? "text-foreground"
                                }`}
                              >
                                {section.heading}
                                <span className="sr-only"> in {release.title}</span>
                              </h3>

                              <ul className="mt-4 space-y-4">
                                {section.items.map((item) => (
                                  <li
                                    key={item.title}
                                    className="flex flex-col gap-1 border-l border-white/10 pl-4"
                                  >
                                    <strong className="text-[15px] font-medium text-foreground">
                                      {item.title}
                                    </strong>
                                    <span className="text-pretty text-muted-foreground text-sm/relaxed">
                                      {item.description}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))
              ) : (
                <div className="py-16 text-center">
                  <p className="text-[16px] font-medium text-foreground">
                    No releases match your filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory("all");
                      setQuery("");
                    }}
                    className="mt-4 inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-white/14 px-5 text-sm font-medium text-foreground transition-colors hover:bg-white/6"
                  >
                    Reset filters
                  </button>
                </div>
              )
            ) : (
              /* Clean pre-launch timeline entry — ready to be replaced by v1.0.0+ releases */
              <article className="grid gap-6 py-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 lg:py-16">
                <div>
                  <div className="lg:sticky lg:top-28">
                    <p className="text-sm font-medium text-muted-foreground">
                      Pending launch
                    </p>
                    <p className="mt-1 font-mono text-xs text-accent-ink">v1.0.0</p>
                  </div>
                </div>

                <div className="max-w-190">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent-ink">
                      Milestone
                    </span>
                    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-foreground/85">
                      Pre-release
                    </span>
                  </div>

                  <h2
                    id="stepfield-1-0-0"
                    className="mt-4 scroll-mt-28 text-[clamp(1.6rem,2.8vw,2.25rem)] leading-[1.12] font-medium tracking-[-0.03em] text-foreground"
                  >
                    Official release entries start with Stepfield v1.0.0
                  </h2>

                  <p className="mt-3 text-[15px] leading-[1.6] text-pretty text-muted-foreground sm:text-[16px]">
                    Stepfield is currently in early access. No post-launch releases have
                    been published yet—once v1.0.0 goes live, every feature, improvement,
                    integration, and fix will be recorded here in chronological order.
                  </p>

                  {filteredUpcomingSections.length > 0 ? (
                    <div className="mt-8 space-y-8">
                      {filteredUpcomingSections.map((section) => (
                        <div key={section.heading}>
                          <h3
                            className={`text-sm font-medium ${
                              SECTION_HEADING_TONE[section.heading] ?? "text-foreground"
                            }`}
                          >
                            Planned for v1.0.0 · {section.heading}
                          </h3>
                          <ul className="mt-4 space-y-4">
                            {section.items.map((item) => (
                              <li
                                key={item.title}
                                className="flex flex-col gap-1 border-l border-white/10 pl-4"
                              >
                                <strong className="text-[15px] font-medium text-foreground">
                                  {item.title}
                                </strong>
                                <span className="text-pretty text-muted-foreground text-sm/relaxed">
                                  {item.description}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-8 rounded-2xl border border-white/10 bg-muted p-5 text-sm text-muted-foreground">
                      No published{" "}
                      <span className="text-foreground">
                        {RELEASE_FILTER_TABS.find((t) => t.id === category)?.label.toLowerCase()}
                      </span>{" "}
                      entries yet before v1.0.0.{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setCategory("all");
                          setQuery("");
                        }}
                        className="cursor-pointer font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}

                  <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/9 pt-6">
                    <button
                      type="button"
                      onClick={() => open("changelog")}
                      className="group inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#f6f5f2] px-5 text-[13px]/none font-medium text-[#0a0a09] transition-colors hover:bg-white sm:h-11 sm:text-sm/none"
                    >
                      <span>Join early access</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:size-4"
                        aria-hidden="true"
                      />
                    </button>
                    <Link
                      href="/blog"
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      <span>Read engineering notes</span>
                      <ArrowRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
