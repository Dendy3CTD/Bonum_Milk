import { NextResponse } from "next/server";
import { feedbackStore } from "@/app/lib/feedbackStore";
import { getRedis, redisGetFeedback, redisSetFeedback } from "@/app/lib/redis";
import type { FeedbackMessage } from "@/app/lib/feedbackTypes";

export const runtime = "nodejs";

export async function GET() {
  const redis = getRedis();
  if (redis) {
    return NextResponse.json((await redisGetFeedback()) ?? []);
  }
  return NextResponse.json(feedbackStore.getMessages());
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<FeedbackMessage> & { action?: "clear" };

    if (body.action === "clear") {
      const redis = getRedis();
      if (redis) { await redisSetFeedback([]); } else { feedbackStore.clear(); }
      return NextResponse.json({ ok: true });
    }

    if (typeof body.text !== "string" || !body.text.trim()) {
      return NextResponse.json({ ok: false, error: "invalid_text" }, { status: 400 });
    }

    const message: FeedbackMessage = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: typeof body.name === "string" && body.name.trim() ? body.name.trim() : "Аноним",
      text: body.text.trim(),
      time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
    };

    const redis = getRedis();
    if (redis) {
      const current = (await redisGetFeedback()) ?? [];
      await redisSetFeedback([...current, message]);
    } else {
      feedbackStore.append(message);
    }

    return NextResponse.json({ ok: true, message });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }
}
