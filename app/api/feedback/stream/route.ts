import { feedbackStore } from "@/app/lib/feedbackStore";
import { getRedis, redisGetFeedback, redisGetFeedbackVersion } from "@/app/lib/redis";
import type { FeedbackMessage } from "@/app/lib/feedbackTypes";

export const runtime = "nodejs";

const enc = new TextEncoder();
const sse = (data: FeedbackMessage[]) => enc.encode(`data: ${JSON.stringify(data)}\n\n`);
const ping = () => enc.encode(": ping\n\n");

const HEADERS = {
  "Content-Type": "text/event-stream; charset=utf-8",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
};

function redisStream(request: Request): Response {
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let lastVer = -1;

      async function poll() {
        try {
          const ver = await redisGetFeedbackVersion();
          if (ver !== lastVer) {
            lastVer = ver;
            controller.enqueue(sse((await redisGetFeedback()) ?? []));
          }
        } catch { /* skip */ }
      }

      await poll();
      const interval = setInterval(poll, 1000);
      const keepAlive = setInterval(() => controller.enqueue(ping()), 20000);

      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        clearInterval(keepAlive);
        try { controller.close(); } catch { /* closed */ }
      }, { once: true });
    },
  });
  return new Response(stream, { headers: HEADERS });
}

function localStream(request: Request): Response {
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const unsub = feedbackStore.subscribe((m) => controller.enqueue(sse(m)));
      const keepAlive = setInterval(() => controller.enqueue(ping()), 15000);
      request.signal.addEventListener("abort", () => {
        clearInterval(keepAlive);
        unsub();
      }, { once: true });
      controller.enqueue(sse(feedbackStore.getMessages()));
    },
  });
  return new Response(stream, { headers: HEADERS });
}

export async function GET(request: Request): Promise<Response> {
  return getRedis() ? redisStream(request) : localStream(request);
}
