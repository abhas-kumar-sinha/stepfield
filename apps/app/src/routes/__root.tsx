import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouterState,
} from "@tanstack/react-router";
import { AppShell } from "~/components/app-shell";
import appCss from "~/styles.css?url";

const AUTH_PREFIXES = [
  "/sign-in",
  "/sign-up",
  "/two-factor",
  "/reset-password",
  "/verify-email",
  "/invite",
  "/oauth",
];

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Stepfield Console" },
      { name: "theme-color", content: "#0a0a09" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isStandalone = AUTH_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased">
        <QueryClientProvider client={queryClient}>
          {isStandalone ? <Outlet /> : <AppShell><Outlet /></AppShell>}
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  );
}
