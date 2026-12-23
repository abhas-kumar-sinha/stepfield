import { __toESM } from "../_runtime.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_react } from "../_libs/react.mjs";
import { AuthCard } from "./auth-card-biyoI-52.mjs";
import { primaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { Route$2, authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/invite._id-6UcwQx0p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/invite.$id.tsx?tsr-split=component";
function AcceptInvitePage() {
	const { id } = Route$2.useParams();
	const [status, setStatus] = import_react.useState("idle");
	const [message, setMessage] = import_react.useState("");
	async function accept() {
		setStatus("working");
		const res = await authClient.organization.acceptInvitation({ invitationId: id });
		if (res.error) {
			setStatus("error");
			setMessage(res.error.message ?? "Could not accept invitation. Sign in first.");
			return;
		}
		setStatus("done");
		setMessage("Invitation accepted. Opening workspace…");
		window.location.href = "/";
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(AuthCard, {
		title: "Accept workspace invitation",
		description: "Join your team's Stepfield workspace to inspect releases and approve agent proposals.",
		footer: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
			to: "/sign-in",
			className: "text-foreground hover:text-accent",
			children: "Switch account"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 164
		}, this),
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "space-y-3",
			children: [message ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
				className: `rounded-lg border px-3 py-2 text-xs ${status === "error" ? "border-status-alert/35 bg-accent-soft text-accent-ink" : "border-status-ok/30 bg-status-ok/10 text-status-ok"}`,
				children: message
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 20
			}, this) : null, /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
				type: "button",
				disabled: status === "working" || status === "done",
				onClick: () => void accept(),
				className: `${primaryButtonClass} w-full`,
				children: status === "working" ? "Accepting…" : "Accept invitation"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 27,
		columnNumber: 10
	}, this);
}
export { AcceptInvitePage as component };
