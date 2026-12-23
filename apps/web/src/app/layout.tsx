import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { ThemeToggle } from "@/components/theme-toggle";
import { WaitlistProvider } from "@/components/waitlist-provider";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Stepfield is the unified operating layer for modern software production. Connect your existing stack with zero migration, correlate deploys, errors, and spend, and govern AI agent actions over MCP.";

export const metadata: Metadata = {
  metadataBase: new URL("https://stepfield.dev"),
  title: "Stepfield — Follow every release across your stack",
  description,
  openGraph: {
    title: "Stepfield — Follow every release across your stack",
    description,
    url: "https://stepfield.dev",
    siteName: "Stepfield",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a09" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("stepfield-theme");if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${schibsted.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <WaitlistProvider>
          <a
            href="#main-content"
            className="fixed top-4 -left-[9999px] z-[100] rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background focus:left-4 focus:outline-2 focus:outline-offset-2 focus:outline-accent"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <ThemeToggle />
        </WaitlistProvider>
      </body>
    </html>
  );
}
