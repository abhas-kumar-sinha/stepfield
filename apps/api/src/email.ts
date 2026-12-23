import type { StepfieldEmailSender } from "@stepfield/auth/server";

export interface ResendEmailSenderOptions {
  apiKey: string;
  from: string;
  fetchImpl?: typeof fetch;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderShell(heading: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:32px;background:#0a0a09;color:#f6f5f2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;margin:0 auto;background:#1d1d1b;border:1px solid #272725;border-radius:16px;padding:28px;">
      <tr>
        <td>
          <p style="margin:0 0 18px;font-size:13px;font-weight:600;color:#ff7d42;">Stepfield</p>
          <h1 style="margin:0 0 12px;font-size:20px;line-height:1.3;font-weight:600;color:#f6f5f2;">${escapeHtml(heading)}</h1>
          ${bodyHtml}
          <p style="margin:24px 0 0;font-size:12px;line-height:1.5;color:#a4a29c;">If you did not request this email, you can safely ignore it.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderButton(url: string, label: string): string {
  return `<p style="margin:20px 0 0;">
    <a href="${escapeHtml(url)}" style="display:inline-block;padding:11px 18px;border-radius:999px;background:#ff7d42;color:#111110;font-size:14px;font-weight:600;text-decoration:none;">${escapeHtml(label)}</a>
  </p>`;
}

/**
 * Zero-dependency Resend REST email adapter implementing Stepfield's Better Auth
 * email hooks (invites, verification, password resets, and 2FA email OTP).
 */
export function createResendEmailSender(
  options: ResendEmailSenderOptions,
): StepfieldEmailSender {
  const fetchFn = options.fetchImpl ?? fetch;

  async function sendEmail(payload: {
    to: string;
    subject: string;
    html: string;
    text: string;
  }): Promise<void> {
    const response = await fetchFn("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${options.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: options.from,
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      throw new Error(
        `[stepfield/api] Resend email delivery failed (${response.status}): ${errorText.slice(0, 300)}`,
      );
    }
  }

  return {
    async sendInvitationEmail({
      email,
      inviterName,
      inviterEmail,
      organizationName,
      acceptUrl,
    }) {
      const safeInviter = escapeHtml(inviterName || inviterEmail);
      const safeOrg = escapeHtml(organizationName);
      await sendEmail({
        to: email,
        subject: `Join ${organizationName} on Stepfield`,
        html: renderShell(
          `Join ${organizationName}`,
          `<p style="margin:0;font-size:14px;line-height:1.6;color:#a4a29c;">${safeInviter} invited you to join <strong style="color:#f6f5f2;">${safeOrg}</strong> on Stepfield.</p>${renderButton(acceptUrl, "Accept invitation")}`,
        ),
        text: `${inviterName || inviterEmail} invited you to join ${organizationName} on Stepfield.\n\nAccept invitation: ${acceptUrl}`,
      });
    },

    async sendVerificationEmail({ email, name, url }) {
      const greeting = name?.trim() ? `Hi ${escapeHtml(name.trim())}, ` : "";
      await sendEmail({
        to: email,
        subject: "Verify your Stepfield email address",
        html: renderShell(
          "Verify your email",
          `<p style="margin:0;font-size:14px;line-height:1.6;color:#a4a29c;">${greeting}confirm your email address to activate your Stepfield workspace.</p>${renderButton(url, "Verify email")}`,
        ),
        text: `Confirm your email address to activate your Stepfield workspace:\n\n${url}`,
      });
    },

    async sendResetPasswordEmail({ email, name, url }) {
      const greeting = name?.trim() ? `Hi ${escapeHtml(name.trim())}, ` : "";
      await sendEmail({
        to: email,
        subject: "Reset your Stepfield password",
        html: renderShell(
          "Reset your password",
          `<p style="margin:0;font-size:14px;line-height:1.6;color:#a4a29c;">${greeting}use the link below to choose a new password for your Stepfield account.</p>${renderButton(url, "Reset password")}`,
        ),
        text: `Reset your Stepfield password using the link below:\n\n${url}`,
      });
    },

    async sendTwoFactorOtpEmail({ email, otp }) {
      await sendEmail({
        to: email,
        subject: `Your Stepfield verification code: ${otp}`,
        html: renderShell(
          "Two-factor verification code",
          `<p style="margin:0;font-size:14px;line-height:1.6;color:#a4a29c;">Enter this one-time code to finish signing in:</p><p style="margin:18px 0 0;font-family:'JetBrains Mono',monospace;font-size:28px;letter-spacing:0.18em;color:#f6f5f2;">${escapeHtml(otp)}</p>`,
        ),
        text: `Your Stepfield verification code is: ${otp}`,
      });
    },
  };
}
