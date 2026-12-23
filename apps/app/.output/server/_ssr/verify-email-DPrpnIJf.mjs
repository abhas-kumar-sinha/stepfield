import { __toESM } from "../_runtime.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_react } from "../_libs/react.mjs";
import { AuthCard } from "./auth-card-biyoI-52.mjs";
import { primaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/verify-email-DPrpnIJf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/verify-email.tsx?tsr-split=component";
function VerifyEmailPage() {
	const [state, setState] = import_react.useState("checking");
	const [message, setMessage] = import_react.useState("Verifying your email address…");
	import_react.useEffect(() => {
		const token = new URLSearchParams(window.location.search).get("token");
		if (!token) {
			setState("error");
			setMessage("Missing verification token.");
			return;
		}
		authClient.verifyEmail({ query: { token } }).then((res) => {
			if (res.error) {
				setState("error");
				setMessage(res.error.message ?? "Verification link is invalid or expired.");
			} else {
				setState("ok");
				setMessage("Your email address is verified.");
			}
		});
	}, []);
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(AuthCard, {
		title: "Email verification",
		description: message,
		children: state !== "checking" ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
			to: "/",
			className: `${primaryButtonClass} w-full`,
			children: "Continue to console"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 31
		}, this) : null
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 30,
		columnNumber: 10
	}, this);
}
export { VerifyEmailPage as component };
