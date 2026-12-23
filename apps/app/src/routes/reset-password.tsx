import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AuthCard } from "~/components/auth-card";
import { inputClass, primaryButtonClass } from "~/components/ui";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/reset-password")({
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const token =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("token")
      : null;

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    if (token) {
      const res = await authClient.resetPassword({ newPassword, token });
      setPending(false);
      if (res.error) {
        setError(res.error.message ?? "Could not reset password.");
      } else {
        setMessage("Password updated. You can now sign in.");
      }
      return;
    }

    const res = await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setPending(false);
    if (res.error) {
      setError(res.error.message ?? "Could not send reset email.");
    } else {
      setMessage("If that address exists, a reset link has been sent.");
    }
  }

  return (
    <AuthCard
      title={token ? "Choose a new password" : "Reset your password"}
      description={
        token
          ? "Enter a strong password of at least 10 characters."
          : "Enter your email address and we will send a password reset link."
      }
      footer={
        <Link to="/sign-in" className="text-foreground hover:text-accent">
          Back to sign in
        </Link>
      }
    >
      <form onSubmit={onSubmit} className="space-y-3.5">
        {token ? (
          <input
            type="password"
            minLength={10}
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            className={inputClass}
          />
        ) : (
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.dev"
            className={inputClass}
          />
        )}

        {error ? (
          <p role="alert" className="rounded-lg border border-status-alert/35 bg-accent-soft px-3 py-2 text-xs text-accent-ink">
            {error}
          </p>
        ) : null}
        {message ? (
          <p className="rounded-lg border border-status-ok/30 bg-status-ok/10 px-3 py-2 text-xs text-status-ok">
            {message}
          </p>
        ) : null}

        <button type="submit" disabled={pending} className={`${primaryButtonClass} w-full`}>
          {pending ? "Working…" : token ? "Update password" : "Send reset link"}
        </button>
      </form>
    </AuthCard>
  );
}
