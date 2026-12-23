import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createResendEmailSender, escapeHtml } from "./email";

describe("escapeHtml", () => {
  it("escapes HTML special characters to prevent injection", () => {
    assert.equal(
      escapeHtml(`<script>alert("x&'y")</script>`),
      "&lt;script&gt;alert(&quot;x&amp;&#39;y&quot;)&lt;/script&gt;",
    );
  });
});

describe("createResendEmailSender", () => {
  it("sends escaped HTML and plain text payloads to Resend API", async () => {
    let capturedUrl = "";
    let capturedInit: RequestInit | undefined;

    const sender = createResendEmailSender({
      apiKey: "re_test_123",
      from: "Stepfield <auth@stepfield.dev>",
      fetchImpl: async (url, init) => {
        capturedUrl = String(url);
        capturedInit = init;
        return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
      },
    });

    await sender.sendInvitationEmail({
      email: "bob@example.com",
      inviterName: "Alice <b>Admin</b>",
      inviterEmail: "alice@example.com",
      organizationName: "Acme & Co",
      invitationId: "inv_1",
      acceptUrl: "https://console.stepfield.dev/invite/inv_1?x=1&y=2",
    });

    assert.equal(capturedUrl, "https://api.resend.com/emails");
    assert.equal(
      (capturedInit?.headers as Record<string, string>)?.Authorization,
      "Bearer re_test_123",
    );

    const body = JSON.parse(String(capturedInit?.body)) as {
      from: string;
      to: string[];
      subject: string;
      html: string;
      text: string;
    };
    assert.equal(body.from, "Stepfield <auth@stepfield.dev>");
    assert.deepEqual(body.to, ["bob@example.com"]);
    assert.equal(body.subject, "Join Acme & Co on Stepfield");
    assert.match(body.html, /Alice &lt;b&gt;Admin&lt;\/b&gt;/);
    assert.match(body.html, /Acme &amp; Co/);
    assert.doesNotMatch(body.html, /<b>Admin<\/b>/);
  });

  it("throws when Resend returns a non-2xx response", async () => {
    const sender = createResendEmailSender({
      apiKey: "re_bad",
      from: "Stepfield <auth@stepfield.dev>",
      fetchImpl: async () => new Response("invalid api key", { status: 401 }),
    });

    assert.ok(sender.sendTwoFactorOtpEmail);
    await assert.rejects(
      () => sender.sendTwoFactorOtpEmail!({ email: "a@b.com", otp: "123456" }),
      /Resend email delivery failed \(401\)/,
    );
  });
});
