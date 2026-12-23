import { __toESM } from "../_runtime.mjs";
import { useMutation } from "../_libs/tanstack__react-query3.mjs";
import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { useQueryClient } from "../_libs/tanstack__react-query2.mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_react } from "../_libs/react.mjs";
import { EmptyState, PageHeader, StatusPill, TableSkeleton, formatRelative, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/deployments-CNjcmEtx.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/deployments.tsx?tsr-split=component";
function DeploymentsPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const queryClient = useQueryClient();
	const [notice, setNotice] = import_react.useState("");
	const deps = useQuery({
		queryKey: ["deployments", orgId],
		queryFn: () => api.listDeployments(orgId),
		enabled: Boolean(session?.user)
	});
	const proposeRollback = useMutation({
		mutationFn: (payload) => api.createApproval({
			action: "deployment:rollback",
			targetSummary: `Rollback ${payload.provider} deployment to ${payload.targetDeploymentId}`,
			payload,
			expiresInMinutes: 60
		}, orgId),
		onSuccess: (created) => {
			setNotice(`Queued rollback proposal ${created.id.slice(0, 8)} for human approval.`);
			queryClient.invalidateQueries({ queryKey: ["approvals"] });
		}
	});
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [
		/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
			title: "Deployments",
			description: "Unified release history across connected providers. Rollback actions always pass through the approval queue."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this),
		notice ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "mb-4 rounded-xl border border-status-ok/30 bg-status-ok/10 px-4 py-2.5 text-xs text-status-ok",
			children: notice
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 40,
			columnNumber: 17
		}, this) : null,
		deps.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 8 }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 44,
			columnNumber: 25
		}, this) : (deps.data?.items ?? []).length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
			title: "No deployments found",
			description: "Sync a GitHub or Vercel connection to populate deployment history and commit SHAs."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 44,
			columnNumber: 94
		}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "overflow-x-auto rounded-xl border border-border bg-card",
			children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("table", {
				className: "w-full text-left text-sm",
				children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("thead", {
					className: "border-b border-border text-xs text-muted-foreground",
					children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tr", { children: [
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
							className: "px-4 py-2.5 font-medium",
							children: "Commit / ID"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 48,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
							className: "px-4 py-2.5 font-medium",
							children: "Message"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
							className: "px-4 py-2.5 font-medium",
							children: "Provider"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 50,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
							className: "px-4 py-2.5 font-medium",
							children: "Environment"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
							className: "px-4 py-2.5 font-medium",
							children: "Status"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 52,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
							className: "px-4 py-2.5 font-medium",
							children: "Started"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 53,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
							className: "px-4 py-2.5 text-right font-medium",
							children: "Action"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 54,
							columnNumber: 17
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 47,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 13
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tbody", {
					className: "divide-y divide-border/70",
					children: (deps.data?.items ?? []).map((dep) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tr", {
						className: "hover:bg-surface/60",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
								className: "px-4 py-2.5 font-mono text-xs text-accent-ink",
								children: dep.commitSha?.slice(0, 7) ?? dep.externalDeploymentId.slice(0, 8)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 59,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
								className: "max-w-72 truncate px-4 py-2.5 text-foreground",
								children: dep.commitMessage ?? "—"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 62,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
								className: "px-4 py-2.5 text-xs text-muted-foreground",
								children: dep.provider
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 65,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
								className: "px-4 py-2.5 text-xs text-muted-foreground",
								children: dep.environment
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 68,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
								className: "px-4 py-2.5",
								children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, { status: dep.status }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 72,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 71,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
								className: "px-4 py-2.5 font-mono text-xs tabular-nums text-muted-foreground",
								children: formatRelative(dep.startedAt)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 74,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
								className: "px-4 py-2.5 text-right",
								children: dep.status === "ready" && dep.provider === "vercel" ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "button",
									disabled: proposeRollback.isPending,
									onClick: () => proposeRollback.mutate({
										provider: dep.provider,
										projectId: String(dep.metadata.projectName ?? dep.serviceId ?? ""),
										targetDeploymentId: dep.externalDeploymentId
									}),
									className: `${secondaryButtonClass} h-7.5 px-2.5 text-xs`,
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.RotateCcw, { className: "size-3" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 83,
										columnNumber: 25
									}, this), "Propose rollback"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 78,
									columnNumber: 76
								}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "text-xs text-muted-foreground",
									children: "—"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 85,
									columnNumber: 35
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 77,
								columnNumber: 19
							}, this)
						]
					}, dep.id, true, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 52
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 44,
			columnNumber: 237
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 37,
		columnNumber: 10
	}, this);
}
export { DeploymentsPage as component };
