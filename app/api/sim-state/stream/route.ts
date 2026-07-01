import { simRealtimeStore } from "@/app/lib/simRealtimeStore";
import { getRedis, redisGetSimState, redisGetSimVersion } from "@/app/lib/redis";
import type { SimState } from "@/app/lib/simState";

export const runtime = "nodejs";

function encode(state: SimState): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(state)}\n\n`);
}

function encodePing(): Uint8Array {
  return new TextEncoder().encode(": ping\n\n");
}

// Redis-based: poll version counter every second, push on change
function redisStream(request: Request): Response {
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let lastVersion = -1;

      async function poll() {
        try {
          const version = await redisGetSimVersion();
          if (version !== lastVersion) {
            lastVersion = version;
            const state = await redisGetSimState();
            if (state) controller.enqueue(encode(state));
          }
        } catch { /* Redis unavailable, skip */ }
      }

      await poll();

      const interval = setInterval(poll, 1000);
      const keepAlive = setInterval(() => controller.enqueue(encodePing()), 20000);

      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        clearInterval(keepAlive);
        try { controller.close(); } catch { /* already closed */ }
      }, { once: true });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

// Local: EventEmitter push (for local dev / pm2)
function localStream(request: Request): Response {
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const push = (state: SimState) => controller.enqueue(encode(state));
      const keepAlive = setInterval(() => controller.enqueue(encodePing()), 15000);
      const unsubscribe = simRealtimeStore.subscribe(push);

      request.signal.addEventListener("abort", () => {
        clearInterval(keepAlive);
        unsubscribe();
      }, { once: true });

      push(simRealtimeStore.getState());
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

export async function GET(request: Request): Promise<Response> {
  return getRedis() ? redisStream(request) : localStream(request);
}
