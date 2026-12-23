import { __toESM } from "../_runtime.mjs";
import { useMutation } from "../_libs/tanstack__react-query3.mjs";
import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { useQueryClient } from "../_libs/tanstack__react-query2.mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_react } from "../_libs/react.mjs";
import { EmptyState, PageHeader, StatusPill, TableSkeleton, formatRelative, inputClass, primaryButtonClass, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/connections-YtA582_q.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var PROVIDER_CATALOG = [
	{
		id: "github",
		name: "GitHub",
		category: "source",
		status: "live",
		authKind: "github_app",
		leastPrivilegeScopes: [
			"contents:read",
			"deployments:read",
			"actions:read",
			"checks:read"
		],
		tokenLabel: "GitHub fine-grained token or installation token",
		tokenHint: "Read-only repository, deployment, and Actions run scopes.",
		supportsWebhookSecret: true,
		note: "Links every deploy, error spike, and rollback proposal back to exact commit SHAs."
	},
	{
		id: "vercel",
		name: "Vercel",
		category: "hosting",
		status: "live",
		authKind: "token",
		leastPrivilegeScopes: [
			"projects:read",
			"deployments:read",
			"logs:read",
			"deployments:rollback (approval-gated)"
		],
		tokenLabel: "Vercel access token",
		tokenHint: "Scoped to the team or personal account hosting your projects.",
		supportsTeamId: true,
		supportsWebhookSecret: true,
		note: "Syncs projects, preview/prod deployments, runtime build events, and approved rollbacks."
	},
	{
		id: "cloudflare_dns",
		name: "Cloudflare DNS",
		category: "dns",
		status: "live",
		authKind: "token",
		leastPrivilegeScopes: ["Zone:DNS:Read", "Zone:Zone:Read"],
		tokenLabel: "Cloudflare DNS-only API token",
		tokenHint: "Strictly Zone DNS Read only. Never request Workers, R2, or Billing scopes.",
		note: "Monitors A, AAAA, CNAME, TXT records and SSL drift — strictly DNS management only."
	},
	{
		id: "render",
		name: "Render",
		category: "hosting",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: [
			"services:read",
			"deploys:read",
			"logs:read"
		],
		tokenLabel: "Render API key",
		tokenHint: "Batch 2 connector rollout.",
		note: "Service health, deploy timelines, and rollback triggers."
	},
	{
		id: "railway",
		name: "Railway",
		category: "hosting",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: [
			"project:read",
			"deployment:read",
			"logs:read"
		],
		tokenLabel: "Railway API token",
		tokenHint: "Batch 2 connector rollout.",
		note: "Project topology, builds, and environment diff parity."
	},
	{
		id: "fly",
		name: "Fly.io",
		category: "hosting",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: [
			"apps:read",
			"machines:read",
			"logs:read"
		],
		tokenLabel: "Fly.io deploy/read token",
		tokenHint: "Batch 2 connector rollout.",
		note: "Machines status, regional placement, and release tracking."
	},
	{
		id: "netlify",
		name: "Netlify",
		category: "hosting",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["sites:read", "deploys:read"],
		tokenLabel: "Netlify personal access token",
		tokenHint: "Batch 2 connector rollout.",
		note: "Frontend site builds, deploy previews, and domain checks."
	},
	{
		id: "supabase",
		name: "Supabase",
		category: "data",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["projects:read", "logs:read"],
		tokenLabel: "Supabase management token",
		tokenHint: "Batch 3 connector rollout.",
		note: "Postgres health, connection pressure, and branch status."
	},
	{
		id: "neon",
		name: "Neon",
		category: "data",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: [
			"projects:read",
			"branches:read",
			"metrics:read"
		],
		tokenLabel: "Neon API key",
		tokenHint: "Batch 3 connector rollout.",
		note: "Serverless Postgres branches, compute usage, and latency."
	},
	{
		id: "upstash",
		name: "Upstash",
		category: "data",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["redis:read", "metrics:read"],
		tokenLabel: "Upstash management API key",
		tokenHint: "Batch 3 connector rollout.",
		note: "Redis throughput, evictions, and memory headroom."
	},
	{
		id: "inngest",
		name: "Inngest",
		category: "jobs",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["runs:read", "events:read"],
		tokenLabel: "Inngest API key",
		tokenHint: "Batch 3 connector rollout.",
		note: "Durable function runs, retries, and queue backlog visibility."
	},
	{
		id: "trigger_dev",
		name: "Trigger.dev",
		category: "jobs",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["runs:read", "tasks:read"],
		tokenLabel: "Trigger.dev secret key",
		tokenHint: "Batch 3 connector rollout.",
		note: "Background task failures correlated to active releases."
	},
	{
		id: "sentry",
		name: "Sentry",
		category: "observability",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: [
			"project:read",
			"event:read",
			"org:read"
		],
		tokenLabel: "Sentry auth token",
		tokenHint: "Batch 4 connector rollout.",
		note: "Error spikes and regressions tied to commit SHAs."
	},
	{
		id: "better_stack",
		name: "Better Stack",
		category: "observability",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["monitors:read", "incidents:read"],
		tokenLabel: "Better Stack API token",
		tokenHint: "Batch 4 connector rollout.",
		note: "Uptime monitors, TLS expiry alerts, and incident sync."
	},
	{
		id: "posthog",
		name: "PostHog",
		category: "analytics",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["query:read", "event_definitions:read"],
		tokenLabel: "PostHog personal API key",
		tokenHint: "Batch 4 connector rollout.",
		note: "Product traffic spikes correlated with spend and error rates."
	},
	{
		id: "google_analytics",
		name: "Google Analytics",
		category: "analytics",
		status: "planned",
		authKind: "oauth",
		leastPrivilegeScopes: ["analytics.readonly"],
		tokenLabel: "Google Analytics read-only credential",
		tokenHint: "Batch 4 connector rollout.",
		note: "Traffic trend correlation across release windows."
	},
	{
		id: "vercel_analytics",
		name: "Vercel Analytics",
		category: "analytics",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["analytics:read"],
		tokenLabel: "Vercel Analytics token",
		tokenHint: "Batch 4 connector rollout.",
		note: "Core Web Vitals and traffic deltas tied to frontend deploys."
	},
	{
		id: "resend",
		name: "Resend",
		category: "email",
		status: "planned",
		authKind: "token",
		leastPrivilegeScopes: ["domains:read", "emails:read"],
		tokenLabel: "Resend read-only API key",
		tokenHint: "Batch 4 connector rollout.",
		note: "Transactional email delivery health and bounce anomalies."
	}
];
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/connections.tsx?tsr-split=component";
function ConnectionsPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const queryClient = useQueryClient();
	const [selectedProvider, setSelectedProvider] = import_react.useState("github");
	const [displayName, setDisplayName] = import_react.useState("");
	const [token, setToken] = import_react.useState("");
	const [teamId, setTeamId] = import_react.useState("");
	const [webhookSecret, setWebhookSecret] = import_react.useState("");
	const [feedback, setFeedback] = import_react.useState(null);
	const connections = useQuery({
		queryKey: ["connections", orgId],
		queryFn: () => api.listConnections(orgId),
		enabled: Boolean(session?.user)
	});
	const activeCatalogEntry = PROVIDER_CATALOG.find((p) => p.id === selectedProvider);
	const createMutation = useMutation({
		mutationFn: () => api.createConnection({
			provider: selectedProvider,
			displayName: displayName.trim() || `${activeCatalogEntry.name} connection`,
			scopes: [...activeCatalogEntry.leastPrivilegeScopes],
			credentials: {
				token: token.trim(),
				...teamId.trim() ? { teamId: teamId.trim() } : {},
				...webhookSecret.trim() ? { webhookSecret: webhookSecret.trim() } : {}
			}
		}, orgId),
		onSuccess: (created) => {
			setToken("");
			setWebhookSecret("");
			setDisplayName("");
			setFeedback({
				kind: "ok",
				text: `Verified and encrypted ${created.displayName} (KEK v${created.kmsKeyVersion}). Initial sync started.`
			});
			queryClient.invalidateQueries({ queryKey: ["connections"] });
			queryClient.invalidateQueries({ queryKey: ["overview"] });
		},
		onError: (err) => {
			setFeedback({
				kind: "error",
				text: err instanceof Error ? err.message : "Could not save connection."
			});
		}
	});
	const syncMutation = useMutation({
		mutationFn: (id) => api.syncConnection(id, orgId),
		onSuccess: (res) => {
			setFeedback({
				kind: res.status === "error" ? "error" : "ok",
				text: res.message ?? `Synced ${res.servicesSynced} services and ${res.deploymentsSynced} deployments.`
			});
			queryClient.invalidateQueries({ queryKey: ["connections"] });
			queryClient.invalidateQueries({ queryKey: ["overview"] });
			queryClient.invalidateQueries({ queryKey: ["deployments"] });
			queryClient.invalidateQueries({ queryKey: ["topology"] });
		}
	});
	const deleteMutation = useMutation({
		mutationFn: (id) => api.deleteConnection(id, orgId),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["connections"] });
			queryClient.invalidateQueries({ queryKey: ["overview"] });
		}
	});
	function onSubmit(e) {
		e.preventDefault();
		setFeedback(null);
		createMutation.mutate();
	}
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
				title: "Connections",
				description: "Zero-migration provider credentials stored with AES-256-GCM envelope encryption. Secrets are never returned to browsers or MCP clients."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 104,
				columnNumber: 7
			}, this),
			feedback ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				role: feedback.kind === "error" ? "alert" : "status",
				className: `rounded-xl border px-4 py-2.5 text-xs ${feedback.kind === "error" ? "border-status-alert/35 bg-accent-soft text-accent-ink" : "border-status-ok/30 bg-status-ok/10 text-status-ok"}`,
				children: feedback.text
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 106,
				columnNumber: 19
			}, this) : null,
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]",
				children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
					onSubmit,
					className: "space-y-4 rounded-2xl border border-border bg-card p-5",
					children: [
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
							className: "text-sm font-medium text-foreground",
							children: "Add encrypted connection"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 112,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
								htmlFor: "provider",
								className: "mb-1.5 block text-xs font-medium text-foreground",
								children: "Provider"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 115,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("select", {
								id: "provider",
								value: selectedProvider,
								onChange: (e) => setSelectedProvider(e.target.value),
								className: inputClass,
								children: PROVIDER_CATALOG.filter((p) => p.status === "live").map((p) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("option", {
									value: p.id,
									children: p.name
								}, p.id, false, {
									fileName: _jsxFileName,
									lineNumber: 119,
									columnNumber: 75
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 118,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: activeCatalogEntry.note
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 123,
								columnNumber: 13
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 114,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
							htmlFor: "displayName",
							className: "mb-1.5 block text-xs font-medium text-foreground",
							children: "Display name"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 127,
							columnNumber: 13
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
							id: "displayName",
							value: displayName,
							onChange: (e) => setDisplayName(e.target.value),
							placeholder: `Production ${activeCatalogEntry.name}`,
							className: inputClass
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 130,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 126,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
								htmlFor: "token",
								className: "mb-1.5 block text-xs font-medium text-foreground",
								children: activeCatalogEntry.tokenLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 134,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
								id: "token",
								type: "password",
								required: true,
								minLength: 8,
								value: token,
								onChange: (e) => setToken(e.target.value),
								placeholder: "Paste scoped token…",
								className: `${inputClass} font-mono`
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 137,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: activeCatalogEntry.tokenHint
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 138,
								columnNumber: 13
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 133,
							columnNumber: 11
						}, this),
						activeCatalogEntry.supportsTeamId ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
							htmlFor: "teamId",
							className: "mb-1.5 block text-xs font-medium text-foreground",
							children: "Team ID (optional)"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 142,
							columnNumber: 15
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
							id: "teamId",
							value: teamId,
							onChange: (e) => setTeamId(e.target.value),
							placeholder: "team_...",
							className: `${inputClass} font-mono`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 145,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 141,
							columnNumber: 48
						}, this) : null,
						activeCatalogEntry.supportsWebhookSecret ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
							htmlFor: "whSecret",
							className: "mb-1.5 block text-xs font-medium text-foreground",
							children: "Webhook signing secret (optional)"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 149,
							columnNumber: 15
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
							id: "whSecret",
							type: "password",
							value: webhookSecret,
							onChange: (e) => setWebhookSecret(e.target.value),
							placeholder: "Used to verify HMAC webhooks",
							className: `${inputClass} font-mono`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 152,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 148,
							columnNumber: 55
						}, this) : null,
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
							type: "submit",
							disabled: createMutation.isPending,
							className: `${primaryButtonClass} w-full`,
							children: createMutation.isPending ? "Verifying & encrypting…" : "Verify & connect"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 155,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 111,
					columnNumber: 9
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("section", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
					className: "mb-3 text-sm font-medium text-foreground",
					children: "Active connections"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 161,
					columnNumber: 11
				}, this), connections.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 4 }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 162,
					columnNumber: 36
				}, this) : (connections.data?.items ?? []).length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
					title: "No providers connected",
					description: "Add GitHub, Vercel, or Cloudflare DNS-only on the left to start syncing live topology and deployments."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 162,
					columnNumber: 112
				}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "divide-y divide-border overflow-hidden rounded-xl border border-border bg-card",
					children: (connections.data?.items ?? []).map((conn) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "flex flex-wrap items-center justify-between gap-3 p-4",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "font-medium text-foreground text-sm",
									children: conn.displayName
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 166,
									columnNumber: 23
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, { status: conn.status }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 169,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 165,
								columnNumber: 21
							}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
								className: "mt-1 font-mono text-xs text-muted-foreground",
								children: [
									conn.provider,
									" · KEK v",
									conn.kmsKeyVersion,
									" · synced",
									" ",
									formatRelative(conn.lastSyncedAt)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 171,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 164,
							columnNumber: 19
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
								type: "button",
								disabled: syncMutation.isPending,
								onClick: () => syncMutation.mutate(conn.id),
								className: `${secondaryButtonClass} h-8 px-2.5 text-xs`,
								children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.RefreshCw, { className: "size-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 178,
									columnNumber: 23
								}, this), "Sync"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 177,
								columnNumber: 21
							}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
								type: "button",
								"aria-label": `Remove ${conn.displayName}`,
								onClick: () => deleteMutation.mutate(conn.id),
								className: `${secondaryButtonClass} h-8 px-2.5 text-xs text-accent-ink`,
								children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Trash2, { className: "size-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 182,
									columnNumber: 23
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 181,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 176,
							columnNumber: 19
						}, this)]
					}, conn.id, true, {
						fileName: _jsxFileName,
						lineNumber: 163,
						columnNumber: 60
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 162,
					columnNumber: 277
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 160,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 110,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("section", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
				className: "mb-3 text-sm font-medium text-foreground",
				children: "Full 18-provider connector catalog"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 191,
				columnNumber: 9
			}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
				children: PROVIDER_CATALOG.map((p) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "flex flex-col justify-between rounded-xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "text-sm font-medium text-foreground",
							children: p.name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 198,
							columnNumber: 19
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, {
							status: p.status === "live" ? "active" : "planned",
							label: p.status
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 199,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 197,
						columnNumber: 17
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
						className: "mt-1.5 text-xs leading-relaxed text-muted-foreground",
						children: p.note
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 201,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 196,
						columnNumber: 15
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
						className: "mt-3 font-mono text-xs text-muted-foreground",
						children: p.leastPrivilegeScopes.slice(0, 2).join(", ")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 203,
						columnNumber: 15
					}, this)]
				}, p.id, true, {
					fileName: _jsxFileName,
					lineNumber: 195,
					columnNumber: 38
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 194,
				columnNumber: 9
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 190,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 103,
		columnNumber: 10
	}, this);
}
export { ConnectionsPage as component };
