import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AuthCard } from "~/components/auth-card";
import { primaryButtonClass } from "~/components/ui";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/invite/$id")({
  component: AcceptInvitePage,
});

function AcceptInvitePage() {
  const { id } = Route.useParams();
  const [status, setStatus] = useState<"idle" | "working" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function accept() {
    setStatus("working");
    const res = await authClient.organization.acceptInvitation({ invitationId: id });
    if (res.error) {
      setStatus("error");
      setMessage(res.error.message ?? "Could not accept invitation. Sign in first.");
      return;
    }
    setStatus("done");
    setMessage("Invitation accepted. Opening workspace…");
    window.location.href = "/";
  }

  return (
    <AuthCard
      title="Accept workspace invitation"
      description="Join your team's Stepfield workspace to inspect releases and approve agent proposals."
      footer={
        <Link to="/sign-in" className="text-foreground hover:text-accent">
          Switch account
        </Link>
      }
    >
      <div className="space-y-3">
        {message ? (
          <p
            className={`rounded-lg border px-3 py-2 text-xs ${
              status === "error"
                ? "border-status-alert/35 bg-accent-soft text-accent-ink"
                : "border-status-ok/30 bg-status-ok/10 text-status-ok"
            }`}
          >
            {message}
          </p>
        ) : null}
        <button
          type="button"
          disabled={status === "working" || status === "done"}
          onClick={() => void accept()}
          className={`${primaryButtonClass} w-full`}
        >
          {status === "working" ? "Accepting…" : "Accept invitation"}
        </button>
      </div>
    </AuthCard>
  );
}
