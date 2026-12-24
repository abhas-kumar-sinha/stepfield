import { PLAN_ENTITLEMENTS, PLAN_TIERS, type PlanTier } from "@stepfield/contracts/billing";
import {
  Badge,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  Input,
  InputGroup,
  Label,
  Switch,
} from "@stepfield/ui";
import { StepfieldMark } from "@stepfield/ui/logo";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState, type ComponentType, type FormEvent } from "react";
import Buildings from "reicon-react/icons/Buildings";
import Check from "reicon-react/icons/Check";
import CreditCard from "reicon-react/icons/CreditCard";
import Crown from "reicon-react/icons/Crown";
import Folder from "reicon-react/icons/Folder";
import Key from "reicon-react/icons/Key";
import Search from "reicon-react/icons/Search";
import ShieldCheck from "reicon-react/icons/ShieldCheck";
import Sun from "reicon-react/icons/Sun";
import User from "reicon-react/icons/User";
import Users from "reicon-react/icons/Users";
import X from "reicon-react/icons/X";
import { api } from "~/lib/api";
import { authClient } from "~/lib/auth-client";
import {
  type ThemeMode,
  useReduceMotionPreference,
  useThemePreference,
} from "~/lib/preferences";
import { QuotaMeter } from "./quota-meter";

export type SettingsTab =
  | "profile"
  | "appearance"
  | "security"
  | "organization"
  | "members"
  | "keys"
  | "billing";

type IconComponent = ComponentType<{
  size?: number | string;
  weight?: "Outline" | "Filled";
  className?: string;
  "aria-hidden"?: boolean;
}>;

interface NavEntry {
  id: SettingsTab;
  label: string;
  icon: IconComponent;
  group: "Account" | "Workspace";
}

const SETTINGS_NAV: readonly NavEntry[] = [
  { id: "profile", label: "Profile", icon: User, group: "Account" },
  { id: "appearance", label: "Appearance", icon: Sun, group: "Account" },
  { id: "security", label: "Security", icon: ShieldCheck, group: "Account" },
  { id: "organization", label: "Organization", icon: Buildings, group: "Workspace" },
  { id: "members", label: "Members", icon: Users, group: "Workspace" },
  { id: "keys", label: "API keys", icon: Key, group: "Workspace" },
  { id: "billing", label: "Billing and usage", icon: CreditCard, group: "Workspace" },
];

const TAB_META: Record<SettingsTab, { title: string; description: string }> = {
  profile: {
    title: "Profile",
    description: "Your account identity across connected Stepfield workspaces.",
  },
  appearance: {
    title: "Appearance",
    description: "Choose how Stepfield Console looks on this device.",
  },
  security: {
    title: "Security",
    description: "Manage hardware keys and passwordless passkeys for your account.",
  },
  organization: {
    title: "Organization",
    description: "Active workspace details and organization creation.",
  },
  members: {
    title: "Members",
    description: "Invite teammates to inspect deployments and approve proposals.",
  },
  keys: {
    title: "API keys",
    description: "Organization-scoped tokens (sf_org_*) for CI and automation.",
  },
  billing: {
    title: "Billing and usage",
    description: "Live server-enforced quotas across your plan tier.",
  },
};

function getInitials(nameOrEmail: string): string {
  const parts = nameOrEmail.trim().split(/[\s@._-]+/).filter(Boolean);
  if (parts.length === 0) return "S";
  if (parts.length === 1) return parts[0]!.slice(0, 1).toUpperCase();
  return (parts[0]!.slice(0, 1) + parts[1]!.slice(0, 1)).toUpperCase();
}

function formatDate(raw: Date | string | undefined): string {
  if (!raw) return "—";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCap(val: number | null, suffix = ""): string {
  return val === null ? "Unlimited" : `${val}${suffix}`;
}

/** Miniature rendered Stepfield console preview matching the Appearance picker style. */
function ThemePreviewArt({ variant }: { variant: ThemeMode }) {
  const renderHalf = (tone: "dark" | "light") => {
    const isDark = tone === "dark";
    const outerBg = isDark ? "#0d0d0c" : "#efefec";
    const panelBg = isDark ? "#151514" : "#ffffff";
    const bar = isDark ? "rgba(255,255,255,0.14)" : "rgba(20,20,19,0.12)";
    const barSoft = isDark ? "rgba(255,255,255,0.07)" : "rgba(20,20,19,0.07)";
    const border = isDark ? "rgba(255,255,255,0.08)" : "rgba(20,20,19,0.08)";
    const ink = isDark ? "#f6f5f2" : "#141413";
    const curve = isDark ? "rgba(255,255,255,0.14)" : "rgba(20,20,19,0.1)";

    return (
      <div
        className="flex h-full w-full p-2 pr-0 pb-0"
        style={{ backgroundColor: outerBg }}
      >
        {/* Mini sidebar */}
        <div className="flex w-[32%] shrink-0 flex-col gap-1.5 pr-2">
          <div className="mb-1 flex items-center gap-1" style={{ color: ink }}>
            <StepfieldMark size={9} />
            <span className="text-[10px] font-semibold tracking-tight">Stepfield</span>
          </div>
          {[68, 52, 62, 74, 58, 48].map((w, i) => (
            <div key={i} className="flex items-center gap-1">
              <span
                className="size-1.5 shrink-0 rounded-sm"
                style={{ backgroundColor: i === 0 ? "#ff7d42" : barSoft }}
              />
              <span
                className="h-1.5 rounded-full"
                style={{ width: `${w}%`, backgroundColor: i === 0 ? bar : barSoft }}
              />
            </div>
          ))}
        </div>

        {/* Mini inset rounded canvas */}
        <div
          className="flex flex-1 flex-col overflow-hidden rounded-tl-lg border-t border-l"
          style={{ backgroundColor: panelBg, borderColor: border }}
        >
          <div
            className="flex h-4 items-center gap-1.5 border-b px-2"
            style={{ borderColor: border }}
          >
            <span className="h-1.5 w-8 rounded-full" style={{ backgroundColor: bar }} />
            <span className="h-1.5 w-5 rounded-full" style={{ backgroundColor: barSoft }} />
          </div>
          <div className="relative flex flex-1 flex-col gap-1.5 p-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-7 rounded-sm" style={{ backgroundColor: bar }} />
              <span className="h-2 w-5 rounded-sm" style={{ backgroundColor: barSoft }} />
            </div>
            <div
              className="mt-1 flex-1 rounded-md border p-1.5"
              style={{ borderColor: border }}
            >
              <svg viewBox="0 0 120 44" className="h-full w-full" preserveAspectRatio="none">
                <path
                  d="M0 36 C 28 38, 44 10, 74 22 C 94 30, 108 12, 120 8"
                  fill="none"
                  stroke={curve}
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (variant === "system") {
    return (
      <div className="relative h-28 w-full overflow-hidden rounded-xl">
        <div className="absolute inset-0">{renderHalf("light")}</div>
        <div className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
          {renderHalf("dark")}
        </div>
      </div>
    );
  }

  return (
    <div className="h-28 w-full overflow-hidden rounded-xl">
      {renderHalf(variant)}
    </div>
  );
}

export function SettingsModal({
  open,
  onOpenChange,
  initialTab = "profile",
  compactSidebar,
  onCompactSidebarChange,
  orgId,
  orgName,
  orgSlug,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  initialTab?: SettingsTab;
  compactSidebar: boolean;
  onCompactSidebarChange: (next: boolean) => void;
  orgId: string | undefined;
  orgName: string;
  orgSlug: string;
}) {
  const queryClient = useQueryClient();
  const { data: session } = authClient.useSession();
  const [tab, setTab] = useState<SettingsTab>(initialTab);
  const [search, setSearch] = useState("");
  const [themeMode, setThemeMode] = useThemePreference();
  const [reduceMotion, setReduceMotion] = useReduceMotionPreference();

  const [newOrgName, setNewOrgName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [keyName, setKeyName] = useState("");
  const [createdKey, setCreatedKey] = useState("");
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setNotice(null);
      setSearch("");
    }
  }, [open, initialTab]);

  const billing = useQuery({
    queryKey: ["billing", orgId],
    queryFn: () => api.getBilling(orgId),
    enabled: open && Boolean(orgId),
  });

  const filteredNav = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SETTINGS_NAV;
    return SETTINGS_NAV.filter((item) => item.label.toLowerCase().includes(q));
  }, [search]);

  const accountItems = filteredNav.filter((i) => i.group === "Account");
  const workspaceItems = filteredNav.filter((i) => i.group === "Workspace");

  const user = session?.user;
  const userName = user?.name || user?.email || "User";
  const userEmail = user?.email ?? "—";
  const userInitials = getInitials(userName);
  const userRole = user?.role === "platform_admin" ? "Platform Admin" : "Owner";
  const planName = billing.data?.planName ?? "Starter";
  const projectsUsed = billing.data?.usage.projects.used ?? 0;
  const projectsLimit = billing.data?.usage.projects.limit ?? 2;
  const projectsLeft =
    projectsLimit === null ? "Unlimited" : `${Math.max(0, projectsLimit - projectsUsed)} left`;

  const meta = TAB_META[tab];

  async function createOrg(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    const slug = newOrgName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const res = await authClient.organization.create({
      name: newOrgName.trim(),
      slug: slug || `org-${Date.now()}`,
    });
    if (res.error) {
      setNotice({
        kind: "error",
        text: res.error.message ?? "Could not create organization.",
      });
      return;
    }
    setNewOrgName("");
    void queryClient.invalidateQueries({ queryKey: ["billing"] });
    setNotice({ kind: "ok", text: `Created workspace "${res.data?.name}".` });
  }

  async function sendInvite(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    const res = await authClient.organization.inviteMember({
      email: inviteEmail.trim(),
      role: "member",
    });
    if (res.error) {
      setNotice({
        kind: "error",
        text: res.error.message ?? "Could not send invitation.",
      });
      return;
    }
    setInviteEmail("");
    setNotice({ kind: "ok", text: "Invitation queued." });
  }

  async function registerPasskey() {
    setNotice(null);
    const res = await authClient.passkey.addPasskey({
      name: `Stepfield (${navigator.platform || "device"})`,
    });
    if (res?.error) {
      setNotice({
        kind: "error",
        text: res.error.message ?? "Could not register passkey.",
      });
      return;
    }
    setNotice({ kind: "ok", text: "Passkey registered." });
  }

  async function createApiKey(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    setCreatedKey("");
    const res = await authClient.apiKey.create({
      name: keyName.trim() || "CI Key",
      ...(orgId ? { organizationId: orgId } : {}),
    });
    if (res.error) {
      setNotice({
        kind: "error",
        text: res.error.message ?? "Could not create API key.",
      });
      return;
    }
    setKeyName("");
    if (res.data?.key) setCreatedKey(res.data.key);
  }

  function renderNavGroup(title: string, items: readonly NavEntry[]) {
    if (items.length === 0) return null;
    return (
      <div className="mt-4 first:mt-0">
        <p className="mb-1.5 px-2.5 text-xs font-medium text-muted-foreground">
          {title}
        </p>
        <div className="flex flex-col gap-0.5">
          {items.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setNotice(null);
                  setTab(item.id);
                }}
                className={`flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 text-left text-[13px] transition-colors ${
                  active
                    ? "bg-sf-elevated font-medium text-foreground"
                    : "text-muted-foreground hover:bg-sf-hover hover:text-foreground"
                }`}
              >
                <Icon
                  size={16}
                  weight={active ? "Filled" : "Outline"}
                  className={active ? "shrink-0 text-foreground" : "shrink-0 text-muted-foreground"}
                  aria-hidden
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showClose={false}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="flex h-[min(640px,calc(100dvh-2.5rem))] w-[calc(100%-1.5rem)] max-w-230 flex-col overflow-hidden rounded-2xl border-sf-line-strong bg-sf-panel p-0 sm:flex-row"
      >
        <DialogTitle className="sr-only">Workspace settings</DialogTitle>

        {/* Left rail inside Settings modal */}
        <aside className="flex w-full shrink-0 flex-col border-b border-sf-line bg-muted/60 p-3.5 sm:w-60 sm:border-r sm:border-b-0">
          {/* Account header */}
          <div className="flex items-center gap-2.5 px-1 pb-3">
            <span className="flex size-8.5 shrink-0 items-center justify-center rounded-full bg-sf-elevated text-xs font-semibold text-foreground ring-1 ring-sf-line">
              {userInitials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-foreground">{userName}</p>
              <p className="truncate text-xs text-muted-foreground">
                {orgName} · {planName}
              </p>
            </div>
          </div>

          {/* Search box */}
          <InputGroup
            size="sm"
            leading={<Search size={14} className="text-muted-foreground" aria-hidden />}
            className="mb-4"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              aria-label="Search settings"
              className="h-full min-w-0 flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </InputGroup>

          {/* Navigation groups */}
          <nav
            aria-label="Settings sections"
            className="flex min-h-0 flex-1 flex-row gap-1 overflow-x-auto pb-1 sm:flex-col sm:gap-0 sm:overflow-y-auto sm:pb-2"
          >
            <div className="hidden sm:block">
              {renderNavGroup("Account", accountItems)}
              {renderNavGroup("Workspace", workspaceItems)}
            </div>

            {/* Compact horizontal strip on mobile */}
            <div className="flex gap-1 sm:hidden">
              {filteredNav.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setNotice(null);
                      setTab(item.id);
                    }}
                    className={`h-8 shrink-0 cursor-pointer rounded-lg px-2.5 text-xs font-medium whitespace-nowrap ${
                      active
                        ? "bg-sf-elevated text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Bottom quota + Upgrade plan card (matches reference layout) */}
          <div className="mt-3 hidden rounded-xl border border-sf-line bg-sf-panel p-3 sm:block">
            <div className="mb-2.5 flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <Folder size={13} className="text-muted-foreground" aria-hidden />
                Projects
              </span>
              <span className="font-mono tabular-nums text-muted-foreground">
                {projectsLeft}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setTab("billing")}
              className="flex h-8.5 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-sf-line bg-sf-elevated text-xs font-medium text-foreground transition-colors hover:bg-sf-hover"
            >
              <Crown size={13} weight="Filled" className="text-[#d98a1c]" aria-hidden />
              <span>{planName === "Team" ? "Manage plan" : "Upgrade plan"}</span>
            </button>
          </div>
        </aside>

        {/* Right scrollable detail pane */}
        <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-sf-panel">
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-sf-line px-6 pt-5 pb-4">
            <div className="min-w-0">
              <h2 className="text-lg font-medium tracking-[-0.02em] text-foreground">
                {meta.title}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">{meta.description}</p>
            </div>
            <DialogClose
              aria-label="Close settings"
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-sf-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X size={16} aria-hidden />
            </DialogClose>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
            {notice ? (
              <div
                role={notice.kind === "error" ? "alert" : "status"}
                className={`mb-4 rounded-xl border px-3.5 py-2.5 text-xs ${
                  notice.kind === "error"
                    ? "border-status-alert/35 bg-accent-soft text-accent-ink"
                    : "border-status-ok/30 bg-status-ok/10 text-status-ok"
                }`}
              >
                {notice.text}
              </div>
            ) : null}

            {/* PROFILE */}
            {tab === "profile" ? (
              <div className="overflow-hidden rounded-2xl border border-sf-line bg-sf-control">
                {/* Architectural watermark banner */}
                <div className="relative flex h-24 items-center justify-end overflow-hidden bg-sf-inset px-6">
                  <div className="flex items-center gap-3 opacity-10 select-none">
                    <StepfieldMark size={48} />
                    <span className="text-4xl font-semibold tracking-[-0.04em]">
                      Stepfield
                    </span>
                  </div>
                </div>

                {/* Avatar & identity row */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sf-line bg-sf-panel px-5 py-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sf-elevated text-sm font-semibold text-foreground ring-1 ring-sf-line">
                      {userInitials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-medium text-foreground">
                        {userName}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">{userEmail}</p>
                    </div>
                  </div>
                  <Badge variant="neutral" size="md">
                    {userRole}
                  </Badge>
                </div>

                {/* Key-value details table */}
                <dl className="divide-y divide-sf-line bg-sf-panel text-[13px]">
                  {[
                    { label: "Name", value: userName },
                    { label: "Email address", value: userEmail, mono: true },
                    { label: "Role", value: userRole },
                    { label: "Workspace", value: `${orgName} (/${orgSlug})` },
                    { label: "Joined on", value: formatDate(user?.createdAt) },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center"
                    >
                      <dt className="text-xs text-muted-foreground">{row.label}</dt>
                      <dd
                        className={`truncate text-foreground ${
                          row.mono ? "font-mono text-xs" : ""
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {/* APPEARANCE */}
            {tab === "appearance" ? (
              <div className="space-y-5">
                <div className="grid gap-3.5 sm:grid-cols-3">
                  {(
                    [
                      { id: "dark" as const, label: "Dark" },
                      { id: "light" as const, label: "Light" },
                      { id: "system" as const, label: "System" },
                    ] as const
                  ).map((opt) => {
                    const selected = themeMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setThemeMode(opt.id)}
                        className="group cursor-pointer text-left focus-visible:outline-none"
                      >
                        <div
                          className={`rounded-xl border p-0.5 transition-colors ${
                            selected
                              ? "border-foreground ring-1 ring-foreground/20"
                              : "border-sf-line hover:border-sf-line-strong"
                          }`}
                        >
                          <ThemePreviewArt variant={opt.id} />
                        </div>

                        <div className="mt-2.5 flex items-center gap-2">
                          <span
                            className={`flex size-4 items-center justify-center rounded-full border transition-colors ${
                              selected
                                ? "border-foreground"
                                : "border-sf-line-strong group-hover:border-muted-foreground"
                            }`}
                          >
                            {selected ? (
                              <span className="size-2 rounded-full bg-foreground" />
                            ) : null}
                          </span>
                          <span
                            className={`text-[13px] font-medium ${
                              selected ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {opt.label}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="divide-y divide-sf-line overflow-hidden rounded-2xl border border-sf-line bg-sf-panel">
                  <div className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="text-[13px] font-medium text-foreground">
                        Reduce motion
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Turn off non-essential animations
                      </p>
                    </div>
                    <Switch
                      aria-label="Reduce motion"
                      checked={reduceMotion}
                      onCheckedChange={setReduceMotion}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="text-[13px] font-medium text-foreground">
                        Compact sidebar
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Show icons only
                      </p>
                    </div>
                    <Switch
                      aria-label="Compact sidebar"
                      checked={compactSidebar}
                      onCheckedChange={onCompactSidebarChange}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {/* SECURITY */}
            {tab === "security" ? (
              <div className="max-w-lg rounded-2xl border border-sf-line bg-sf-panel p-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-accent" aria-hidden />
                  <h3 className="text-sm font-medium text-foreground">Passkeys</h3>
                </div>
                <p className="mt-1.5 text-xs/relaxed text-muted-foreground">
                  Enroll a hardware security key or platform passkey for passwordless
                  console sign-in.
                </p>
                <Button
                  variant="secondary"
                  size="md"
                  className="mt-4"
                  onClick={() => void registerPasskey()}
                >
                  <Key size={15} aria-hidden />
                  Add passkey
                </Button>
              </div>
            ) : null}

            {/* ORGANIZATION */}
            {tab === "organization" ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-sf-line bg-sf-panel p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-medium text-foreground">{orgName}</h3>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">
                        console.stepfield.dev/{orgSlug}
                      </p>
                    </div>
                    <Badge variant="neutral" size="sm">
                      {planName} plan
                    </Badge>
                  </div>
                  <p className="mt-3 text-xs/relaxed text-muted-foreground">
                    This organization scopes your vaulted provider credentials, projects,
                    member roles, and immutable audit trail.
                  </p>
                </div>

                <form
                  onSubmit={createOrg}
                  className="rounded-2xl border border-sf-line bg-sf-panel p-5"
                >
                  <h3 className="text-sm font-medium text-foreground">
                    Create another organization
                  </h3>
                  <div className="mt-3">
                    <Label htmlFor="modal-new-org" className="mb-1.5">
                      Organization name
                    </Label>
                    <Input
                      id="modal-new-org"
                      required
                      value={newOrgName}
                      onChange={(e) => setNewOrgName(e.target.value)}
                      placeholder="Acme Staging"
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Enforces your plan limit (1 on Starter, 3 on Pro, unlimited on Team).
                  </p>
                  <Button type="submit" size="md" className="mt-4">
                    Create organization
                  </Button>
                </form>
              </div>
            ) : null}

            {/* MEMBERS */}
            {tab === "members" ? (
              <form
                onSubmit={sendInvite}
                className="max-w-lg rounded-2xl border border-sf-line bg-sf-panel p-5"
              >
                <h3 className="text-sm font-medium text-foreground">Invite teammate</h3>
                <div className="mt-3">
                  <Label htmlFor="modal-invite-email" className="mb-1.5">
                    Email address
                  </Label>
                  <Input
                    id="modal-invite-email"
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="teammate@company.dev"
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Teammates join at the organization level (2 on Starter, 10 on Pro,
                  unlimited on Team).
                </p>
                <Button type="submit" size="md" className="mt-4">
                  Send invite
                </Button>
              </form>
            ) : null}

            {/* API KEYS */}
            {tab === "keys" ? (
              <form
                onSubmit={createApiKey}
                className="max-w-lg rounded-2xl border border-sf-line bg-sf-panel p-5"
              >
                <h3 className="text-sm font-medium text-foreground">
                  Generate organization API key
                </h3>
                <div className="mt-3">
                  <Label htmlFor="modal-api-key" className="mb-1.5">
                    Key label
                  </Label>
                  <Input
                    id="modal-api-key"
                    required
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                    placeholder="GitHub Actions deploy check"
                  />
                </div>
                <Button type="submit" size="md" className="mt-4">
                  Generate sf_org_ key
                </Button>
                {createdKey ? (
                  <div className="mt-3 rounded-lg border border-status-ok/30 bg-status-ok/10 p-3">
                    <p className="text-xs text-status-ok">Copy now — shown once:</p>
                    <code className="mt-1 block break-all font-mono text-xs text-foreground">
                      {createdKey}
                    </code>
                  </div>
                ) : null}
              </form>
            ) : null}

            {/* BILLING */}
            {tab === "billing" ? (
              <div className="space-y-5">
                {billing.data ? (
                  <div className="grid gap-4 rounded-2xl border border-sf-line bg-sf-panel p-4 sm:grid-cols-2">
                    <QuotaMeter
                      compact
                      label="Organizations owned"
                      used={billing.data.usage.orgsOwned.used}
                      limit={billing.data.usage.orgsOwned.limit}
                    />
                    <QuotaMeter
                      compact
                      label="Active projects"
                      used={billing.data.usage.projects.used}
                      limit={billing.data.usage.projects.limit}
                    />
                    <QuotaMeter
                      compact
                      label="Connected providers"
                      used={billing.data.usage.connections.used}
                      limit={billing.data.usage.connections.limit}
                    />
                    <QuotaMeter
                      compact
                      label="Workspace members"
                      used={billing.data.usage.members.used}
                      limit={billing.data.usage.members.limit}
                    />
                  </div>
                ) : null}

                <div className="grid gap-3 md:grid-cols-3">
                  {PLAN_TIERS.map((tierId: PlanTier) => {
                    const tier = PLAN_ENTITLEMENTS[tierId];
                    const isCurrent = (billing.data?.plan ?? "starter") === tier.id;
                    return (
                      <div
                        key={tier.id}
                        className={`flex flex-col justify-between rounded-2xl border bg-sf-panel p-4 ${
                          isCurrent ? "border-accent/45" : "border-sf-line"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-medium text-foreground">
                              {tier.name}
                            </h3>
                            {isCurrent ? (
                              <Badge variant="accent" size="sm">
                                Current
                              </Badge>
                            ) : null}
                          </div>
                          <p className="mt-2 flex items-baseline gap-1">
                            <span className="text-2xl font-medium tracking-[-0.03em] tabular-nums text-foreground">
                              ${tier.monthlyPriceUsd}
                            </span>
                            <span className="text-xs text-muted-foreground">/ mo</span>
                          </p>
                          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                            {[
                              `${formatCap(tier.maxOrgsPerOwner)} org${tier.maxOrgsPerOwner === 1 ? "" : "s"}`,
                              `${formatCap(tier.maxProjectsPerOrg)} projects`,
                              `${formatCap(tier.maxConnectionsPerOrg)} providers`,
                              `${formatCap(tier.maxMembersPerOrg)} members`,
                            ].map((line) => (
                              <li key={line} className="flex items-center gap-1.5">
                                <Check size={12} className="shrink-0 text-accent" aria-hidden />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Button
                          variant={isCurrent ? "secondary" : "primary"}
                          size="xs"
                          disabled
                          className="mt-4 w-full"
                        >
                          {isCurrent ? "Active" : "Upgrade (soon)"}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </DialogContent>
    </Dialog>
  );
}
