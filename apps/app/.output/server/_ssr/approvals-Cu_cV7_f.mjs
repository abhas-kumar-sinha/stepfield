import { __toESM } from "../_runtime.mjs";
import { useMutation } from "../_libs/tanstack__react-query3.mjs";
import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { useQueryClient } from "../_libs/tanstack__react-query2.mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_react } from "../_libs/react.mjs";
import { EmptyState, PageHeader, StatusPill, TableSkeleton, formatRelative, primaryButtonClass, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/approvals-Cu_cV7_f.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/approvals.tsx?tsr-split=component";
function ApprovalsPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const queryClient = useQueryClient();
	const [message, setMessage] = import_react.useState("");
	const approvals = useQuery({
		queryKey: ["approvals", orgId],
		queryFn: () => api.listApprovals(orgId),
		enabled: Boolean(session?.user)
	});
	const decide = useMutation({
		mutationFn: (args) => api.decideApproval(args.id, { decision: args.decision }, orgId),
		onSuccess: (res) => {
			setMessage(res.execution ? res.execution.summary : `Approval marked ${res.approval.status}.`);
			queryClient.invalidateQueries({ queryKey: ["approvals"] });
			queryClient.invalidateQueries({ queryKey: ["overview"] });
			queryClient.invalidateQueries({ queryKey: ["audit"] });
		}
	});
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [
		/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
			title: "Approval Queue",
			description: "Human-in-the-loop gate for every mutating action proposed by AI coding agents or teammates."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 40,
			columnNumber: 7
		}, this),
		message ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "mb-4 rounded-xl border border-border bg-card px-4 py-2.5 text-xs text-foreground",
			children: message
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 42,
			columnNumber: 18
		}, this) : null,
		approvals.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 5 }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 30
		}, this) : (approvals.data?.items ?? []).length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
			title: "Queue is empty",
			description: "When Claude Code, Codex, Cursor, or a teammate proposes a rollback or env change, it pauses here for named human sign-off."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 104
		}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "divide-y divide-border overflow-hidden rounded-xl border border-border bg-card",
			children: (approvals.data?.items ?? []).map((item) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "space-y-3 p-4",
				children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, { status: item.status }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 51,
									columnNumber: 21
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "font-mono text-xs text-accent-ink",
									children: item.action
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 52,
									columnNumber: 21
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "text-xs text-muted-foreground",
									children: [
										"by ",
										item.requestedByActorType,
										" · ",
										formatRelative(item.createdAt)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 53,
									columnNumber: 21
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 50,
							columnNumber: 19
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
							className: "mt-1.5 text-sm font-medium text-foreground",
							children: item.targetSummary
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 57,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 17
					}, this), item.status === "pending" ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "flex shrink-0 items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
							type: "button",
							disabled: decide.isPending,
							onClick: () => decide.mutate({
								id: item.id,
								decision: "reject"
							}),
							className: `${secondaryButtonClass} h-8 text-xs`,
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.X, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 67,
								columnNumber: 23
							}, this), "Reject"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 63,
							columnNumber: 21
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
							type: "button",
							disabled: decide.isPending,
							onClick: () => decide.mutate({
								id: item.id,
								decision: "approve"
							}),
							className: `${primaryButtonClass} h-8 text-xs`,
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Check, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 74,
								columnNumber: 23
							}, this), "Approve & execute"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 70,
							columnNumber: 21
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 62,
						columnNumber: 46
					}, this) : null]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 15
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("pre", {
					className: "overflow-x-auto rounded-lg border border-border bg-muted/60 p-3 font-mono text-xs text-muted-foreground",
					children: JSON.stringify(item.payload, null, 2)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 80,
					columnNumber: 15
				}, this)]
			}, item.id, true, {
				fileName: _jsxFileName,
				lineNumber: 47,
				columnNumber: 54
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 281
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 39,
		columnNumber: 10
	}, this);
}
export { ApprovalsPage as component };
