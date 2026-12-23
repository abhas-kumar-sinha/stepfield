"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, ShieldCheck } from "lucide-react";
import { BurnHeading } from "./burn-heading";

export function ContactView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Early access & stack setup");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (!message.trim()) {
      setError("Please share a short note about what you need.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <section aria-labelledby="contact-title" className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-10">
        <div>
          <h1
            id="contact-title"
            className="text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.036em] text-balance text-foreground"
          >
            <BurnHeading trigger="load" delayMs={80} text="Get in touch" />
          </h1>
          <p className="mt-5 max-w-[440px] text-[16px] leading-[1.6] text-pretty text-muted-foreground sm:text-[17px]">
            Questions about early access, connectors, Cloudflare DNS scope, or Remote MCP
            policies? Send a note and we will follow up directly.
          </p>

          <dl className="mt-10 space-y-6 border-t border-white/[0.1] pt-8 text-[15px]">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <dt className="font-medium text-foreground">Direct email</dt>
                <dd className="mt-1 text-muted-foreground">hello@stepfield.dev</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 size-4.5 shrink-0 text-accent" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <dt className="font-medium text-foreground">Policies &amp; terms</dt>
                <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                  <Link href="/privacy" className="underline decoration-white/25 underline-offset-4 hover:text-foreground">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="underline decoration-white/25 underline-offset-4 hover:text-foreground">
                    Terms of Service
                  </Link>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-[24px] border border-white/[0.1] bg-[#121316] p-6 sm:p-8 lg:p-9">
          {sent ? (
            <div className="py-10 text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-status-ok/15 text-status-ok">
                <Check className="size-6" strokeWidth={2} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-[24px] font-medium tracking-[-0.025em] text-foreground">
                Message recorded
              </h2>
              <p className="mx-auto mt-2.5 max-w-[400px] text-[15px] leading-relaxed text-muted-foreground">
                Thanks{name.trim() ? `, ${name.trim()}` : ""}. This preview site saves
                inquiries locally only—for urgent questions, reach out at{" "}
                <span className="text-foreground">hello@stepfield.dev</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage("");
                }}
                className="mt-7 inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-white/[0.15] px-5 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.06]"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
                    Work email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-foreground">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-white/[0.12] bg-background px-3.5 text-sm text-foreground focus:border-accent focus:outline-none"
                >
                  <option>Early access &amp; stack setup</option>
                  <option>Connector request</option>
                  <option>MCP &amp; security questions</option>
                  <option>Team pricing &amp; partnerships</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share the deployment hosts, databases, or MCP workflow you want to connect..."
                  className="mt-2 w-full rounded-xl border border-white/[0.12] bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none"
                />
              </div>

              {error ? (
                <p role="alert" className="text-sm text-accent-ink">
                  {error}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-muted-foreground">
                  Client-side early-access preview form (no backend submission).
                </p>
                <button
                  type="submit"
                  className="group inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f6f5f2] px-6 text-sm font-medium text-[#0a0a09] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98]"
                >
                  <span>Send message</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
