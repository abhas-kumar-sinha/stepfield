import { GitBranch } from "@stepfield/icons/GitBranch";
import { McpAgent } from "@stepfield/icons/McpAgent";
import type { Project } from "@stepfield/contracts";
import { useNavigate } from "@tanstack/react-router";
import { Command } from "cmdk";
import { useEffect, type ComponentType } from "react";
import Add from "reicon-react/icons/Add";
import Coins from "reicon-react/icons/Coins";
import CreditCard from "reicon-react/icons/CreditCard";
import DocumentText from "reicon-react/icons/DocumentText";
import Folder from "reicon-react/icons/Folder";
import History from "reicon-react/icons/History";
import Home from "reicon-react/icons/Home";
import Plug from "reicon-react/icons/Plug";
import Pulse from "reicon-react/icons/Pulse";
import Settings from "reicon-react/icons/Settings";
import ShieldCheck from "reicon-react/icons/ShieldCheck";
import Warning from "reicon-react/icons/Warning";
import { buildWorkspacePath } from "~/lib/workspace-routes";

type IconComponent = ComponentType<{
  size?: number | string;
  weight?: "Outline" | "Filled";
  className?: string;
  "aria-hidden"?: boolean;
}>;

const MONITOR_COMMANDS: ReadonlyArray<{ section: string; label: string; icon: IconComponent }> = [
  { section: "", label: "Overview", icon: Home },
  { section: "projects", label: "Projects", icon: Folder },
  { section: "board", label: "Live Infra Board", icon: GitBranch },
  { section: "deployments", label: "Deployments", icon: Pulse },
  { section: "incidents", label: "Incidents", icon: Warning },
  { section: "logs", label: "Live Logs", icon: DocumentText },
];

const ORG_COMMANDS: ReadonlyArray<{ section: string; label: string; icon: IconComponent }> = [
  { section: "connections", label: "Connections", icon: Plug },
  { section: "approvals", label: "Approval Queue", icon: ShieldCheck },
  { section: "mcp", label: "Remote MCP & Policies", icon: McpAgent },
  { section: "spend", label: "Spend & Scaling", icon: Coins },
  { section: "audit", label: "Audit Trail", icon: History },
  { section: "billing", label: "Billing & Plan", icon: CreditCard },
  { section: "settings", label: "Settings & Security", icon: Settings },
];

export function CommandPalette({
  open,
  onOpenChange,
  orgSlug,
  projects = [],
  onCreateProject,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  orgSlug: string;
  projects?: Project[];
  onCreateProject?: () => void;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[15vh] backdrop-blur-xs"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-sf-line-strong bg-sf-popover shadow-[0_28px_72px_-20px_rgba(0,0,0,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          <Command.Input
            autoFocus
            placeholder="Jump to a project, deployment view, or org setting…"
            className="h-11 w-full border-b border-sf-line bg-transparent px-4 text-[13px] text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <Command.List className="max-h-88 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-6 text-center text-xs text-muted-foreground">
              No matching commands or projects.
            </Command.Empty>

            {onCreateProject ? (
              <Command.Group
                heading="Actions"
                className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                <Command.Item
                  value="create new project"
                  onSelect={() => {
                    onOpenChange(false);
                    onCreateProject();
                  }}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-foreground aria-selected:bg-sf-hover"
                >
                  <Add size={16} className="text-accent" aria-hidden />
                  <span>Create new project</span>
                </Command.Item>
              </Command.Group>
            ) : null}

            {projects.length > 0 ? (
              <Command.Group
                heading="Projects"
                className="mt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {projects.map((p) => (
                  <Command.Item
                    key={p.id}
                    value={`${p.name} ${p.slug} ${p.environment}`}
                    onSelect={() => {
                      void navigate({
                        href: buildWorkspacePath(orgSlug, `projects/${p.slug}`),
                      });
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-foreground aria-selected:bg-sf-hover"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2.5">
                      <Folder size={16} className="shrink-0 text-muted-foreground" aria-hidden />
                      <span className="truncate">{p.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {p.environment}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            ) : null}

            <Command.Group
              heading="Monitor & Projects"
              className="mt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              {MONITOR_COMMANDS.map((item) => {
                const Icon = item.icon;
                const href = buildWorkspacePath(orgSlug, item.section);
                return (
                  <Command.Item
                    key={item.section || "overview"}
                    value={item.label}
                    onSelect={() => {
                      void navigate({ href });
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-foreground aria-selected:bg-sf-hover"
                  >
                    <Icon size={16} className="text-muted-foreground" aria-hidden />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>

            <Command.Group
              heading="Organization"
              className="mt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              {ORG_COMMANDS.map((item) => {
                const Icon = item.icon;
                const href = buildWorkspacePath(orgSlug, item.section);
                return (
                  <Command.Item
                    key={item.section}
                    value={item.label}
                    onSelect={() => {
                      void navigate({ href });
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-foreground aria-selected:bg-sf-hover"
                  >
                    <Icon size={16} className="text-muted-foreground" aria-hidden />
                    <span>{item.label}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
