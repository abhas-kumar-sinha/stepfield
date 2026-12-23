import { Inngest } from "inngest";
import { serve as serveInngest } from "inngest/hono";
import type { ApiServices } from "../context";
import { executeApprovedAction, syncConnection } from "./processor";

export function createStepfieldInngest(
  api: ApiServices,
  eventKey?: string,
  signingKey?: string,
) {
  const client = new Inngest({
    id: "stepfield-control-plane",
    ...(eventKey ? { eventKey } : {}),
  });

  const syncConnectionFn = client.createFunction(
    {
      id: "sync-provider-connection",
      retries: 3,
      triggers: [{ event: "stepfield/connection.sync" }],
    },
    async ({ event, step }) => {
      const data = event.data as { organizationId: string; connectionId: string };
      return await step.run("sync-connection", () =>
        syncConnection(api, data.organizationId, data.connectionId),
      );
    },
  );

  const executeApprovalFn = client.createFunction(
    {
      id: "execute-approved-action",
      retries: 2,
      triggers: [{ event: "stepfield/approval.execute" }],
    },
    async ({ event, step }) => {
      const data = event.data as { approvalId: string; approverUserId: string };
      return await step.run("execute-action", () =>
        executeApprovedAction(api, data.approvalId, data.approverUserId),
      );
    },
  );

  const handler = serveInngest({
    client,
    functions: [syncConnectionFn, executeApprovalFn],
    ...(signingKey ? { signingKey } : {}),
  });

  return { client, handler };
}
