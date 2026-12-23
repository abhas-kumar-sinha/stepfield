import { useQuery } from "../_libs/tanstack__react-query.mjs";
import { Link } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { EmptyState, PageHeader, StatusPill, TableSkeleton, formatRelative, primaryButtonClass, secondaryButtonClass } from "./ui-r7DrRq8K.mjs";
import { api } from "./api-JN5itU6y.mjs";
import { authClient } from "./router-R3FQ48pc.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BHo5za07.js
var import_lucide_react = require_lucide_react();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/routes/index.tsx?tsr-split=component";
function OverviewPage() {
	const { data: session } = authClient.useSession();
	const orgId = session?.session?.activeOrganizationId ?? void 0;
	const overview = useQuery({
		queryKey: ["overview", orgId],
		queryFn: () => api.getOverview(orgId),
		enabled: Boolean(session?.user)
	});
	if (!session?.user) return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "py-12",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
			title: "Sign in to open your workspace",
			description: "Connect GitHub, Vercel, and Cloudflare DNS-only without migrating hosting. Approve or reject AI agent proposals with full audit trails.",
			action: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
				to: "/sign-in",
				className: primaryButtonClass,
				children: ["Sign in", /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.ArrowRight, { className: "size-4" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 218
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 12
	}, this);
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(PageHeader, {
		title: "Overview",
		description: "Live release status, connected services, and pending human approvals for your active workspace.",
		actions: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
			to: "/connections",
			className: secondaryButtonClass,
			children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Plug, { className: "size-4" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 13
			}, this), "Connect provider"]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 155
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 7
	}, this), overview.isLoading ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(TableSkeleton, { rows: 6 }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 29
	}, this) : overview.error ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
		title: "Could not load workspace overview",
		description: overview.error instanceof Error ? overview.error.message : "API unavailable."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 75
	}, this) : overview.data ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "space-y-6",
		children: [
			overview.data.pendingApprovalsCount > 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-status-warn/30 bg-status-warn/8 px-4 py-3 text-sm",
				children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "flex items-center gap-2.5 text-foreground",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.ShieldAlert, { className: "size-4 text-status-warn" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 17
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { children: [
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("strong", {
							className: "font-medium tabular-nums",
							children: overview.data.pendingApprovalsCount
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 36,
							columnNumber: 19
						}, this),
						" ",
						"pending production approval",
						overview.data.pendingApprovalsCount === 1 ? "" : "s",
						" waiting for review."
					] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 35,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 15
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
					to: "/approvals",
					className: "text-xs font-medium text-accent hover:text-accent-hover",
					children: "Review queue →"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 43,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 54
			}, this) : null,
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "overflow-hidden rounded-xl border border-border bg-card",
				children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("dl", {
					className: "grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-3 sm:divide-y-0 lg:grid-cols-6",
					children: [
						{
							label: "Connections",
							value: overview.data.counts.connections
						},
						{
							label: "Services",
							value: overview.data.counts.services
						},
						{
							label: "Deploys (24h)",
							value: overview.data.counts.deployments24h
						},
						{
							label: "Open incidents",
							value: overview.data.counts.openIncidents
						},
						{
							label: "Pending approvals",
							value: overview.data.counts.pendingApprovals
						},
						{
							label: "Projects",
							value: overview.data.counts.projects
						}
					].map((stat) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "px-4 py-3.5",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("dt", {
							className: "text-xs text-muted-foreground",
							children: stat.label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 69,
							columnNumber: 19
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("dd", {
							className: "mt-1 font-mono text-lg font-medium tabular-nums text-foreground",
							children: stat.value
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 70,
							columnNumber: 19
						}, this)]
					}, stat.label, true, {
						fileName: _jsxFileName,
						lineNumber: 68,
						columnNumber: 26
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 49,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
				children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("section", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
						className: "text-sm font-medium text-foreground",
						children: "Recent deployments"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 80,
						columnNumber: 17
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
						to: "/deployments",
						className: "text-xs text-muted-foreground hover:text-foreground",
						children: "View all"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 81,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 79,
					columnNumber: 15
				}, this), overview.data.recentDeployments.length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
					title: "No deployments synced yet",
					description: "Connect GitHub or Vercel to stream live releases tied to commit SHAs.",
					action: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
						to: "/connections",
						className: primaryButtonClass,
						children: "Add connection"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 85,
						columnNumber: 201
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 85,
					columnNumber: 63
				}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "overflow-x-auto rounded-xl border border-border bg-card",
					children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("table", {
						className: "w-full text-left text-sm",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("thead", {
							className: "border-b border-border text-xs text-muted-foreground",
							children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tr", { children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
									className: "px-4 py-2.5 font-medium",
									children: "Release"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 91,
									columnNumber: 25
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
									className: "px-4 py-2.5 font-medium",
									children: "Provider"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 92,
									columnNumber: 25
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
									className: "px-4 py-2.5 font-medium",
									children: "Status"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 93,
									columnNumber: 25
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("th", {
									className: "px-4 py-2.5 text-right font-medium",
									children: "When"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 94,
									columnNumber: 25
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 90,
								columnNumber: 23
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 89,
							columnNumber: 21
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tbody", {
							className: "divide-y divide-border/70",
							children: overview.data.recentDeployments.map((dep) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("tr", {
								className: "hover:bg-surface/60",
								children: [
									/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
										className: "max-w-70 truncate px-4 py-2.5",
										children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
											className: "font-mono text-xs text-accent-ink",
											children: dep.commitSha?.slice(0, 7) ?? dep.externalDeploymentId.slice(0, 8)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 100,
											columnNumber: 29
										}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
											className: "ml-2 text-foreground",
											children: dep.commitMessage ?? dep.environment
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 103,
											columnNumber: 29
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 99,
										columnNumber: 27
									}, this),
									/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
										className: "px-4 py-2.5 text-xs text-muted-foreground",
										children: dep.provider
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 107,
										columnNumber: 27
									}, this),
									/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
										className: "px-4 py-2.5",
										children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, { status: dep.status }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 111,
											columnNumber: 29
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 110,
										columnNumber: 27
									}, this),
									/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("td", {
										className: "px-4 py-2.5 text-right font-mono text-xs tabular-nums text-muted-foreground",
										children: formatRelative(dep.startedAt)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 113,
										columnNumber: 27
									}, this)
								]
							}, dep.id, true, {
								fileName: _jsxFileName,
								lineNumber: 98,
								columnNumber: 67
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 97,
							columnNumber: 21
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 88,
						columnNumber: 19
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 87,
					columnNumber: 35
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 78,
					columnNumber: 13
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("section", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h2", {
						className: "text-sm font-medium text-foreground",
						children: "Open incidents"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 124,
						columnNumber: 17
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
						to: "/incidents",
						className: "text-xs text-muted-foreground hover:text-foreground",
						children: "View all"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 125,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 123,
					columnNumber: 15
				}, this), overview.data.openIncidents.length === 0 ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(EmptyState, {
					title: "All clear",
					description: "No unresolved production incidents detected by the sentinel."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 129,
					columnNumber: 59
				}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("ul", {
					className: "divide-y divide-border overflow-hidden rounded-xl border border-border bg-card",
					children: overview.data.openIncidents.map((inc) => /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("li", {
						className: "p-4",
						children: [
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
									className: "text-sm font-medium text-foreground",
									children: inc.title
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 132,
									columnNumber: 25
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StatusPill, { status: inc.severity }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 133,
									columnNumber: 25
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 131,
								columnNumber: 23
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
								className: "mt-1 text-xs leading-relaxed text-muted-foreground",
								children: inc.summary
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 135,
								columnNumber: 23
							}, this),
							/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
								className: "mt-2 flex items-center gap-3 font-mono text-xs text-muted-foreground",
								children: [inc.rootCauseCommitSha ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "text-accent-ink",
									children: ["commit ", inc.rootCauseCommitSha.slice(0, 7)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 139,
									columnNumber: 51
								}, this) : null, /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { children: formatRelative(inc.detectedAt) }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 142,
									columnNumber: 25
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 138,
								columnNumber: 23
							}, this)
						]
					}, inc.id, true, {
						fileName: _jsxFileName,
						lineNumber: 130,
						columnNumber: 59
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 129,
					columnNumber: 169
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 122,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 77,
				columnNumber: 11
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 242
	}, this) : null] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 10
	}, this);
}
export { OverviewPage as component };
