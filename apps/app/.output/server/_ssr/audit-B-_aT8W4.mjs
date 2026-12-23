import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { EmptyState, PageHeader, TableSkeleton, formatRelative } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/audit-B-_aT8W4.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/audit.tsx?tsr-split=component";
function AuditPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const audit = useQuery({
		queryKey: ["audit", orgId],
		queryFn: () => api.listAuditEvents(orgId),
		enabled: Boolean(session?.user)
	});
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
		title: "Audit Trail",
		description: "Append-only record of workspace auth events, provider mutations, MCP tool invocations, and human approvals."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 7
	}, this), audit.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 8 }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 26
	}, this) : (audit.data?.items ?? []).length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
		title: "No audit events yet",
		description: "Actions taken by teammates, API keys, and AI agents appear here permanently."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 96
	}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "overflow-x-auto rounded-xl border border-border bg-card",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("table", {
			className: "w-full text-left text-sm",
			children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("thead", {
				className: "border-b border-border text-xs text-muted-foreground",
				children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tr", { children: [
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
						className: "px-4 py-2.5 font-medium",
						children: "Action"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 22,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
						className: "px-4 py-2.5 font-medium",
						children: "Actor"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
						className: "px-4 py-2.5 font-medium",
						children: "Resource"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
						className: "px-4 py-2.5 text-right font-medium",
						children: "Time"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 17
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 13
			}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tbody", {
				className: "divide-y divide-border/70",
				children: (audit.data?.items ?? []).map((ev) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tr", {
					className: "hover:bg-surface/60",
					children: [
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
							className: "px-4 py-2.5 font-mono text-xs text-foreground",
							children: ev.action
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
							className: "px-4 py-2.5 text-xs text-muted-foreground",
							children: [ev.actorType, ev.actorId ? ` · ${ev.actorId.slice(0, 8)}` : ""]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 33,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
							className: "px-4 py-2.5 font-mono text-xs text-muted-foreground",
							children: [ev.resourceType, ev.resourceId ? `/${ev.resourceId.slice(0, 8)}` : ""]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 37,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
							className: "px-4 py-2.5 text-right font-mono text-xs tabular-nums text-muted-foreground",
							children: formatRelative(ev.createdAt)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 41,
							columnNumber: 19
						}, this)
					]
				}, ev.id, true, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 52
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 232
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 10
	}, this);
}
export { AuditPage as component };
