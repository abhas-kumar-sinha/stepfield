"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { StepfieldMark } from "@stepfield/ui/logo";

interface WaitlistContextValue {
  open: (source?: string) => void;
}

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function useWaitlist(): WaitlistContextValue {
  const ctx = useContext(WaitlistContext);
  if (!ctx) {
    throw new Error("useWaitlist must be used inside WaitlistProvider");
  }
  return ctx;
}

const STACK_OPTIONS = [
  "Vercel",
  "Render",
  "Railway",
  "Fly.io",
  "Cloudflare DNS",
  "GitHub MCP",
  "Supabase",
  "Neon",
  "Inngest",
  "Trigger.dev",
  "Sentry",
  "Claude Code / MCP",
];

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Solo builder");
  const [selectedStack, setSelectedStack] = useState<string[]>([
    "GitHub",
    "Vercel",
    "Supabase",
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [source, setSource] = useState("early-access");

  const open = useCallback((from = "early-access") => {
    setSource(from);
    setSubmitted(false);
    setError("");
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const toggleStack = (item: string) => {
    setSelectedStack((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Enter a valid work or personal email address.");
      return;
    }
    setError("");
    try {
      window.localStorage.setItem(
        "stepfield-early-access",
        JSON.stringify({
          email: cleaned,
          role,
          stack: selectedStack,
          source,
          recordedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage restrictions
    }
    setSubmitted(true);
  };

  return (
    <WaitlistContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-labelledby="waitlist-dialog-title"
        className="sf-dialog m-auto w-[min(94vw,520px)] overflow-hidden rounded-[28px] border border-border bg-card p-0 text-foreground shadow-float"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <StepfieldMark size={22} className="text-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Stepfield Early Access
              </span>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close early access dialog"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-muted text-foreground/70 transition-colors duration-200 hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {submitted ? (
            <div className="mt-6">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Check className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2
                id="waitlist-dialog-title"
                className="mt-4 text-2xl leading-tight font-medium tracking-[-0.03em]"
              >
                You are on the early-access list
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                Saved for <span className="font-medium text-foreground">{email}</span> with{" "}
                {selectedStack.length > 0
                  ? selectedStack.slice(0, 4).join(", ")
                  : "your production stack"}
                . Onboarding batches open in order; we will reach out before general
                availability.
              </p>
              <p className="mt-3 rounded-xl bg-muted px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                Note: This marketing preview stores your waitlist draft locally in your
                browser without creating an account or touching your infrastructure.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors duration-200 hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-5">
              <h2
                id="waitlist-dialog-title"
                className="text-2xl leading-tight font-medium tracking-[-0.03em]"
              >
                Connect your stack
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                Request early access to Stepfield. Zero hosting migration—tell us which
                providers you run today so we prioritize your connectors.
              </p>

              <div className="mt-5">
                <label htmlFor="waitlist-email" className="block text-sm font-medium">
                  Work or developer email
                </label>
                <input
                  ref={inputRef}
                  id="waitlist-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="you@company.dev"
                  className="mt-2 h-11 w-full rounded-xl border border-border bg-muted/60 px-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:bg-card focus:outline-none"
                />
                {error ? (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-status-alert">
                    {error}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <span className="block text-sm font-medium">How you ship</span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {["Solo builder", "Engineering team", "Agency"].map((option) => {
                    const active = role === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setRole(option)}
                        className={`h-9 cursor-pointer rounded-xl border px-2.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                          active
                            ? "border-accent bg-accent-soft text-accent-ink"
                            : "border-border bg-muted/50 text-foreground/75 hover:bg-muted"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <span className="block text-sm font-medium">Current stack</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {STACK_OPTIONS.map((item) => {
                    const active = selectedStack.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleStack(item)}
                        className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                          active
                            ? "border-accent/40 bg-accent-soft text-accent-ink"
                            : "border-border bg-muted/60 text-foreground/70 hover:bg-muted"
                        }`}
                      >
                        {active ? (
                          <Check className="size-3" strokeWidth={2} aria-hidden="true" />
                        ) : null}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="group mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-6 text-[15px] font-medium text-background transition-[background-color,transform] duration-200 hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
              >
                Request early access
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </form>
          )}
        </div>
      </dialog>
    </WaitlistContext.Provider>
  );
}
