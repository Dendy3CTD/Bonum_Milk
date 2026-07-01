import { chatRealtimeStore } from "@/app/lib/chatRealtimeStore";
import { getRedis, redisGetMessages, redisGetChatVersion } from "@/app/lib/redis";
import type { ChatMessage } from "@/app/lib/chatTypes";

export const runtime = "nodejs";

function encode(messages: ChatMessage[]): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(messages)}\n\n`);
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
          const version = await redisGetChatVersion();
          if (version !== lastVersion) {
            lastVersion = version;
            const messages = (await redisGetMessages()) ?? [];
            controller.enqueue(encode(messages));
          }
        } catch { /* Redis unavailable, skip */ }
      }

      // Send initial state immediately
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
      const push = (messages: ChatMessage[]) => controller.enqueue(encode(messages));
      const keepAlive = setInterval(() => controller.enqueue(encodePing()), 15000);
      const unsubscribe = chatRealtimeStore.subscribe(push);

      request.signal.addEventListener("abort", () => {
        clearInterval(keepAlive);
        unsubscribe();
      }, { once: true });

      push(chatRealtimeStore.getMessages());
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
