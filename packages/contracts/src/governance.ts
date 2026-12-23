import { z } from "zod";

export const AgentPolicySchema = z.object({
  id: z.string(),
  organizationId: z.string(),
  name: z.string(),
  isDefault: z.boolean(),
  allowReadTools: z.boolean(),
  requireApprovalForMutations: z.boolean(),
  allowedScopes: z.array(z.string()),
  rules: z.record(z.string(), z.unknown()),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type AgentPolicy = z.infer<typeof AgentPolicySchema>;

export const UpdateAgentPolicySchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  allowReadTools: z.boolean().optional(),
  requireApprovalForMutations: z.boolean().optional(),
  allowedScopes: z.array(z.string().trim().min(1)).optional(),
  rules: z.record(z.string(), z.unknown()).optional(),
});
export type UpdateAgentPolicyInput = z.infer<typeof UpdateAgentPolicySchema>;

export const ApprovalStatusSchema = z.enum([
  "pending",
  "approved",
  "rejected",
  "expired",
  "executed",
]);
export type ApprovalStatus = z.infer<typeof ApprovalStatusSchema>;

export const ApprovalRequestSchema = z.object({
  id: z.string(),
  organizationId: z.string(),
  projectId: z.string().nullable(),
  requestedByActorType: z.enum(["agent", "user", "api_key"]),
  requestedByActorId: z.string(),
  action: z.string(),
  targetSummary: z.string(),
  payload: z.record(z.string(), z.unknown()),
  status: ApprovalStatusSchema,
  decidedByUserId: z.string().nullable(),
  decisionReason: z.string().nullable(),
  decidedAt: z.string().nullable(),
  expiresAt: z.string(),
  createdAt: z.string(),
});
export type ApprovalRequest = z.infer<typeof ApprovalRequestSchema>;

export const CreateApprovalRequestSchema = z.object({
  projectId: z.string().optional(),
  action: z.enum([
    "deployment:rollback",
    "deployment:execute",
    "env:update",
  ]),
  targetSummary: z.string().trim().min(3).max(240),
  payload: z.record(z.string(), z.unknown()).default({}),
  expiresInMinutes: z.number().int().min(5).max(1440).default(60),
});
export type CreateApprovalRequestInput = z.infer<typeof CreateApprovalRequestSchema>;

export const DecideApprovalSchema = z.object({
  decision: z.enum(["approve", "reject"]),
  reason: z.string().trim().max(500).optional(),
});
export type DecideApprovalInput = z.infer<typeof DecideApprovalSchema>;

export const AuditEventSchema = z.object({
  id: z.string(),
  organizationId: z.string().nullable(),
  actorUserId: z.string().nullable(),
  actorType: z.enum(["user", "agent", "api_key", "system"]),
  actorId: z.string().nullable(),
  action: z.string(),
  resourceType: z.string(),
  resourceId: z.string().nullable(),
  requestId: z.string().nullable(),
  metadata: z.record(z.string(), z.unknown()),
  createdAt: z.string(),
});
export type AuditEvent = z.infer<typeof AuditEventSchema>;
