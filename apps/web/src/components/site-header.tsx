"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowRight,
  Bot,
  ChevronDown,
  LayoutGrid,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { StepfieldMark } from "@stepfield/ui/logo";
import { BrandMark, type BrandMarkId } from "./provider-marks";
import { useWaitlist } from "./waitlist-provider";

const PLATFORM_MENU_ITEMS = [
  {
    href: "/platform",
    label: "Platform overview",
    desc: "Live infra board, always-on sentinel, and release graph.",
    icon: LayoutGrid,
  },
  {
    href: "/mcp",
    label: "Remote MCP control",
    desc: "Scoped production tools for Claude Code, Codex, and Cursor.",
    icon: Bot,
  },
  {
    href: "/#how-it-works",
    label: "Incident pipeline",
    desc: "How every alert traces, dry-runs, and closes on approval.",
    icon: Radio,
  },
  {
    href: "/#rollout",
    label: "Rollout & guardrails",
    desc: "Zero-migration OAuth setup and prod-strict policies.",
    icon: ShieldCheck,
  },
] as const;

const FEATURED_INTEGRATIONS: { id: BrandMarkId; name: string }[] = [
  { id: "github", name: "GitHub" },
  { id: "vercel", name: "Vercel" },
  { id: "railway", name: "Railway" },
  { id: "supabase", name: "Supabase" },
  { id: "upstash", name: "Upstash" },
  { id: "sentry", name: "Sentry" },
];

const DIRECT_LINKS = [
  { href: "/integrations", label: "Integrations" },
  { href: "/pricing", label: "Pricing" },
] as const;

export function SiteHeader() {
  const { open } = useWaitlist();
  const pathname = usePathname();
  const reducedMotion = Boolean(useReducedMotion());
  const [docked, setDocked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerShellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkScroll = () => {
      setDocked(window.scrollY > 12);
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        headerShellRef.current &&
        !headerShellRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  const isPlatformRoute = pathname === "/platform" || pathname === "/mcp";

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        docked ? "px-0 pt-0" : "px-3 pt-4 sm:pt-5 lg:pt-6"
      }`}
    >
      {/* Top-edge full-width hairline strip visible only when docked so concave fillets merge seamlessly */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 h-[1px] bg-nav transition-opacity duration-300 ${
          docked ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={headerShellRef}
        className="pointer-events-auto relative flex w-full max-w-[440px] flex-col items-center md:w-auto md:max-w-none"
      >
        <div className="relative flex w-full justify-center md:w-auto">
          {/* Left inverted concave corner fillet (visible when docked to top) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 22 22"
            className={`pointer-events-none absolute top-0 -left-[21px] hidden size-[22px] text-nav transition-opacity duration-300 md:block ${
              docked ? "opacity-100" : "opacity-0"
            }`}
          >
            <path d="M0 0H22V22C22 9.85 12.15 0 0 0Z" fill="currentColor" />
          </svg>

          {/* Right inverted concave corner fillet (visible when docked to top) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 22 22"
            className={`pointer-events-none absolute top-0 -right-[21px] hidden size-[22px] text-nav transition-opacity duration-300 md:block ${
              docked ? "opacity-100" : "opacity-0"
            }`}
          >
            <path d="M22 0H0V22C0 9.85 9.85 0 22 0Z" fill="currentColor" />
          </svg>

          <div
            data-docked={docked}
            className={`w-full bg-nav text-white transition-[border-radius,box-shadow,border-color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-auto ${
              docked
                ? "rounded-t-none rounded-b-[24px] border-x border-b border-white/[0.08] shadow-[0_20px_50px_-14px_rgb(0_0_0/0.85)]"
                : "rounded-[26px] border border-white/[0.09] shadow-[0_12px_34px_-12px_rgb(0_0_0/0.7)]"
            }`}
          >
            <nav
              aria-label="Primary"
              className={`flex items-center pr-1.5 pl-4 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-5 ${
                docked ? "h-[58px]" : "h-[52px]"
              }`}
            >
              <Link
                href="/"
                onClick={() => {
                  setMenuOpen(false);
                  setDropdownOpen(false);
                }}
                aria-label="Stepfield home"
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full text-[16px] leading-none font-semibold tracking-[-0.025em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-[17px]"
              >
                <StepfieldMark size={20} className="text-white" />
                Stepfield
              </Link>

              <ul className="ml-6 hidden h-9 items-center gap-0.5 md:flex lg:ml-9">
                <li
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-controls="stepfield-platform-menu"
                    onClick={() => setDropdownOpen((v) => !v)}
                    className={`inline-flex h-9 cursor-pointer items-center gap-1 rounded-full px-3.5 text-sm leading-none whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      dropdownOpen || isPlatformRoute
                        ? "bg-white/[0.1] font-medium text-white"
                        : "text-white/72 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    <span>Platform</span>
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </button>
                </li>

                {DIRECT_LINKS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex h-9 items-center rounded-full px-3.5 text-sm leading-none whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                          isActive
                            ? "bg-white/[0.1] font-medium text-white"
                            : "text-white/72 hover:bg-white/[0.08] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="ml-auto flex shrink-0 items-center gap-1.5 md:ml-7 lg:ml-9">
                <Link
                  href="/#faq"
                  onClick={() => setDropdownOpen(false)}
                  className="hidden h-9 items-center rounded-full px-3 text-sm leading-none text-white/70 transition-colors duration-200 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:flex"
                >
                  FAQ
                </Link>

                {/* Split pill CTA with Stepfield Signal Orange arrow tab */}
                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    setMenuOpen(false);
                    open("navbar");
                  }}
                  className="group inline-flex h-10 shrink-0 cursor-pointer items-stretch overflow-hidden rounded-full bg-accent text-sm leading-none font-medium whitespace-nowrap transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.97]"
                >
                  <span className="flex items-center rounded-r-full bg-[#f7f3ec] pr-4 pl-4 text-[#0a0a09] transition-colors duration-200 group-hover:bg-white">
                    <span className="hidden min-[380px]:inline">Connect stack</span>
                    <span className="min-[380px]:hidden">Access</span>
                  </span>
                  <span className="flex items-center justify-center pr-3 pl-2 text-[#0a0a09]">
                    <ArrowDownRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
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

            {/* Mobile Responsive Drawer with Expandable Platform Sub-Menu */}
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
                  <div className="flex flex-col gap-1 p-3">
                    <button
                      type="button"
                      aria-expanded={mobilePlatformOpen}
                      onClick={() => setMobilePlatformOpen((v) => !v)}
                      className="flex h-10 w-full cursor-pointer items-center justify-between rounded-xl px-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/[0.07]"
                    >
                      <span>Platform</span>
                      <ChevronDown
                        className={`size-4 text-white/60 transition-transform duration-200 ${
                          mobilePlatformOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {mobilePlatformOpen ? (
                        <motion.ul
                          initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden pl-2"
                        >
                          {PLATFORM_MENU_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/[0.07]"
                                >
                                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.05] text-white/85">
                                    <Icon className="size-3.5" strokeWidth={1.65} aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-sm font-medium text-white">
                                      {item.label}
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-snug text-white/55">
                                      {item.desc}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </motion.ul>
                      ) : null}
                    </AnimatePresence>

                    <div className="my-1 h-px bg-white/[0.07]" />

                    {[...DIRECT_LINKS, { href: "/#faq", label: "FAQ" }].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex h-10 items-center rounded-xl px-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/[0.07] hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Revolte-inspired Floating Platform Dropdown Panel */}
        <AnimatePresence>
          {dropdownOpen ? (
            <motion.div
              id="stepfield-platform-menu"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
              initial={reducedMotion ? false : { opacity: 0, y: -6, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 hidden w-[640px] overflow-hidden rounded-[22px] border border-white/[0.11] bg-[#16171a]/96 p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_32px_80px_-18px_rgba(0,0,0,0.92)] backdrop-blur-2xl md:block"
            >
              <div className="grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-4">
                {/* Left Platform Destinations */}
                <div>
                  <p className="px-2.5 pb-2 text-xs font-medium text-muted-foreground">
                    Platform
                  </p>
                  <ul className="space-y-1">
                    {PLATFORM_MENU_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setDropdownOpen(false)}
                            className={`group flex items-start gap-3 rounded-xl px-2.5 py-2.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                              active
                                ? "bg-white/[0.08]"
                                : "hover:bg-white/[0.06]"
                            }`}
                          >
                            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-foreground/85 transition-colors group-hover:border-white/20 group-hover:text-white">
                              <Icon className="size-4" strokeWidth={1.6} aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[13px] leading-snug font-medium text-foreground">
                                {item.label}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Right Connected Stack Quick Access */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#101114] p-3.5">
                  <div>
                    <p className="px-1.5 pb-2.5 text-xs font-medium text-muted-foreground">
                      Integrations
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {FEATURED_INTEGRATIONS.map((item) => (
                        <Link
                          key={item.id}
                          href="/integrations"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-[#16171b] px-2.5 py-2 text-xs font-medium text-foreground/85 transition-colors hover:border-white/20 hover:text-white"
                        >
                          <BrandMark id={item.id} className="size-3.5 shrink-0" />
                          <span className="truncate">{item.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/integrations"
                    onClick={() => setDropdownOpen(false)}
                    className="group mt-3.5 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                  >
                    <span>All 14+ integrations</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
