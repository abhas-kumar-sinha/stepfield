import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AuthCard } from "~/components/auth-card";
import { primaryButtonClass } from "~/components/ui";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/verify-email")({
  component: VerifyEmailPage,
});

function VerifyEmailPage() {
  const [state, setState] = useState<"checking" | "ok" | "error">("checking");
  const [message, setMessage] = useState("Verifying your email address…");

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) {
      setState("error");
      setMessage("Missing verification token.");
      return;
    }
    void authClient.verifyEmail({ query: { token } }).then((res) => {
      if (res.error) {
        setState("error");
        setMessage(res.error.message ?? "Verification link is invalid or expired.");
      } else {
        setState("ok");
        setMessage("Your email address is verified.");
      }
    });
  }, []);

  return (
    <AuthCard title="Email verification" description={message}>
      {state !== "checking" ? (
        <Link to="/workspace-setup" className={`${primaryButtonClass} w-full`}>
          Continue to workspace setup
        </Link>
      ) : null}
    </AuthCard>
  );
}
