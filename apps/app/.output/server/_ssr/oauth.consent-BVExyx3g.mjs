import { __toESM } from "../_runtime.mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_react } from "../_libs/react.mjs";
import { AuthCard } from "./auth-card-biyoI-52.mjs";
import { primaryButtonClass, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/oauth.consent-BVExyx3g.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var MCP_SCOPE_DESCRIPTIONS = {
	openid: "Verify your Stepfield identity",
	profile: "Read your display name and avatar",
	email: "Read your email address",
	offline_access: "Refresh access without signing in again",
	"releases:read": "Inspect deployments, commits, and release status",
	"logs:read": "Read runtime logs, errors, and root-cause traces",
	"spend:read": "View cross-provider spend and scaling forecasts",
	"approvals:read": "Inspect pending and completed approval requests",
	"deployments:propose": "Propose rollbacks or deploys for human approval",
	"env:propose": "Propose environment config changes for human approval"
};
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/oauth.consent.tsx?tsr-split=component";
function OAuthConsentPage() {
	const { data: session } = authClient.useSession();
	const { data: orgs } = authClient.useListOrganizations();
	const [error, setError] = import_react.useState("");
	const [pending, setPending] = import_react.useState(false);
	const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
	const clientId = params?.get("client_id") ?? "Unknown MCP client";
	const scopeRaw = params?.get("scope") ?? "";
	const scopes = scopeRaw.split(/\s+/).filter(Boolean);
	const activeOrg = (orgs ?? []).find((o) => o.id === session?.session?.activeOrganizationId);
	async function decide(accept) {
		setError("");
		setPending(true);
		const res = await authClient.$fetch("/oauth2/consent", {
			method: "POST",
			body: {
				accept,
				scope: accept ? scopeRaw : void 0
			}
		});
		setPending(false);
		if (res.error) {
			setError(res.error.message ?? "Could not record consent decision.");
			return;
		}
		if (res.data?.url) window.location.href = res.data.url;
		else window.location.href = "/";
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(AuthCard, {
		title: "Authorize Remote MCP client",
		description: "Grant scoped access to a single Stepfield workspace. Mutating scopes can only queue human approvals.",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "rounded-xl border border-border bg-muted/60 p-3.5 text-xs",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "text-muted-foreground",
							children: "Client"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 13
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "truncate font-mono text-foreground",
							children: clientId
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 50,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 48,
						columnNumber: 11
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "mt-2 flex items-center justify-between gap-2 border-t border-border/70 pt-2",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "text-muted-foreground",
							children: "Workspace"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 53,
							columnNumber: 13
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "font-medium text-foreground",
							children: activeOrg?.name ?? session?.session?.activeOrganizationId ?? "Not selected"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 54,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 47,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					className: "mb-2 text-xs font-medium text-foreground",
					children: "Requested permissions"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 61,
					columnNumber: 11
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("ul", {
					className: "divide-y divide-border rounded-xl border border-border bg-muted/40",
					children: scopes.length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("li", {
						className: "px-3.5 py-2.5 text-xs text-muted-foreground",
						children: "No explicit scopes requested."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 63,
						columnNumber: 36
					}, this) : scopes.map((scope) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("li", {
						className: "flex items-start gap-2.5 px-3.5 py-2.5 text-xs",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.ShieldCheck, { className: "mt-0.5 size-3.5 shrink-0 text-status-ok" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 66,
							columnNumber: 19
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "font-mono font-medium text-foreground",
							children: scope
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 68,
							columnNumber: 21
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
							className: "text-muted-foreground",
							children: MCP_SCOPE_DESCRIPTIONS[scope] ?? "Custom Stepfield scope"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 69,
							columnNumber: 21
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 67,
							columnNumber: 19
						}, this)]
					}, scope, true, {
						fileName: _jsxFileName,
						lineNumber: 65,
						columnNumber: 43
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 60,
					columnNumber: 9
				}, this),
				error ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					role: "alert",
					className: "rounded-lg border border-status-alert/35 bg-accent-soft px-3 py-2 text-xs text-accent-ink",
					children: error
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 77,
					columnNumber: 18
				}, this) : null,
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "grid grid-cols-2 gap-2 pt-1",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
						type: "button",
						disabled: pending,
						onClick: () => void decide(false),
						className: secondaryButtonClass,
						children: "Deny"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 82,
						columnNumber: 11
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
						type: "button",
						disabled: pending,
						onClick: () => void decide(true),
						className: primaryButtonClass,
						children: pending ? "Saving…" : "Approve"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 85,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 81,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 45,
		columnNumber: 10
	}, this);
}
export { OAuthConsentPage as component };
