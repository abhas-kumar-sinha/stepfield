import { Hono } from "hono";
import { streamSSE } from "hono/streaming";
import type { ApiEnvVariables, ApiServices } from "../context";
import { makeStreamEvent } from "../events";
import { requireOrgAuth } from "../middleware/auth";

export function createStreamRouter(api: ApiServices) {
  const router = new Hono<{ Variables: ApiEnvVariables }>();

  router.get("/events", requireOrgAuth(api, { project: ["read"] }), async (c) => {
    const actor = c.get("actor");

    return streamSSE(c, async (stream) => {
      await stream.writeSSE({
        event: "connected",
        data: JSON.stringify(makeStreamEvent(actor.organizationId, "connected")),
      });

      const unsubscribe = api.events.subscribe(actor.organizationId, (event) => {
        void stream.writeSSE({
          event: event.type,
          data: JSON.stringify(event),
        });
      });

      const heartbeat = setInterval(() => {
        void stream.writeSSE({
          event: "heartbeat",
          data: JSON.stringify(makeStreamEvent(actor.organizationId, "heartbeat")),
        });
      }, 25_000);

      await new Promise<void>((resolve) => {
        stream.onAbort(() => {
          clearInterval(heartbeat);
          unsubscribe();
          resolve();
        });
      });
    });
  });

  return router;
}
