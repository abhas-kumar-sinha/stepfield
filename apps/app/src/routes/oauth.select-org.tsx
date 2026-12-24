import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AuthCard } from "~/components/auth-card";
import { primaryButtonClass, secondaryButtonClass } from "~/components/ui";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/oauth/select-org")({
  component: SelectOrgPage,
});

function SelectOrgPage() {
  const { data: orgs } = authClient.useListOrganizations();
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function continueOAuth() {
    if (!selected) return;
    setError("");
    setPending(true);
    const activeRes = await authClient.organization.setActive({
      organizationId: selected,
    });
    if (activeRes.error) {
      setPending(false);
      setError(activeRes.error.message ?? "Could not select workspace.");
      return;
    }

    const cont = await authClient.$fetch<{ redirect?: boolean; url?: string }>(
      "/oauth2/continue",
      {
        method: "POST",
        body: { postLogin: true },
      },
    );
    setPending(false);
    if (cont.error) {
      setError(cont.error.message ?? "Could not resume OAuth authorization.");
      return;
    }
    if (cont.data?.url) {
      window.location.href = cont.data.url;
    } else {
      window.location.href = `/oauth/consent${window.location.search}`;
    }
  }

  return (
    <AuthCard
      title="Select workspace for MCP access"
      description="Choose the single organization this AI coding agent session will be scoped to."
    >
      <div className="space-y-2.5">
        {(orgs ?? []).length === 0 ? (
          <div className="rounded-xl border border-border bg-muted/40 p-4 text-center text-xs text-muted-foreground">
            <p>You don&apos;t belong to a workspace yet. Create one first to scope this MCP session.</p>
            <a href="/workspace-setup" className={`${primaryButtonClass} mt-3 w-full`}>
              Create workspace
            </a>
          </div>
        ) : (
          (orgs ?? []).map((org) => (
            <button
              key={org.id}
              type="button"
              onClick={() => setSelected(org.id)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                selected === org.id
                  ? "border-accent bg-accent-soft text-accent-ink"
                  : "border-border bg-muted/60 text-foreground hover:bg-surface"
              }`}
            >
              <span className="font-medium">{org.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{org.slug}</span>
            </button>
          ))
        )}

        {error ? (
          <p role="alert" className="rounded-lg border border-status-alert/35 bg-accent-soft px-3 py-2 text-xs text-accent-ink">
            {error}
          </p>
        ) : null}

        <div className="flex gap-2 pt-2">
          <button
            type="button"
            disabled={!selected || pending}
            onClick={() => void continueOAuth()}
            className={`${primaryButtonClass} flex-1`}
          >
            {pending ? "Continuing…" : "Continue"}
          </button>
          <a href="/" className={secondaryButtonClass}>
            Cancel
          </a>
        </div>
      </div>
    </AuthCard>
  );
}
