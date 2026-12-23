import { __toESM } from "../_runtime.mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_react } from "../_libs/react.mjs";
import { PageHeader, inputClass, primaryButtonClass, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/settings-DHMkN4bf.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/settings.tsx?tsr-split=component";
function SettingsPage() {
	const { data: session } = authClient.useSession();
	const [orgName, setOrgName] = import_react.useState("");
	const [inviteEmail, setInviteEmail] = import_react.useState("");
	const [keyName, setKeyName] = import_react.useState("");
	const [createdKey, setCreatedKey] = import_react.useState("");
	const [notice, setNotice] = import_react.useState("");
	async function createOrg(e) {
		e.preventDefault();
		setNotice("");
		const slug = orgName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
		const res = await authClient.organization.create({
			name: orgName.trim(),
			slug: slug || `org-${Date.now()}`
		});
		if (res.error) {
			setNotice(res.error.message ?? "Could not create organization.");
			return;
		}
		setOrgName("");
		setNotice(`Created workspace "${res.data?.name}".`);
	}
	async function sendInvite(e) {
		e.preventDefault();
		setNotice("");
		const res = await authClient.organization.inviteMember({
			email: inviteEmail.trim(),
			role: "member"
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
		const res = await authClient.passkey.addPasskey({ name: `Stepfield (${navigator.platform || "device"})` });
		if (res?.error) {
			setNotice(res.error.message ?? "Could not register passkey.");
			return;
		}
		setNotice("Passkey registered.");
	}
	async function createApiKey(e) {
		e.preventDefault();
		setNotice("");
		setCreatedKey("");
		const orgId = session?.session?.activeOrganizationId;
		const res = await authClient.apiKey.create({
			name: keyName.trim() || "CI Key",
			...orgId ? { organizationId: orgId } : {}
		});
		if (res.error) {
			setNotice(res.error.message ?? "Could not create API key.");
			return;
		}
		setKeyName("");
		if (res.data?.key) setCreatedKey(res.data.key);
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
				title: "Settings & Security",
				description: "Manage workspaces, team invitations, passkeys, and organization-scoped API keys (sf_org_*)."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 73,
				columnNumber: 7
			}, this),
			notice ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "rounded-xl border border-border bg-card px-4 py-2.5 text-xs text-foreground",
				children: notice
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 75,
				columnNumber: 17
			}, this) : null,
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
						onSubmit: createOrg,
						className: "space-y-3 rounded-xl border border-border bg-card p-5",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
								className: "text-sm font-medium text-foreground",
								children: "Create workspace"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 81,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
								required: true,
								value: orgName,
								onChange: (e) => setOrgName(e.target.value),
								placeholder: "Acme Production",
								className: inputClass
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 82,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
								type: "submit",
								className: primaryButtonClass,
								children: "Create organization"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 83,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 80,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
						onSubmit: sendInvite,
						className: "space-y-3 rounded-xl border border-border bg-card p-5",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
								className: "text-sm font-medium text-foreground",
								children: "Invite teammate"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 89,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
								type: "email",
								required: true,
								value: inviteEmail,
								onChange: (e) => setInviteEmail(e.target.value),
								placeholder: "teammate@company.dev",
								className: inputClass
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 90,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
								type: "submit",
								className: secondaryButtonClass,
								children: "Send invite"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 91,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 88,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("section", {
						className: "space-y-3 rounded-xl border border-border bg-card p-5",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Shield, { className: "size-4 text-accent" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 98,
									columnNumber: 13
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
									className: "text-sm font-medium text-foreground",
									children: "Account security"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 99,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 97,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
								className: "text-xs text-muted-foreground",
								children: "Enroll a hardware key or platform passkey for passwordless console access."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 101,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
								type: "button",
								onClick: () => void registerPasskey(),
								className: secondaryButtonClass,
								children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.KeyRound, { className: "size-4" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 105,
									columnNumber: 13
								}, this), "Add passkey"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 104,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 96,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
						onSubmit: createApiKey,
						className: "space-y-3 rounded-xl border border-border bg-card p-5",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
								className: "text-sm font-medium text-foreground",
								children: "Organization API key"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 111,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
								required: true,
								value: keyName,
								onChange: (e) => setKeyName(e.target.value),
								placeholder: "GitHub Actions deploy check",
								className: inputClass
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 112,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
								type: "submit",
								className: secondaryButtonClass,
								children: "Generate sf_org_ key"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 113,
								columnNumber: 11
							}, this),
							createdKey ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
								className: "rounded-lg border border-status-ok/30 bg-status-ok/10 p-3",
								children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
									className: "text-xs text-status-ok",
									children: "Copy now — shown once:"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 117,
									columnNumber: 15
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("code", {
									className: "mt-1 block break-all font-mono text-xs text-foreground",
									children: createdKey
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 118,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 116,
								columnNumber: 25
							}, this) : null
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 110,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 79,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 72,
		columnNumber: 10
	}, this);
}
export { SettingsPage as component };
