import { __toESM } from "../_runtime.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_react } from "../_libs/react.mjs";
import { AuthCard } from "./auth-card-biyoI-52.mjs";
import { inputClass, primaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/reset-password-t7cYWj9K.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/reset-password.tsx?tsr-split=component";
function ResetPasswordPage() {
	const token = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("token") : null;
	const [email, setEmail] = import_react.useState("");
	const [newPassword, setNewPassword] = import_react.useState("");
	const [message, setMessage] = import_react.useState("");
	const [error, setError] = import_react.useState("");
	const [pending, setPending] = import_react.useState(false);
	async function onSubmit(e) {
		e.preventDefault();
		setError("");
		setMessage("");
		setPending(true);
		if (token) {
			const res = await authClient.resetPassword({
				newPassword,
				token
			});
			setPending(false);
			if (res.error) setError(res.error.message ?? "Could not reset password.");
			else setMessage("Password updated. You can now sign in.");
			return;
		}
		const res = await authClient.requestPasswordReset({
			email,
			redirectTo: `${window.location.origin}/reset-password`
		});
		setPending(false);
		if (res.error) setError(res.error.message ?? "Could not send reset email.");
		else setMessage("If that address exists, a reset link has been sent.");
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(AuthCard, {
		title: token ? "Choose a new password" : "Reset your password",
		description: token ? "Enter a strong password of at least 10 characters." : "Enter your email address and we will send a password reset link.",
		footer: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
			to: "/sign-in",
			className: "text-foreground hover:text-accent",
			children: "Back to sign in"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 42,
			columnNumber: 236
		}, this),
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
			onSubmit,
			className: "space-y-3.5",
			children: [
				token ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
					type: "password",
					minLength: 10,
					required: true,
					value: newPassword,
					onChange: (e) => setNewPassword(e.target.value),
					placeholder: "New password",
					className: inputClass
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 18
				}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
					type: "email",
					required: true,
					value: email,
					onChange: (e) => setEmail(e.target.value),
					placeholder: "you@company.dev",
					className: inputClass
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 187
				}, this),
				error ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					role: "alert",
					className: "rounded-lg border border-status-alert/35 bg-accent-soft px-3 py-2 text-xs text-accent-ink",
					children: error
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 18
				}, this) : null,
				message ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					className: "rounded-lg border border-status-ok/30 bg-status-ok/10 px-3 py-2 text-xs text-status-ok",
					children: message
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 51,
					columnNumber: 20
				}, this) : null,
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
					type: "submit",
					disabled: pending,
					className: `${primaryButtonClass} w-full`,
					children: pending ? "Working…" : token ? "Update password" : "Send reset link"
				}, void 0, false, {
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
		lineNumber: 42,
		columnNumber: 10
	}, this);
}
export { ResetPasswordPage as component };
