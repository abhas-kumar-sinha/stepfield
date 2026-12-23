import { createFileRoute } from "@tanstack/react-router";
import { KeyRound, Shield } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  PageHeader,
  inputClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "~/components/ui";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { data: session } = authClient.useSession();
  const [orgName, setOrgName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [keyName, setKeyName] = useState("");
  const [createdKey, setCreatedKey] = useState("");
  const [notice, setNotice] = useState("");

  async function createOrg(e: FormEvent) {
    e.preventDefault();
    setNotice("");
    const slug = orgName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const res = await authClient.organization.create({
      name: orgName.trim(),
      slug: slug || `org-${Date.now()}`,
    });
    if (res.error) {
      setNotice(res.error.message ?? "Could not create organization.");
      return;
    }
    setOrgName("");
    setNotice(`Created workspace "${res.data?.name}".`);
  }

  async function sendInvite(e: FormEvent) {
    e.preventDefault();
    setNotice("");
    const res = await authClient.organization.inviteMember({
      email: inviteEmail.trim(),
      role: "member",
    });
    if (res.error) {
      setNotice(res.error.message ?? "Could not send invitation.");
      return;
    }
    setInviteEmail("");
    setNotice("Invitation queued.");
  }

  async function registerPasskey() {
    setNotice("");
    const res = await authClient.passkey.addPasskey({
      name: `Stepfield (${navigator.platform || "device"})`,
    });
    if (res?.error) {
      setNotice(res.error.message ?? "Could not register passkey.");
      return;
    }
    setNotice("Passkey registered.");
  }

  async function createApiKey(e: FormEvent) {
    e.preventDefault();
    setNotice("");
    setCreatedKey("");
    const orgId = session?.session?.activeOrganizationId;
    const res = await authClient.apiKey.create({
      name: keyName.trim() || "CI Key",
      ...(orgId ? { organizationId: orgId } : {}),
    });
    if (res.error) {
      setNotice(res.error.message ?? "Could not create API key.");
      return;
    }
    setKeyName("");
    if (res.data?.key) setCreatedKey(res.data.key);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings & Security"
        description="Manage workspaces, team invitations, passkeys, and organization-scoped API keys (sf_org_*)."
      />

      {notice ? (
        <div className="rounded-xl border border-border bg-card px-4 py-2.5 text-xs text-foreground">
          {notice}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={createOrg} className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-medium text-foreground">Create workspace</h2>
          <input
            required
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            placeholder="Acme Production"
            className={inputClass}
          />
          <button type="submit" className={primaryButtonClass}>
            Create organization
          </button>
        </form>

        <form onSubmit={sendInvite} className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-medium text-foreground">Invite teammate</h2>
          <input
            type="email"
            required
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="teammate@company.dev"
            className={inputClass}
          />
          <button type="submit" className={secondaryButtonClass}>
            Send invite
          </button>
        </form>

        <section className="space-y-3 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <Shield className="size-4 text-accent" />
            <h2 className="text-sm font-medium text-foreground">Account security</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Enroll a hardware key or platform passkey for passwordless console access.
          </p>
          <button type="button" onClick={() => void registerPasskey()} className={secondaryButtonClass}>
            <KeyRound className="size-4" />
            Add passkey
          </button>
        </section>

        <form onSubmit={createApiKey} className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h2 className="text-sm font-medium text-foreground">Organization API key</h2>
          <input
            required
            value={keyName}
            onChange={(e) => setKeyName(e.target.value)}
            placeholder="GitHub Actions deploy check"
            className={inputClass}
          />
          <button type="submit" className={secondaryButtonClass}>
            Generate sf_org_ key
          </button>
          {createdKey ? (
            <div className="rounded-lg border border-status-ok/30 bg-status-ok/10 p-3">
              <p className="text-xs text-status-ok">Copy now — shown once:</p>
              <code className="mt-1 block break-all font-mono text-xs text-foreground">
                {createdKey}
              </code>
            </div>
          ) : null}
        </form>
      </div>
    </div>
  );
}
