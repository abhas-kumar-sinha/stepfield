import { __toESM } from "../_runtime.mjs";
import { useMutation } from "../_libs/tanstack__react-query3.mjs";
import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { useQueryClient } from "../_libs/tanstack__react-query2.mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_react } from "../_libs/react.mjs";
import { EmptyState, PageHeader, StatusPill, TableSkeleton, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { CONSOLE_CONFIG, authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/mcp-BPSvNz7C.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/mcp.tsx?tsr-split=component";
function McpPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const queryClient = useQueryClient();
	const [copied, setCopied] = import_react.useState(false);
	const policies = useQuery({
		queryKey: ["policies", orgId],
		queryFn: () => api.listPolicies(orgId),
		enabled: Boolean(session?.user)
	});
	const toggleReadTools = useMutation({
		mutationFn: (args) => api.updatePolicy(args.id, { allowReadTools: args.allowReadTools }, orgId),
		onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["policies"] })
	});
	const claudeConfig = JSON.stringify({ mcpServers: { stepfield: {
		type: "http",
		url: CONSOLE_CONFIG.mcpUrl
	} } }, null, 2);
	async function copyConfig() {
		await navigator.clipboard.writeText(claudeConfig);
		setCopied(true);
		setTimeout(() => setCopied(false), 1800);
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
				title: "Remote MCP & Policies",
				description: "Connect Claude Code, OpenAI Codex, or Cursor over OAuth 2.1 + CIMD. Mutating tools can only submit proposals to your Approval Queue."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("section", {
				className: "rounded-xl border border-border bg-card p-5",
				children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
						className: "text-sm font-medium text-foreground",
						children: "Endpoint"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 50,
						columnNumber: 13
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
						className: "mt-1 font-mono text-xs text-accent-ink",
						children: CONSOLE_CONFIG.mcpUrl
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 51,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 11
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
						type: "button",
						onClick: () => void copyConfig(),
						className: `${secondaryButtonClass} h-8 text-xs`,
						children: [copied ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Check, { className: "size-3.5 text-status-ok" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 56,
							columnNumber: 23
						}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Copy, { className: "size-3.5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 56,
							columnNumber: 71
						}, this), copied ? "Copied" : "Copy config"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 55,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 9
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("pre", {
					className: "mt-4 overflow-x-auto rounded-lg border border-border bg-muted p-3.5 font-mono text-xs text-foreground",
					children: claudeConfig
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 61,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 47,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("section", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
				className: "mb-3 text-sm font-medium text-foreground",
				children: "Workspace agent policies"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 67,
				columnNumber: 9
			}, this), policies.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 3 }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 68,
				columnNumber: 31
			}, this) : (policies.data?.items ?? []).length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
				title: "No agent policy found",
				description: "Every newly created workspace automatically seeds a read-first agent policy."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 68,
				columnNumber: 104
			}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "divide-y divide-border overflow-hidden rounded-xl border border-border bg-card",
				children: (policies.data?.items ?? []).map((policy) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "flex flex-wrap items-center justify-between gap-4 p-4",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "text-sm font-medium text-foreground",
							children: policy.name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 72,
							columnNumber: 21
						}, this), policy.isDefault ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, {
							status: "active",
							label: "default"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 73,
							columnNumber: 41
						}, this) : null]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 71,
						columnNumber: 19
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
						className: "mt-1 font-mono text-xs text-muted-foreground",
						children: ["Scopes: ", policy.allowedScopes.join(", ") || "none"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 75,
						columnNumber: 19
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 70,
						columnNumber: 17
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "flex items-center gap-3 text-xs",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "text-muted-foreground",
							children: ["Mutations require approval: ", policy.requireApprovalForMutations ? "On" : "Off"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 80,
							columnNumber: 19
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
							type: "button",
							onClick: () => toggleReadTools.mutate({
								id: policy.id,
								allowReadTools: !policy.allowReadTools
							}),
							className: `${secondaryButtonClass} h-8 text-xs`,
							children: ["Read tools: ", policy.allowReadTools ? "Enabled" : "Paused"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 83,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 79,
						columnNumber: 17
					}, this)]
				}, policy.id, true, {
					fileName: _jsxFileName,
					lineNumber: 69,
					columnNumber: 57
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 68,
				columnNumber: 242
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 66,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 44,
		columnNumber: 10
	}, this);
}
export { McpPage as component };
