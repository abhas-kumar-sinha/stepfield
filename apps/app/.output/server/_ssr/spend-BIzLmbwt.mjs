import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "../_libs/recharts+[...].mjs";
import { EmptyState, PageHeader, TableSkeleton } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/spend-BIzLmbwt.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/spend.tsx?tsr-split=component";
function SpendPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const spend = useQuery({
		queryKey: ["spend", orgId],
		queryFn: () => api.listSpend(orgId),
		enabled: Boolean(session?.user)
	});
	const rows = spend.data?.items ?? [];
	const totalUsd = rows.reduce((sum, r) => sum + r.amountCents, 0) / 100;
	const chartData = rows.map((r) => ({
		provider: r.provider,
		usd: Number((r.amountCents / 100).toFixed(2))
	}));
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
		title: "Spend & Scaling",
		description: "Cross-provider billing snapshots ingested from connected infrastructure accounts."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 7
	}, this), spend.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 5 }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 26
	}, this) : rows.length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
		title: "No spend snapshots ingested yet",
		description: "Stepfield records real billing totals once providers with billing-read scopes report metering snapshots."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 75
	}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "space-y-6",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "rounded-xl border border-border bg-card p-5",
			children: [
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					className: "text-xs text-muted-foreground",
					children: "Recorded total (current window)"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
					className: "mt-1 font-mono text-2xl font-medium tabular-nums text-foreground",
					children: ["$", totalUsd.toFixed(2)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "mt-6 h-64 w-full",
					children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(BarChart, {
							data: chartData,
							children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(CartesianGrid, {
									stroke: "#272725",
									vertical: false
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 34,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(XAxis, {
									dataKey: "provider",
									stroke: "#a4a29c",
									fontSize: 12
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 35,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(YAxis, {
									stroke: "#a4a29c",
									fontSize: 12,
									tickFormatter: (v) => `$${v}`
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 36,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Tooltip, { contentStyle: {
									background: "#1d1d1b",
									border: "1px solid #272725",
									borderRadius: 10,
									color: "#f6f5f2",
									fontSize: 12
								} }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 37,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Bar, {
									dataKey: "usd",
									fill: "#ff7d42",
									radius: [
										6,
										6,
										0,
										0
									]
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 44,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 33,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 251
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 10
	}, this);
}
export { SpendPage as component };
