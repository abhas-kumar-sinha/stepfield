"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { StepfieldMark } from "@stepfield/ui/logo";
import { useWaitlist } from "./waitlist-provider";

const NAV_LINKS = [
  { href: "#capabilities", label: "Platform" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#integrations", label: "Integrations" },
  { href: "#architecture", label: "Architecture" },
  { href: "#governance", label: "Control modes" },
] as const;

export function SiteHeader() {
  const { open } = useWaitlist();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (hoveredIdx === null) return;
    const el = itemRefs.current[hoveredIdx];
    const list = listRef.current;
    if (!el || !list) return;
    const elRect = el.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    setPillStyle({ left: elRect.left - listRect.left, width: elRect.width });
  }, [hoveredIdx]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:pt-5 lg:pt-6">
      <div
        data-scrolled={scrolled}
        className="pointer-events-auto w-full max-w-[420px] animate-appear rounded-[26px] bg-nav text-white shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] ring-1 ring-white/[0.08] transition-shadow duration-300 [--appear-y:-14px] data-[scrolled=true]:shadow-[0_18px_44px_-14px_rgb(0_0_0/0.6)] md:w-auto md:max-w-none"
      >
        <nav aria-label="Primary" className="flex h-[52px] items-center pr-1.5 pl-3.5 sm:pl-4 md:pl-5">
          <a
            href="#top"
            aria-label="Stepfield home"
            className="inline-flex shrink-0 items-center gap-2 rounded-full text-[16px] leading-none font-semibold tracking-[-0.025em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:gap-2.5 sm:text-[17px]"
          >
            <StepfieldMark size={20} className="text-white" />
            Stepfield
          </a>

          <ul
            ref={listRef}
            onMouseLeave={() => setHoveredIdx(null)}
            className="relative ml-4 hidden h-9 items-center md:flex lg:ml-8"
          >
            <li
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-white/[0.1] transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: hoveredIdx !== null ? pillStyle.width : 0,
                opacity: hoveredIdx !== null ? 1 : 0,
                transform: `translateX(${pillStyle.left}px)`,
              }}
            />
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href}>
                <a
                  ref={(node) => {
                    itemRefs.current[idx] = node;
                  }}
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  className="relative flex h-9 items-center rounded-full px-2.5 text-[13px] leading-none whitespace-nowrap text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:px-3.5 lg:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-4 lg:ml-8">
            <a
              href="#faq"
              className="hidden h-9 items-center rounded-full px-3.5 text-sm leading-none text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:flex"
            >
              FAQ
            </a>
            <button
              type="button"
              onClick={() => open("navbar")}
              className="flex h-10 shrink-0 cursor-pointer items-center rounded-full bg-white px-3.5 text-[13px] leading-none font-medium whitespace-nowrap text-[#0c0c0d] transition-[background-color,transform] duration-200 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.97] sm:px-4.5 sm:text-sm"
            >
              <span className="hidden min-[380px]:inline">Connect your stack</span>
              <span className="min-[380px]:hidden">Early access</span>
            </button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/[0.08] text-white transition-colors duration-200 hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
                className="size-5"
              >
                <path
                  d="M4 7.5h12"
                  className={`origin-center transition-transform duration-300 [transform-box:fill-box] ${
                    menuOpen ? "translate-y-[2.5px] rotate-45" : ""
                  }`}
                />
                <path
                  d="M4 12.5h12"
                  className={`origin-center transition-transform duration-300 [transform-box:fill-box] ${
                    menuOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                  }`}
                />
              </svg>
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {menuOpen ? (
            <motion.div
              id="mobile-nav-drawer"
              initial={reducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.08] md:hidden"
            >
              <ul className="flex flex-col gap-1 p-3">
                {[...NAV_LINKS, { href: "#faq", label: "FAQ" }].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex h-10 items-center rounded-xl px-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.08] hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
