import { useMutation } from "../_libs/tanstack__react-query3.mjs";
import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { useQueryClient } from "../_libs/tanstack__react-query2.mjs";
import { EmptyState, PageHeader, StatusPill, TableSkeleton, formatRelative, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/incidents-BHfnJEEI.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/incidents.tsx?tsr-split=component";
function IncidentsPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const queryClient = useQueryClient();
	const incidents = useQuery({
		queryKey: ["incidents", orgId],
		queryFn: () => api.listIncidents(orgId),
		enabled: Boolean(session?.user)
	});
	const updateStatus = useMutation({
		mutationFn: (args) => api.updateIncident(args.id, { status: args.status }, orgId),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["incidents"] });
			queryClient.invalidateQueries({ queryKey: ["overview"] });
		}
	});
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
		title: "Incidents",
		description: "Sentinel-detected regressions correlated directly with production deployments and commit SHAs."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 33,
		columnNumber: 7
	}, this), incidents.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 5 }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 30
	}, this) : (incidents.data?.items ?? []).length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
		title: "No incidents recorded",
		description: "Failed production deployments and sentinel alerts appear here automatically with root-cause commit links."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 104
	}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "divide-y divide-border overflow-hidden rounded-xl border border-border bg-card",
		children: (incidents.data?.items ?? []).map((inc) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "flex flex-wrap items-start justify-between gap-4 p-4",
			children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, { status: inc.severity }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 39,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, { status: inc.status }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 40,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
								className: "font-mono text-xs text-muted-foreground",
								children: formatRelative(inc.detectedAt)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 41,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
						className: "mt-2 text-sm font-medium text-foreground",
						children: inc.title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 45,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
						className: "mt-1 max-w-[70ch] text-sm text-muted-foreground",
						children: inc.summary
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 46,
						columnNumber: 17
					}, this),
					inc.rootCauseCommitSha ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
						className: "mt-2 font-mono text-xs text-accent-ink",
						children: ["Root-cause commit: ", inc.rootCauseCommitSha.slice(0, 12)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 43
					}, this) : null
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 15
			}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "flex shrink-0 items-center gap-2",
				children: [inc.status !== "investigating" && inc.status !== "resolved" ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
					type: "button",
					onClick: () => updateStatus.mutate({
						id: inc.id,
						status: "investigating"
					}),
					className: `${secondaryButtonClass} h-8 text-xs`,
					children: "Investigate"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 80
				}, this) : null, inc.status !== "resolved" ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
					type: "button",
					onClick: () => updateStatus.mutate({
						id: inc.id,
						status: "resolved"
					}),
					className: `${secondaryButtonClass} h-8 text-xs`,
					children: "Resolve"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 61,
					columnNumber: 46
				}, this) : null]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 54,
				columnNumber: 15
			}, this)]
		}, inc.id, true, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 53
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 271
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 10
	}, this);
}
export { IncidentsPage as component };
