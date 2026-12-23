import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AuthCard } from "~/components/auth-card";
import { inputClass, primaryButtonClass, secondaryButtonClass } from "~/components/ui";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/two-factor")({
  component: TwoFactorPage,
});

function TwoFactorPage() {
  const [code, setCode] = useState("");
  const [mode, setMode] = useState<"totp" | "backup">("totp");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setPending(true);
    const res =
      mode === "totp"
        ? await authClient.twoFactor.verifyTotp({ code: code.trim() })
        : await authClient.twoFactor.verifyBackupCode({ code: code.trim() });
    setPending(false);
    if (res.error) {
      setError(res.error.message ?? "Invalid verification code.");
      return;
    }
    window.location.href = "/";
  }

  return (
    <AuthCard
      title="Two-factor verification"
      description={
        mode === "totp"
          ? "Enter the 6-digit code from your authenticator app."
          : "Enter one of your single-use recovery backup codes."
      }
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <input
          type="text"
          inputMode={mode === "totp" ? "numeric" : "text"}
          required
          autoFocus
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={mode === "totp" ? "123456" : "xxxx-xxxx"}
          className={`${inputClass} font-mono tracking-widest`}
        />
        {error ? (
          <p role="alert" className="rounded-lg border border-status-alert/35 bg-accent-soft px-3 py-2 text-xs text-accent-ink">
            {error}
          </p>
        ) : null}
        <button type="submit" disabled={pending} className={`${primaryButtonClass} w-full`}>
          {pending ? "Verifying…" : "Verify & continue"}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode(mode === "totp" ? "backup" : "totp");
            setCode("");
            setError("");
          }}
          className={`${secondaryButtonClass} w-full`}
        >
          {mode === "totp" ? "Use a backup code instead" : "Use authenticator app"}
        </button>
      </form>
    </AuthCard>
  );
}
