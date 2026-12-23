import { StepfieldMark } from "@stepfield/ui/logo";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  Bot,
  Coins,
  FileText,
  GitBranch,
  History,
  LayoutGrid,
  LogOut,
  Menu,
  Plug,
  Search,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { authClient } from "~/lib/auth-client";
import { CONSOLE_CONFIG } from "~/lib/config";
import { CommandPalette } from "./command-palette";

const PRIMARY_NAV = [
  { to: "/", label: "Overview", icon: LayoutGrid },
  { to: "/board", label: "Infra Board", icon: GitBranch },
  { to: "/deployments", label: "Deployments", icon: Activity },
  { to: "/incidents", label: "Incidents", icon: AlertTriangle },
  { to: "/logs", label: "Logs", icon: FileText },
  { to: "/spend", label: "Spend", icon: Coins },
] as const;

const CONTROL_NAV = [
  { to: "/connections", label: "Connections", icon: Plug },
  { to: "/approvals", label: "Approvals", icon: ShieldCheck },
  { to: "/mcp", label: "Remote MCP", icon: Bot },
  { to: "/audit", label: "Audit Trail", icon: History },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const queryClient = useQueryClient();
  const { data: session } = authClient.useSession();
  const { data: orgs } = authClient.useListOrganizations();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [liveStatus, setLiveStatus] = useState<"connecting" | "live" | "offline">(
    "connecting",
  );

  const activeOrgId = session?.session?.activeOrganizationId ?? "";

  useEffect(() => {
    if (!session?.user) return;
    const source = new EventSource(`${CONSOLE_CONFIG.apiUrl}/api/v1/stream/events`, {
      withCredentials: true,
    });

    source.addEventListener("connected", () => setLiveStatus("live"));
    source.addEventListener("heartbeat", () => setLiveStatus("live"));
    const refresh = () => {
      void queryClient.invalidateQueries();
    };
    source.addEventListener("deployment.updated", refresh);
    source.addEventListener("incident.updated", refresh);
    source.addEventListener("approval.created", refresh);
    source.addEventListener("approval.decided", refresh);
    source.addEventListener("connection.synced", refresh);
    source.onerror = () => setLiveStatus("offline");

    return () => source.close();
  }, [session?.user, activeOrgId, queryClient]);

  async function switchOrg(nextOrgId: string) {
    if (!nextOrgId || nextOrgId === activeOrgId) return;
    await authClient.organization.setActive({ organizationId: nextOrgId });
    await queryClient.invalidateQueries();
  }

  async function handleSignOut() {
    await authClient.signOut();
    window.location.href = "/sign-in";
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-muted">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
          <StepfieldMark size={18} className="text-foreground" />
          <span>Stepfield</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
          className="rounded-md p-1 text-muted-foreground hover:text-foreground lg:hidden"
        >
          <X className="size-4" />
        </button>
      </div>

      {/* Org switcher */}
      <div className="border-b border-border p-3">
        <label htmlFor="sf-org-switch" className="sr-only">
          Active workspace
        </label>
        <select
          id="sf-org-switch"
          value={activeOrgId}
          onChange={(e) => void switchOrg(e.target.value)}
          className="h-9 w-full rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:border-accent focus:outline-none"
        >
          {(orgs ?? []).length === 0 ? (
            <option value="">Personal workspace</option>
          ) : (
            (orgs ?? []).map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))
          )}
        </select>
      </div>

      <nav aria-label="Console navigation" className="flex-1 overflow-y-auto px-2.5 py-3">
        <div className="flex flex-col gap-0.5">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`flex h-8.5 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors ${
                  active
                    ? "bg-card font-medium text-foreground"
                    : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                }`}
              >
                <Icon
                  className={`size-4 ${active ? "text-accent" : "text-muted-foreground"}`}
                  strokeWidth={1.65}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <p className="mt-5 mb-1.5 px-2.5 text-xs font-medium text-muted-foreground/80">
          Control Plane
        </p>
        <div className="flex flex-col gap-0.5">
          {CONTROL_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`flex h-8.5 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors ${
                  active
                    ? "bg-card font-medium text-foreground"
                    : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                }`}
              >
                <Icon
                  className={`size-4 ${active ? "text-accent" : "text-muted-foreground"}`}
                  strokeWidth={1.65}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-border p-3">
        <div className="mb-2 flex items-center justify-between px-1 text-xs text-muted-foreground">
          <span className="truncate font-medium text-foreground/90">
            {session?.user?.name ?? session?.user?.email ?? "Signed out"}
          </span>
          <span
            className={`size-1.5 shrink-0 rounded-full ${
              liveStatus === "live"
                ? "bg-status-ok"
                : liveStatus === "offline"
                  ? "bg-status-alert"
                  : "bg-status-warn"
            }`}
            title={`Event stream: ${liveStatus}`}
          />
        </div>
        {session?.user ? (
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-lg px-2 text-xs text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
          >
            <LogOut className="size-3.5" />
            Sign out
          </button>
        ) : (
          <Link
            to="/sign-in"
            className="flex h-8 w-full items-center justify-center rounded-lg bg-accent px-2 text-xs font-medium text-accent-foreground hover:bg-accent-hover"
          >
            Sign in
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      {/* Desktop rail */}
      <aside className="hidden w-60 shrink-0 border-r border-border lg:block">
        <div className="sticky top-0 h-dvh">{sidebarContent}</div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 flex bg-black/70 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="h-dvh w-64 border-r border-border"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="flex size-8 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden"
            >
              <Menu className="size-4" />
            </button>
            <span className="font-mono text-xs text-muted-foreground">
              console.stepfield.dev
            </span>
          </div>

          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-border bg-muted px-3 text-xs text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
          >
            <Search className="size-3.5" />
            <span className="hidden sm:inline">Jump to…</span>
            <kbd className="rounded border border-border bg-background px-1.5 font-mono text-xs">
              ⌘K
            </kbd>
          </button>
        </header>

        <main className="mx-auto w-full max-w-350 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </div>
  );
}
