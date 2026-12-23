import { StepfieldMark } from "@stepfield/ui/logo";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeft,
  GitBranch,
  KeyRound,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { authClient } from "~/lib/auth-client";
import { CONSOLE_CONFIG } from "~/lib/config";
import { OrganicMist } from "./organic-mist";

export type AuthMode = "signin" | "signup";
type AuthStep = "email" | "details";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "Enter your email address to continue.";
  if (!EMAIL_PATTERN.test(value)) return "Enter a valid email address (e.g. you@company.dev).";
  if (value.includes("..")) return "Email address cannot contain consecutive dots.";
  return null;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.18-.02-2.14-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
      />
    </svg>
  );
}

function formatAuthError(err: unknown, fallback: string): string {
  const raw =
    typeof err === "object" && err !== null && "message" in err
      ? String((err as { message?: unknown }).message ?? "")
      : err instanceof Error
        ? err.message
        : "";
  if (/failed to fetch|connection refused|networkerror/i.test(raw)) {
    return `Could not reach the auth server (${CONSOLE_CONFIG.authUrl}). Start the API server with pnpm dev:api (or pnpm dev).`;
  }
  return raw || fallback;
}

const pillOutlineBtn =
  "inline-flex h-10.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-white/14 bg-white/3 px-5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-white/24 hover:bg-white/7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";

const pillInput =
  "h-10.5 w-full rounded-full border border-white/14 bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground/75 transition-colors duration-200 focus:border-accent focus:bg-white/2 focus:outline-none";

export function AuthSplitForm({ initialMode }: { initialMode: AuthMode }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [step, setStep] = useState<AuthStep>("email");
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const isSignUp = mode === "signup";
  const termsUrl = `${CONSOLE_CONFIG.webUrl}/terms`;
  const privacyUrl = `${CONSOLE_CONFIG.webUrl}/privacy`;

  useEffect(() => {
    if (step !== "details") return;
    const t = window.setTimeout(() => {
      if (isSignUp) nameInputRef.current?.focus();
      else passwordInputRef.current?.focus();
    }, 80);
    return () => window.clearTimeout(t);
  }, [step, isSignUp]);

  function switchMode(next: AuthMode) {
    setMode(next);
    setStep("email");
    setDirection("back");
    setError("");
    setDone(false);
    void navigate({ to: next === "signup" ? "/sign-up" : "/sign-in", replace: true });
  }

  function handleContinueEmail(e: FormEvent) {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    setEmail(email.trim());
    setError("");
    setDirection("forward");
    setStep("details");
  }

  function handleBack() {
    setError("");
    setDirection("back");
    setStep("email");
  }

  async function handleSocial(provider: "google" | "github") {
    setError("");
    try {
      const res = await authClient.signIn.social({
        provider,
        callbackURL: window.location.origin,
      });
      if (res?.error) {
        setError(formatAuthError(res.error, `Could not start ${provider} sign-in.`));
      }
    } catch (err) {
      setError(formatAuthError(err, `Could not start ${provider} sign-in.`));
    }
  }

  async function handlePasskey() {
    setError("");
    setPending(true);
    try {
      const res = await authClient.signIn.passkey();
      setPending(false);
      if (res?.error) {
        setError(formatAuthError(res.error, "Passkey authentication failed."));
        return;
      }
      window.location.href = "/";
    } catch (err) {
      setPending(false);
      setError(formatAuthError(err, "Passkey authentication failed."));
    }
  }

  async function onSubmitDetails(e: FormEvent) {
    e.preventDefault();
    setError("");

    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }

    if (isSignUp && !name.trim()) {
      setError("Enter your full name to continue.");
      return;
    }

    if (isSignUp && !acceptedTerms) {
      setError("Please accept the Terms of Service and Privacy Policy to create an account.");
      return;
    }

    setPending(true);
    try {
      if (isSignUp) {
        const res = await authClient.signUp.email({
          name: name.trim(),
          email: email.trim(),
          password,
          callbackURL: window.location.origin,
        });
        setPending(false);
        if (res.error) {
          setError(formatAuthError(res.error, "Could not create account."));
          return;
        }
        setDone(true);
        return;
      }

      const res = await authClient.signIn.email({
        email: email.trim(),
        password,
        callbackURL: window.location.origin,
      });
      setPending(false);
      if (res.error) {
        setError(formatAuthError(res.error, "Sign in failed. Check your credentials."));
        return;
      }
      window.location.href = "/";
    } catch (err) {
      setPending(false);
      setError(
        formatAuthError(
          err,
          isSignUp ? "Could not create account." : "Sign in failed.",
        ),
      );
    }
  }

  const stepAnimClass = direction === "forward" ? "sf-step-forward" : "sf-step-back";

  return (
    <div className="grid min-h-dvh w-full bg-background text-foreground lg:h-dvh lg:grid-cols-2 lg:overflow-hidden">
      {/* Left 50% — Fixed-height no-scroll pill auth column */}
      <div className="flex flex-col justify-between px-6 py-5 sm:px-10 lg:h-dvh lg:overflow-hidden lg:px-14 lg:py-6">
        <div className="mx-auto flex w-full max-w-88 flex-1 flex-col justify-center overflow-hidden">
          {done ? (
            <div className="sf-step-forward space-y-4">
              <a
                href={CONSOLE_CONFIG.webUrl}
                aria-label="Stepfield home"
                className="mb-5 inline-flex w-fit items-center rounded-full text-foreground"
              >
                <StepfieldMark size={38} className="text-foreground" />
              </a>
              <h1 className="text-[1.75rem] leading-[1.1] font-medium tracking-[-0.032em] text-foreground">
                Account created
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Workspace ready for{" "}
                <span className="font-medium text-foreground">{email}</span>. Check your
                inbox if verification is enabled, or open the console now.
              </p>
              <a
                href="/"
                className="inline-flex h-10.5 w-full items-center justify-center rounded-full bg-[#f6f5f2] px-5 text-sm font-medium text-[#0a0a09] transition-colors hover:bg-white"
              >
                Open console
              </a>
            </div>
          ) : step === "email" ? (
            <div key={`email-${mode}`} className={stepAnimClass}>
              <a
                href={CONSOLE_CONFIG.webUrl}
                aria-label="Stepfield home"
                className="mb-6 inline-flex w-fit items-center rounded-full text-foreground transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <StepfieldMark size={38} className="text-foreground" />
              </a>

              <h1 className="text-[1.85rem] leading-[1.1] font-medium tracking-[-0.032em] text-foreground">
                {isSignUp ? "Create your account" : "Log in"}
              </h1>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => void handleSocial("google")}
                  className={pillOutlineBtn}
                >
                  <GoogleIcon />
                  Continue with Google
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => void handleSocial("github")}
                  className={pillOutlineBtn}
                >
                  <GitHubIcon />
                  Continue with GitHub
                </button>
                {!isSignUp ? (
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => void handlePasskey()}
                    className={pillOutlineBtn}
                  >
                    <KeyRound
                      className="size-4 shrink-0"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    Continue with passkey
                  </button>
                ) : null}
              </div>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-white/10" />
                <span className="text-xs font-medium text-muted-foreground">OR</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <form onSubmit={handleContinueEmail} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="auth-email-step1"
                    className="mb-1.5 block text-xs font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="auth-email-step1"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Email"
                    className={pillInput}
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-2xl border border-status-alert/35 bg-accent-soft px-3.5 py-2 text-xs leading-relaxed text-accent-ink"
                  >
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex h-10.5 w-full cursor-pointer items-center justify-center rounded-full bg-[#f6f5f2] px-5 text-sm font-medium text-[#0a0a09] transition-[background-color,transform] duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Continue
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-muted-foreground">
                {isSignUp ? (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signin")}
                      className="cursor-pointer font-medium text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      Log in
                    </button>
                  </>
                ) : (
                  <>
                    Don&apos;t have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                      className="cursor-pointer font-medium text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      Create your account
                    </button>
                  </>
                )}
              </p>

              <div className="mt-5 flex items-center justify-center gap-2 border-t border-white/10 pt-4 text-xs text-muted-foreground">
                <Lock
                  className="size-3.5 text-foreground/70"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <span>
                  Read-only by default ·{" "}
                  <span className="font-medium text-foreground/90">zero migration</span>
                </span>
              </div>
            </div>
          ) : (
            <div key={`details-${mode}`} className={stepAnimClass}>
              <button
                type="button"
                onClick={handleBack}
                className="mb-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <ArrowLeft className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                Back
              </button>

              <h1 className="text-[1.75rem] leading-[1.1] font-medium tracking-[-0.032em] text-foreground">
                {isSignUp ? "Finish creating account" : "Enter your password"}
              </h1>

              <form onSubmit={onSubmitDetails} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="auth-email-step2"
                    className="mb-1.5 block text-xs font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="auth-email-step2"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Email"
                    className={pillInput}
                  />
                </div>

                {isSignUp ? (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="mb-1.5 block text-xs font-medium text-foreground"
                    >
                      Full name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="auth-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Ada Lovelace"
                      className={pillInput}
                    />
                  </div>
                ) : null}

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="auth-password"
                      className="text-xs font-medium text-foreground"
                    >
                      Password{isSignUp ? " (min. 10 chars)" : ""}
                    </label>
                    {!isSignUp ? (
                      <Link
                        to="/reset-password"
                        className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Forgot?
                      </Link>
                    ) : null}
                  </div>
                  <input
                    ref={passwordInputRef}
                    id="auth-password"
                    type="password"
                    required
                    minLength={isSignUp ? 10 : undefined}
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Password"
                    className={pillInput}
                  />
                </div>

                {isSignUp ? (
                  <label className="flex cursor-pointer items-start gap-2.5 px-1 pt-0.5 text-xs leading-relaxed text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => {
                        setAcceptedTerms(e.target.checked);
                        if (error) setError("");
                      }}
                      className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border border-white/20 bg-transparent accent-[#ff7d42]"
                    />
                    <span>
                      I agree to the{" "}
                      <a
                        href={termsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                      >
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a
                        href={privacyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                ) : null}

                {error ? (
                  <p
                    role="alert"
                    className="rounded-2xl border border-status-alert/35 bg-accent-soft px-3.5 py-2 text-xs leading-relaxed text-accent-ink"
                  >
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={pending}
                  className="mt-2 inline-flex h-10.5 w-full cursor-pointer items-center justify-center rounded-full bg-[#f6f5f2] px-5 text-sm font-medium text-[#0a0a09] transition-[background-color,transform] duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {pending
                    ? isSignUp
                      ? "Creating account…"
                      : "Signing in…"
                    : isSignUp
                      ? "Create account"
                      : "Log in"}
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between text-xs text-muted-foreground">
          <span>console.stepfield.dev</span>
          <div className="flex items-center gap-4">
            <a href={termsUrl} className="transition-colors hover:text-foreground">
              Terms
            </a>
            <a href={privacyUrl} className="transition-colors hover:text-foreground">
              Privacy
            </a>
          </div>
        </div>
      </div>

      {/* Right 50% — Inset brushed titanium metallic panel with film grain */}
      <div className="hidden p-3.5 lg:flex lg:h-dvh xl:p-4">
        <div
          aria-hidden="true"
          className="relative isolate flex flex-1 flex-col justify-between overflow-hidden rounded-[28px] border border-white/12 bg-[#0e1013] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] xl:rounded-4xl xl:p-11"
        >
          <OrganicMist palette="titanium" metallic grain={0.07} seed={2.4} />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/48 via-black/22 to-black/68" />

          <div className="relative flex items-center justify-end">
            <span className="rounded-full border border-white/14 bg-black/30 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur-md">
              sample · prod
            </span>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-[22px] border border-white/14 bg-[#0d0e10]/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_32px_72px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/9 px-5 py-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                  <span className="size-2 rounded-full bg-status-ok" />
                  acme-prod
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  release graph
                </span>
              </div>

              <ul className="divide-y divide-white/8">
                <li className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground/90">
                      <GitBranch className="size-4" strokeWidth={1.65} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">GitHub</p>
                      <p className="truncate font-mono text-xs text-muted-foreground">
                        main · 9f4c2a1
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-status-ok/12 px-2.5 py-0.5 text-xs font-medium text-status-ok">
                    <span className="size-1.5 rounded-full bg-current" />
                    linked
                  </span>
                </li>

                <li className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground/90">
                      <Activity className="size-4" strokeWidth={1.65} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">Vercel</p>
                      <p className="truncate font-mono text-xs text-muted-foreground">
                        production · edge
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-ink">
                    <span className="size-1.5 rounded-full bg-accent" />
                    watched
                  </span>
                </li>

                <li className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground/90">
                      <ShieldCheck className="size-4" strokeWidth={1.65} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">Remote MCP</p>
                      <p className="truncate font-mono text-xs text-muted-foreground">
                        Claude Code · Codex · Cursor
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-status-warn/12 px-2.5 py-0.5 text-xs font-medium text-status-warn">
                    <span className="size-1.5 rounded-full bg-current" />
                    gated
                  </span>
                </li>
              </ul>

              <div className="flex items-center justify-between border-t border-white/9 bg-white/3 px-5 py-2.5 text-xs">
                <span className="text-muted-foreground">
                  Dry-run validated · awaiting sign-off
                </span>
                <span className="rounded-full bg-[#f6f5f2] px-3 py-1 font-medium text-[#0a0a09]">
                  Review
                </span>
              </div>
            </div>
          </div>

          <div className="relative max-w-md">
            <p className="text-[clamp(1.6rem,2.3vw,2.1rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white">
              Follow the release.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Unified deployments, live logs, and human-approved MCP controls across your
              existing stack.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
