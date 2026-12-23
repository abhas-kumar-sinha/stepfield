"use client";

import { StepfieldLogo } from "@stepfield/ui/logo";
import { useWaitlist } from "./waitlist-provider";

const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Capabilities", href: "#capabilities" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Integrations", href: "#integrations" },
      { label: "Architecture", href: "#architecture" },
      { label: "Control modes", href: "#governance" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "Production health", href: "#capabilities" },
      { label: "Root-cause correlation", href: "#capabilities" },
      { label: "Deployment gates", href: "#how-it-works" },
      { label: "Spend intelligence", href: "#capabilities" },
    ],
  },
  {
    title: "Governance",
    links: [
      { label: "Remote MCP", href: "#architecture" },
      { label: "Human approvals", href: "#how-it-works" },
      { label: "Scoped permissions", href: "#governance" },
      { label: "Immutable audit log", href: "#governance" },
    ],
  },
  {
    title: "Access",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Early access", href: "#early-access" },
      { label: "Connect your stack", href: "#waitlist" },
    ],
  },
] as const;

export function SiteFooter() {
  const { open } = useWaitlist();

  return (
    <footer className="pt-20 pb-24 sm:pt-24 sm:pb-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <a
              href="#top"
              aria-label="Stepfield home"
              className="inline-flex items-center rounded-full text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <StepfieldLogo markSize={22} />
            </a>
            <p className="mt-5 max-w-[260px] text-[15px] leading-relaxed text-muted-foreground">
              The operating layer for modern software production. Follow the release.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-medium">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href === "#waitlist" ? (
                        <button
                          type="button"
                          onClick={() => open("footer")}
                          className="cursor-pointer rounded-sm text-left text-[15px] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="rounded-sm text-[15px] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © 2026 Stepfield. Follow the release.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            stepfield.dev · early access
          </p>
        </div>
      </div>
    </footer>
  );
}
