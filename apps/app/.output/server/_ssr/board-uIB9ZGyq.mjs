import { __toESM } from "../_runtime.mjs";
import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { Qa, ka, ro, vo } from "../_libs/@xyflow/react+[...].mjs";
import { require_react } from "../_libs/react.mjs";
import { EmptyState, PageHeader, TableSkeleton, primaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/board-uIB9ZGyq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/board.tsx?tsr-split=component";
function BoardPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const topology = useQuery({
		queryKey: ["topology", orgId],
		queryFn: () => api.getTopology(orgId),
		enabled: Boolean(session?.user)
	});
	const { nodes, edges } = import_react.useMemo(() => {
		const rawNodes = topology.data?.nodes ?? [];
		const rawEdges = topology.data?.edges ?? [];
		const laneX = {
			repo: 60,
			dns: 60,
			frontend: 360,
			api: 660,
			worker: 660,
			database: 960,
			cache: 960,
			queue: 960,
			observability: 960
		};
		const laneCount = /* @__PURE__ */ new Map();
		return {
			nodes: rawNodes.map((n) => {
				const idx = laneCount.get(n.kind) ?? 0;
				laneCount.set(n.kind, idx + 1);
				const borderColor = n.status === "healthy" ? "#00bb7f" : n.status === "down" ? "#ff7d42" : n.status === "degraded" ? "#f5b942" : "#272725";
				return {
					id: n.id,
					position: {
						x: laneX[n.kind] ?? 360,
						y: 60 + idx * 116
					},
					data: { label: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "min-w-44 text-left",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
								className: "truncate text-xs font-medium text-[#f6f5f2]",
								children: n.label
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 49,
								columnNumber: 17
							}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
								className: "size-1.5 shrink-0 rounded-full",
								style: { backgroundColor: borderColor }
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 52,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 48,
							columnNumber: 15
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "mt-1 flex items-center justify-between font-mono text-xs text-[#a4a29c]",
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { children: n.provider }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 57,
								columnNumber: 17
							}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { children: n.latestCommitSha ?? n.kind }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 58,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 56,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 47,
						columnNumber: 18
					}, this) },
					style: {
						background: "#1d1d1b",
						color: "#f6f5f2",
						border: `1px solid ${borderColor === "#272725" ? "#272725" : `${borderColor}55`}`,
						borderRadius: 12,
						padding: 12,
						width: 210
					}
				};
			}),
			edges: rawEdges.map((e) => ({
				id: e.id,
				source: e.source,
				target: e.target,
				label: e.label,
				animated: true,
				style: {
					stroke: "#ff7d42",
					strokeWidth: 1.5
				},
				labelStyle: {
					fill: "#a4a29c",
					fontSize: 11
				}
			}))
		};
	}, [topology.data]);
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
		title: "Live Infra Board",
		description: "Interactive topology linking synced repositories, hosts, and DNS zones without migration."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 93,
		columnNumber: 7
	}, this), topology.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 6 }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 95,
		columnNumber: 29
	}, this) : nodes.length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
		title: "No services mapped yet",
		description: "Connect GitHub, Vercel, or Cloudflare DNS to populate your live release topology.",
		action: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
			to: "/connections",
			className: primaryButtonClass,
			children: "Connect provider"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 95,
			columnNumber: 226
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 95,
		columnNumber: 79
	}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "h-[calc(100dvh-13rem)] min-h-115 overflow-hidden rounded-2xl border border-border bg-[#0f0f0e]",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(ka, {
			nodes,
			edges,
			fitView: true,
			children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(ro, {
				variant: Qa.Dots,
				gap: 22,
				size: 1,
				color: "#272725"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 99,
				columnNumber: 13
			}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(vo, { showInteractive: false }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 100,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 98,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 97,
		columnNumber: 27
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 92,
		columnNumber: 10
	}, this);
}
export { BoardPage as component };
