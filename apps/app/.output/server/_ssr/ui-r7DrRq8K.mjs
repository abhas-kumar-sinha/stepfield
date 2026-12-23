import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/ui-r7DrRq8K.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/components/ui.tsx";
function PageHeader({ title, description, actions }) {
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5",
		children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h1", {
				className: "text-xl font-medium tracking-[-0.02em] text-foreground",
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 9
			}, this), description ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
				className: "mt-1 max-w-[68ch] text-sm text-muted-foreground",
				children: description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 11
			}, this) : null]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 14,
			columnNumber: 7
		}, this), actions ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "flex shrink-0 items-center gap-2",
			children: actions
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 18
		}, this) : null]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
function StatusPill({ status, label }) {
	const normalized = status.toLowerCase();
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
		className: `inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${normalized === "healthy" || normalized === "ready" || normalized === "active" || normalized === "executed" || normalized === "resolved" || normalized === "ok" ? "border-status-ok/30 bg-status-ok/10 text-status-ok" : normalized === "degraded" || normalized === "building" || normalized === "queued" || normalized === "pending" || normalized === "investigating" || normalized === "warning" ? "border-status-warn/30 bg-status-warn/10 text-status-warn" : normalized === "down" || normalized === "error" || normalized === "critical" || normalized === "open" || normalized === "rejected" ? "border-status-alert/35 bg-accent-soft text-accent-ink" : "border-border bg-muted text-muted-foreground"}`,
		children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
			className: "size-1.5 rounded-full bg-current",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 64,
			columnNumber: 7
		}, this), label ?? status.replaceAll("_", " ")]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 61,
		columnNumber: 5
	}, this);
}
function EmptyState({ title, description, action }) {
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 px-6 py-12 text-center",
		children: [
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
				className: "text-sm font-medium text-foreground",
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 81,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
				className: "mt-1.5 max-w-[46ch] text-sm text-muted-foreground",
				children: description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 82,
				columnNumber: 7
			}, this),
			action ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "mt-5",
				children: action
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 83,
				columnNumber: 17
			}, this) : null
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 5
	}, this);
}
function TableSkeleton({ rows = 5 }) {
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "overflow-hidden rounded-2xl border border-border bg-card",
		children: Array.from({ length: rows }).map((_, i) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "flex items-center gap-4 border-b border-border/70 px-4 py-3.5 last:border-b-0",
			children: [
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { className: "h-3.5 w-32 animate-pulse rounded bg-white/8" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 96,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { className: "h-3.5 w-48 animate-pulse rounded bg-white/6" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 97,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { className: "ml-auto h-5 w-16 animate-pulse rounded-full bg-white/6" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 98,
					columnNumber: 11
				}, this)
			]
		}, i, true, {
			fileName: _jsxFileName,
			lineNumber: 92,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 90,
		columnNumber: 5
	}, this);
}
var primaryButtonClass = "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-accent px-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
var secondaryButtonClass = "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
var inputClass = "h-9.5 w-full rounded-lg border border-border bg-muted/70 px-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:bg-card focus:outline-none";
function formatRelative(iso) {
	if (!iso) return "—";
	const diffSec = Math.round((Date.now() - new Date(iso).getTime()) / 1e3);
	if (diffSec < 60) return "just now";
	if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
	if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
	return `${Math.floor(diffSec / 86400)}d ago`;
}
export { EmptyState, PageHeader, StatusPill, TableSkeleton, formatRelative, inputClass, primaryButtonClass, secondaryButtonClass };
