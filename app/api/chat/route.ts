import { NextResponse } from "next/server";
import { chatRealtimeStore } from "@/app/lib/chatRealtimeStore";
import { redisGetMessages, redisSetMessages, getRedis } from "@/app/lib/redis";
import type { ChatMessage } from "@/app/lib/chatTypes";

export const runtime = "nodejs";

export async function GET() {
  const redis = getRedis();
  if (redis) {
    const messages = await redisGetMessages();
    return NextResponse.json(messages ?? []);
  }
  return NextResponse.json(chatRealtimeStore.getMessages());
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ChatMessage> & { action?: "clear" };

    if (body.action === "clear") {
      const redis = getRedis();
      if (redis) {
        await redisSetMessages([]);
      } else {
        chatRealtimeStore.clear();
      }
      return NextResponse.json({ ok: true });
    }

    if (typeof body.from !== "string" || !body.from.trim()) {
      return NextResponse.json({ ok: false, error: "invalid_sender" }, { status: 400 });
    }
    if (typeof body.text !== "string" || !body.text.trim()) {
      return NextResponse.json({ ok: false, error: "invalid_text" }, { status: 400 });
    }

    const now = new Date();
    const message: ChatMessage = {
      id: typeof body.id === "string" && body.id ? body.id : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`,
      from: body.from.trim(),
      text: body.text.trim(),
      time: typeof body.time === "string" && body.time ? body.time : now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
    };

    const redis = getRedis();
    if (redis) {
      const current = (await redisGetMessages()) ?? [];
      await redisSetMessages([...current, message]);
    } else {
      chatRealtimeStore.appendMessage(message);
    }

    return NextResponse.json({ ok: true, message });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }
}
