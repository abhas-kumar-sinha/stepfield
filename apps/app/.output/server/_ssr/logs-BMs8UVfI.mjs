import { __toESM } from "../_runtime.mjs";
import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { useVirtualizer } from "../_libs/@tanstack/react-virtual+[...].mjs";
import { require_react } from "../_libs/react.mjs";
import { EmptyState, PageHeader, StatusPill, TableSkeleton, inputClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/logs-BMs8UVfI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/logs.tsx?tsr-split=component";
function LogsPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const [filter, setFilter] = import_react.useState("");
	const [level, setLevel] = import_react.useState("all");
	const parentRef = import_react.useRef(null);
	const logs = useQuery({
		queryKey: ["logs", orgId],
		queryFn: () => api.listLogs(orgId),
		enabled: Boolean(session?.user)
	});
	const filtered = import_react.useMemo(() => {
		const q = filter.trim().toLowerCase();
		return (logs.data?.items ?? []).filter((entry) => {
			if (level !== "all" && entry.level !== level) return false;
			if (!q) return true;
			return entry.message.toLowerCase().includes(q) || entry.serviceName.toLowerCase().includes(q) || entry.provider.toLowerCase().includes(q);
		});
	}, [
		logs.data?.items,
		filter,
		level
	]);
	const rowVirtualizer = useVirtualizer({
		count: filtered.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 40,
		overscan: 12
	});
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [
		/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
			title: "Live Logs",
			description: "Redacted log events fetched live from connected providers without permanently duplicating raw customer logs."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "mb-4 flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "min-w-56 flex-1",
				children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
					value: filter,
					onChange: (e) => setFilter(e.target.value),
					placeholder: "Filter logs by message, service, or provider…",
					className: inputClass
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 9
			}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "flex items-center gap-1 rounded-lg border border-border bg-muted p-1",
				children: [
					"all",
					"info",
					"warn",
					"error"
				].map((lvl) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
					type: "button",
					onClick: () => setLevel(lvl),
					className: `cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${level === lvl ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground"}`,
					children: lvl
				}, lvl, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 67
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 41,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 7
		}, this),
		logs.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 10 }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 48,
			columnNumber: 25
		}, this) : filtered.length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
			title: "No log entries matched",
			description: "Connect an active GitHub or Vercel account with workflow runs or deployments to inspect live redacted logs."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 48,
			columnNumber: 79
		}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			ref: parentRef,
			className: "h-[calc(100dvh-16rem)] min-h-96 overflow-auto rounded-xl border border-border bg-[#0f0f0e]",
			children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				style: {
					height: `${rowVirtualizer.getTotalSize()}px`,
					position: "relative",
					width: "100%"
				},
				children: rowVirtualizer.getVirtualItems().map((vRow) => {
					const entry = filtered[vRow.index];
					return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						style: {
							position: "absolute",
							top: 0,
							left: 0,
							width: "100%",
							height: `${vRow.size}px`,
							transform: `translateY(${vRow.start}px)`
						},
						className: "flex items-center gap-3 border-b border-border/50 px-3 font-mono text-xs",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
								className: "shrink-0 tabular-nums text-muted-foreground",
								children: new Date(entry.timestamp).toLocaleTimeString()
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 64,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, {
								status: entry.level === "error" ? "error" : entry.level === "warn" ? "warning" : "ok",
								label: entry.level
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 67,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
								className: "shrink-0 text-accent-ink",
								children: entry.provider
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 68,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
								className: "min-w-0 truncate text-foreground",
								children: entry.message
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 69,
								columnNumber: 19
							}, this)
						]
					}, entry.id, true, {
						fileName: _jsxFileName,
						lineNumber: 56,
						columnNumber: 18
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 48,
			columnNumber: 249
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 34,
		columnNumber: 10
	}, this);
}
export { LogsPage as component };
