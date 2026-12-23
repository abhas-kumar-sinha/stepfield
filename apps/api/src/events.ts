import { EventEmitter } from "node:events";
import type { StreamEvent } from "@stepfield/contracts";

/**
 * Lightweight per-org pub/sub event bus backing SSE live streams in `apps/app`.
 * Single-instance deployments emit in-process; swap to Redis Pub/Sub when scaling
 * horizontally beyond one API node.
 */
export class StepfieldEventBus {
  private readonly emitter = new EventEmitter();

  constructor() {
    this.emitter.setMaxListeners(500);
  }

  publish(event: StreamEvent): void {
    this.emitter.emit(`org:${event.organizationId}`, event);
  }

  subscribe(organizationId: string, listener: (event: StreamEvent) => void): () => void {
    const channel = `org:${organizationId}`;
    this.emitter.on(channel, listener);
    return () => {
      this.emitter.off(channel, listener);
    };
  }
}

export function makeStreamEvent(
  organizationId: string,
  type: StreamEvent["type"],
  payload: Record<string, unknown> = {},
): StreamEvent {
  return {
    type,
    organizationId,
    timestamp: new Date().toISOString(),
    payload,
  };
}
