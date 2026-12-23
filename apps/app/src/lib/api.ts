import type {
  AgentPolicy,
  ApprovalRequest,
  AuditEvent,
  ConnectionSummary,
  CreateApprovalRequestInput,
  CreateConnectionInput,
  CreateProjectInput,
  DecideApprovalInput,
  Deployment,
  Incident,
  LogEntry,
  OverviewSummary,
  Project,
  Service,
  SpendSnapshot,
  TopologyResponse,
  UpdateAgentPolicyInput,
} from "@stepfield/contracts";
import type { ProviderCatalogEntry } from "@stepfield/connectors/catalog";
import { CONSOLE_CONFIG } from "./config";

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
  organizationId?: string,
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (organizationId) {
    headers.set("x-organization-id", organizationId);
  }

  const res = await fetch(`${CONSOLE_CONFIG.apiUrl}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as
      | { error?: { code?: string; message?: string } | string }
      | null;
    const errCode =
      typeof body?.error === "object" && body.error?.code
        ? body.error.code
        : typeof body?.error === "string"
          ? body.error
          : "request_failed";
    const errMessage =
      typeof body?.error === "object" && body.error?.message
        ? body.error.message
        : `API request failed (${res.status})`;
    throw new ApiClientError(res.status, errCode, errMessage);
  }

  return (await res.json()) as T;
}

export const api = {
  getOverview: (orgId?: string) =>
    apiRequest<OverviewSummary>("/api/v1/overview", {}, orgId),

  listProjects: (orgId?: string) =>
    apiRequest<{ items: Project[] }>("/api/v1/projects", {}, orgId),
  createProject: (input: CreateProjectInput, orgId?: string) =>
    apiRequest<Project>(
      "/api/v1/projects",
      { method: "POST", body: JSON.stringify(input) },
      orgId,
    ),

  getCatalog: (orgId?: string) =>
    apiRequest<{ items: ProviderCatalogEntry[] }>(
      "/api/v1/connections/catalog",
      {},
      orgId,
    ),
  listConnections: (orgId?: string) =>
    apiRequest<{ items: ConnectionSummary[] }>("/api/v1/connections", {}, orgId),
  createConnection: (input: CreateConnectionInput, orgId?: string) =>
    apiRequest<ConnectionSummary>(
      "/api/v1/connections",
      { method: "POST", body: JSON.stringify(input) },
      orgId,
    ),
  syncConnection: (id: string, orgId?: string) =>
    apiRequest<{ servicesSynced: number; deploymentsSynced: number; status: string; message?: string }>(
      `/api/v1/connections/${encodeURIComponent(id)}/sync`,
      { method: "POST" },
      orgId,
    ),
  deleteConnection: (id: string, orgId?: string) =>
    apiRequest<{ ok: boolean }>(
      `/api/v1/connections/${encodeURIComponent(id)}`,
      { method: "DELETE" },
      orgId,
    ),

  listServices: (orgId?: string) =>
    apiRequest<{ items: Service[] }>("/api/v1/services", {}, orgId),
  getTopology: (orgId?: string) =>
    apiRequest<TopologyResponse>("/api/v1/topology", {}, orgId),
  listDeployments: (orgId?: string) =>
    apiRequest<{ items: Deployment[] }>("/api/v1/deployments?limit=100", {}, orgId),
  listIncidents: (orgId?: string) =>
    apiRequest<{ items: Incident[] }>("/api/v1/incidents", {}, orgId),
  updateIncident: (
    id: string,
    input: { status: "open" | "investigating" | "resolved"; summary?: string },
    orgId?: string,
  ) =>
    apiRequest<Incident>(
      `/api/v1/incidents/${encodeURIComponent(id)}`,
      { method: "PATCH", body: JSON.stringify(input) },
      orgId,
    ),
  listLogs: (orgId?: string) =>
    apiRequest<{ items: LogEntry[] }>("/api/v1/logs?limit=100", {}, orgId),
  listSpend: (orgId?: string) =>
    apiRequest<{ items: SpendSnapshot[] }>("/api/v1/spend", {}, orgId),

  listPolicies: (orgId?: string) =>
    apiRequest<{ items: AgentPolicy[] }>("/api/v1/policies", {}, orgId),
  updatePolicy: (id: string, input: UpdateAgentPolicyInput, orgId?: string) =>
    apiRequest<AgentPolicy>(
      `/api/v1/policies/${encodeURIComponent(id)}`,
      { method: "PATCH", body: JSON.stringify(input) },
      orgId,
    ),

  listApprovals: (orgId?: string, status?: string) =>
    apiRequest<{ items: ApprovalRequest[] }>(
      status ? `/api/v1/approvals?status=${encodeURIComponent(status)}` : "/api/v1/approvals",
      {},
      orgId,
    ),
  createApproval: (input: CreateApprovalRequestInput, orgId?: string) =>
    apiRequest<ApprovalRequest>(
      "/api/v1/approvals",
      { method: "POST", body: JSON.stringify(input) },
      orgId,
    ),
  decideApproval: (id: string, input: DecideApprovalInput, orgId?: string) =>
    apiRequest<{ approval: ApprovalRequest; execution: { ok: boolean; summary: string } | null }>(
      `/api/v1/approvals/${encodeURIComponent(id)}/decide`,
      { method: "POST", body: JSON.stringify(input) },
      orgId,
    ),

  listAuditEvents: (orgId?: string) =>
    apiRequest<{ items: AuditEvent[] }>("/api/v1/audit-events?limit=150", {}, orgId),
};
