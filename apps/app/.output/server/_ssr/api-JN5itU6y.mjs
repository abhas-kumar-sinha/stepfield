import { CONSOLE_CONFIG } from "./router-R3FQ48pc.mjs";
// node_modules/.nitro/vite/services/ssr/assets/api-JN5itU6y.js
var ApiClientError = class extends Error {
	status;
	code;
	constructor(status, code, message) {
		super(message);
		this.status = status;
		this.code = code;
		this.name = "ApiClientError";
	}
};
async function apiRequest(path, init = {}, organizationId) {
	const headers = new Headers(init.headers);
	if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
	if (organizationId) headers.set("x-organization-id", organizationId);
	const res = await fetch(`${CONSOLE_CONFIG.apiUrl}${path}`, {
		...init,
		headers,
		credentials: "include"
	});
	if (!res.ok) {
		const body = await res.json().catch(() => null);
		const errCode = typeof body?.error === "object" && body.error?.code ? body.error.code : typeof body?.error === "string" ? body.error : "request_failed";
		const errMessage = typeof body?.error === "object" && body.error?.message ? body.error.message : `API request failed (${res.status})`;
		throw new ApiClientError(res.status, errCode, errMessage);
	}
	return await res.json();
}
var api = {
	getOverview: (orgId) => apiRequest("/api/v1/overview", {}, orgId),
	listProjects: (orgId) => apiRequest("/api/v1/projects", {}, orgId),
	createProject: (input, orgId) => apiRequest("/api/v1/projects", {
		method: "POST",
		body: JSON.stringify(input)
	}, orgId),
	getCatalog: (orgId) => apiRequest("/api/v1/connections/catalog", {}, orgId),
	listConnections: (orgId) => apiRequest("/api/v1/connections", {}, orgId),
	createConnection: (input, orgId) => apiRequest("/api/v1/connections", {
		method: "POST",
		body: JSON.stringify(input)
	}, orgId),
	syncConnection: (id, orgId) => apiRequest(`/api/v1/connections/${encodeURIComponent(id)}/sync`, { method: "POST" }, orgId),
	deleteConnection: (id, orgId) => apiRequest(`/api/v1/connections/${encodeURIComponent(id)}`, { method: "DELETE" }, orgId),
	listServices: (orgId) => apiRequest("/api/v1/services", {}, orgId),
	getTopology: (orgId) => apiRequest("/api/v1/topology", {}, orgId),
	listDeployments: (orgId) => apiRequest("/api/v1/deployments?limit=100", {}, orgId),
	listIncidents: (orgId) => apiRequest("/api/v1/incidents", {}, orgId),
	updateIncident: (id, input, orgId) => apiRequest(`/api/v1/incidents/${encodeURIComponent(id)}`, {
		method: "PATCH",
		body: JSON.stringify(input)
	}, orgId),
	listLogs: (orgId) => apiRequest("/api/v1/logs?limit=100", {}, orgId),
	listSpend: (orgId) => apiRequest("/api/v1/spend", {}, orgId),
	listPolicies: (orgId) => apiRequest("/api/v1/policies", {}, orgId),
	updatePolicy: (id, input, orgId) => apiRequest(`/api/v1/policies/${encodeURIComponent(id)}`, {
		method: "PATCH",
		body: JSON.stringify(input)
	}, orgId),
	listApprovals: (orgId, status) => apiRequest(status ? `/api/v1/approvals?status=${encodeURIComponent(status)}` : "/api/v1/approvals", {}, orgId),
	createApproval: (input, orgId) => apiRequest("/api/v1/approvals", {
		method: "POST",
		body: JSON.stringify(input)
	}, orgId),
	decideApproval: (id, input, orgId) => apiRequest(`/api/v1/approvals/${encodeURIComponent(id)}/decide`, {
		method: "POST",
		body: JSON.stringify(input)
	}, orgId),
	listAuditEvents: (orgId) => apiRequest("/api/v1/audit-events?limit=150", {}, orgId)
};
export { api };
