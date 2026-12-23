import { StepfieldMark } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-card-biyoI-52.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/components/auth-card.tsx";
function AuthCard({ title, description, children, footer }) {
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-12 text-foreground",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "w-full max-w-102 rounded-2xl border border-border bg-card p-6 sm:p-8",
			children: [
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "mb-6 flex items-center gap-2.5",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StepfieldMark, {
						size: 20,
						className: "text-foreground"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 11
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
						className: "text-sm font-semibold tracking-[-0.02em] text-foreground",
						children: "Stepfield"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 20,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h1", {
					className: "text-xl font-medium tracking-[-0.02em] text-foreground",
					children: title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
					children: description
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "mt-6",
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 9
				}, this),
				footer ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "mt-6 border-t border-border pt-4 text-center text-sm text-muted-foreground",
					children: footer
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 11
				}, this) : null
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
export { AuthCard };
