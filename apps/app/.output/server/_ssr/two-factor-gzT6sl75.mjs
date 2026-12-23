import { __toESM } from "../_runtime.mjs";
import { require_react } from "../_libs/react.mjs";
import { AuthCard } from "./auth-card-biyoI-52.mjs";
import { inputClass, primaryButtonClass, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/two-factor-gzT6sl75.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/two-factor.tsx?tsr-split=component";
function TwoFactorPage() {
	const [code, setCode] = import_react.useState("");
	const [mode, setMode] = import_react.useState("totp");
	const [error, setError] = import_react.useState("");
	const [pending, setPending] = import_react.useState(false);
	async function onSubmit(e) {
		e.preventDefault();
		setError("");
		setPending(true);
		const res = mode === "totp" ? await authClient.twoFactor.verifyTotp({ code: code.trim() }) : await authClient.twoFactor.verifyBackupCode({ code: code.trim() });
		setPending(false);
		if (res.error) {
			setError(res.error.message ?? "Invalid verification code.");
			return;
		}
		window.location.href = "/";
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(AuthCard, {
		title: "Two-factor verification",
		description: mode === "totp" ? "Enter the 6-digit code from your authenticator app." : "Enter one of your single-use recovery backup codes.",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
			onSubmit,
			className: "space-y-4",
			children: [
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
					type: "text",
					inputMode: mode === "totp" ? "numeric" : "text",
					required: true,
					autoFocus: true,
					value: code,
					onChange: (e) => setCode(e.target.value),
					placeholder: mode === "totp" ? "123456" : "xxxx-xxxx",
					className: `${inputClass} font-mono tracking-widest`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 9
				}, this),
				error ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					role: "alert",
					className: "rounded-lg border border-status-alert/35 bg-accent-soft px-3 py-2 text-xs text-accent-ink",
					children: error
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 18
				}, this) : null,
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
					type: "submit",
					disabled: pending,
					className: `${primaryButtonClass} w-full`,
					children: pending ? "Verifying…" : "Verify & continue"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
					type: "button",
					onClick: () => {
						setMode(mode === "totp" ? "backup" : "totp");
						setCode("");
						setError("");
					},
					className: `${secondaryButtonClass} w-full`,
					children: mode === "totp" ? "Use a backup code instead" : "Use authenticator app"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 10
	}, this);
}
export { TwoFactorPage as component };
