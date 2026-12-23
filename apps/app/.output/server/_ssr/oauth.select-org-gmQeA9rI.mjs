import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { AuthCard } from "./auth-card-biyoI-52.mjs";
import { primaryButtonClass, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/oauth.select-org-gmQeA9rI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/oauth.select-org.tsx?tsr-split=component";
function SelectOrgPage() {
	const { data: orgs } = authClient.useListOrganizations();
	const [selected, setSelected] = import_react.useState("");
	const [error, setError] = import_react.useState("");
	const [pending, setPending] = import_react.useState(false);
	async function continueOAuth() {
		if (!selected) return;
		setError("");
		setPending(true);
		const activeRes = await authClient.organization.setActive({ organizationId: selected });
		if (activeRes.error) {
			setPending(false);
			setError(activeRes.error.message ?? "Could not select workspace.");
			return;
		}
		const cont = await authClient.$fetch("/oauth2/continue", {
			method: "POST",
			body: { postLogin: true }
		});
		setPending(false);
		if (cont.error) {
			setError(cont.error.message ?? "Could not resume OAuth authorization.");
			return;
		}
		if (cont.data?.url) window.location.href = cont.data.url;
		else window.location.href = `/oauth/consent${window.location.search}`;
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(AuthCard, {
		title: "Select workspace for MCP access",
		description: "Choose the single organization this AI coding agent session will be scoped to.",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "space-y-2.5",
			children: [
				(orgs ?? []).map((org) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
					type: "button",
					onClick: () => setSelected(org.id),
					className: `flex w-full cursor-pointer items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${selected === org.id ? "border-accent bg-accent-soft text-accent-ink" : "border-border bg-muted/60 text-foreground hover:bg-surface"}`,
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
						className: "font-medium",
						children: org.name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 47,
						columnNumber: 13
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
						className: "font-mono text-xs text-muted-foreground",
						children: org.slug
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 48,
						columnNumber: 13
					}, this)]
				}, org.id, true, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 34
				}, this)),
				error ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					role: "alert",
					className: "rounded-lg border border-status-alert/35 bg-accent-soft px-3 py-2 text-xs text-accent-ink",
					children: error
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 51,
					columnNumber: 18
				}, this) : null,
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "flex gap-2 pt-2",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
						type: "button",
						disabled: !selected || pending,
						onClick: () => void continueOAuth(),
						className: `${primaryButtonClass} flex-1`,
						children: pending ? "Continuing…" : "Continue"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 56,
						columnNumber: 11
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
						href: "/",
						className: secondaryButtonClass,
						children: "Cancel"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 59,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 45,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 44,
		columnNumber: 10
	}, this);
}
export { SelectOrgPage as component };
