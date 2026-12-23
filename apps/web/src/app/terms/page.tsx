import type { Metadata } from "next";
import Link from "next/link";
import { BurnHeading } from "@/components/burn-heading";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of stepfield.dev and early-access previews of the Stepfield production operating layer.",
};

const SECTIONS = [
  {
    title: "1. Early-access preview",
    body: "Stepfield (stepfield.dev) currently provides informational pages and interactive client-side sample workspaces. Sample boards, incident timelines, and MCP policy toggles illustrate planned product behavior and do not connect to live customer infrastructure.",
  },
  {
    title: "2. Planned pricing & availability",
    body: "Pricing listed on stepfield.dev (Starter $0, Pro $19/mo or $15/mo billed yearly, Team $59/mo or $47/mo billed yearly) reflects planned early-access USD rates. No payment card is collected to join the waitlist; founding teams receive final terms before general availability.",
  },
  {
    title: "3. Human responsibility for production changes",
    body: "Stepfield is designed around read-only defaults and explicit human sign-off gates. Users remain responsible for reviewing proposed dry-run diffs, rollback targets, and scoped permissions before authorizing changes in connected third-party accounts.",
  },
  {
    title: "4. Questions & updates",
    body: "These terms may be updated as Stepfield transitions from early access to general availability. Questions can be sent to hello@stepfield.dev.",
  },
];

export default function TermsPage() {
  return (
    <section aria-labelledby="terms-title" className="pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8 lg:px-10">
        <h1
          id="terms-title"
          className="text-[clamp(2.2rem,4.2vw,3.3rem)] leading-[1.06] font-medium tracking-[-0.036em] text-foreground"
        >
          <BurnHeading trigger="load" delayMs={80} text="Terms of Service" />
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated: December 2026 · Stepfield (stepfield.dev)
        </p>

        <div className="mt-12 divide-y divide-white/[0.09] border-y border-white/[0.09]">
          {SECTIONS.map((sec) => (
            <div key={sec.title} className="py-8">
              <h2 className="text-[20px] leading-snug font-medium tracking-[-0.02em] text-foreground">
                {sec.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-pretty text-muted-foreground">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          Also review our{" "}
          <Link href="/privacy" className="text-foreground underline decoration-white/30 underline-offset-4 hover:decoration-white">
            Privacy Policy
          </Link>{" "}
          or reach out via{" "}
          <Link href="/contact" className="text-foreground underline decoration-white/30 underline-offset-4 hover:decoration-white">
            Contact
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
