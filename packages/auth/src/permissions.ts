import { createAccessControl } from "better-auth/plugins/access";
import {
  adminAc as platformAdminRole,
  defaultStatements as platformDefaultStatements,
  userAc as platformUserRole,
} from "better-auth/plugins/admin/access";
import {
  adminAc,
  defaultStatements,
  memberAc,
  ownerAc,
} from "better-auth/plugins/organization/access";

/**
 * Stepfield organization RBAC statement.
 *
 * Uses `as const` so Better Auth infers exact resource/action unions end-to-end.
 * Note: mutating production actions (deploys, rollbacks, env changes) are governed
 * through `approval` records rather than silent direct execution by AI agents.
 */
export const statement = {
  ...defaultStatements,
  project: ["read", "create", "update", "delete"],
  connection: ["read", "create", "update", "delete"],
  deployment: ["read", "propose", "execute", "rollback"],
  env: ["read", "propose", "update"],
  spend: ["read"],
  policy: ["read", "update"],
  approval: ["read", "propose", "decide"],
  agent: ["read", "manage", "revoke"],
  auditLog: ["read", "export"],
  apiKey: ["read", "create", "update", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const viewer = ac.newRole({
  project: ["read"],
  connection: ["read"],
  deployment: ["read"],
  spend: ["read"],
  policy: ["read"],
  approval: ["read"],
  agent: ["read"],
  auditLog: ["read"],
});

export const operator = ac.newRole({
  ...memberAc.statements,
  project: ["read", "create", "update"],
  connection: ["read"],
  deployment: ["read", "propose"],
  env: ["read", "propose"],
  spend: ["read"],
  policy: ["read"],
  approval: ["read", "propose"],
  agent: ["read"],
  auditLog: ["read"],
  apiKey: ["read"],
});

/**
 * Maps Better Auth's built-in `member` role name to Stepfield operator rights
 * so existing SDK calls referencing `"member"` follow least-privilege defaults.
 */
export const member = operator;

export const admin = ac.newRole({
  ...adminAc.statements,
  project: ["read", "create", "update", "delete"],
  connection: ["read", "create", "update", "delete"],
  deployment: ["read", "propose", "execute", "rollback"],
  env: ["read", "propose", "update"],
  spend: ["read"],
  policy: ["read", "update"],
  approval: ["read", "propose", "decide"],
  agent: ["read", "manage", "revoke"],
  auditLog: ["read", "export"],
  apiKey: ["read", "create", "update", "delete"],
});

export const owner = ac.newRole({
  ...ownerAc.statements,
  project: ["read", "create", "update", "delete"],
  connection: ["read", "create", "update", "delete"],
  deployment: ["read", "propose", "execute", "rollback"],
  env: ["read", "propose", "update"],
  spend: ["read"],
  policy: ["read", "update"],
  approval: ["read", "propose", "decide"],
  agent: ["read", "manage", "revoke"],
  auditLog: ["read", "export"],
  apiKey: ["read", "create", "update", "delete"],
});

export const roles = {
  owner,
  admin,
  operator,
  member,
  viewer,
} as const;

export type StepfieldOrgRole = keyof typeof roles;

/**
 * Platform-level access control for Better Auth `admin()` plugin.
 * Distinct from org-scoped `admin` so org administrators can never invoke
 * cross-tenant operator endpoints.
 */
export const platformAc = createAccessControl(platformDefaultStatements);

export const platformRoles = {
  platform_admin: platformAc.newRole(platformAdminRole.statements),
  user: platformAc.newRole(platformUserRole.statements),
} as const;

export type StepfieldPlatformRole = keyof typeof platformRoles;
