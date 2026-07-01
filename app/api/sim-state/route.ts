import { NextResponse } from "next/server";
import { simRealtimeStore } from "@/app/lib/simRealtimeStore";
import { getRedis, redisGetSimState, redisSetSimState } from "@/app/lib/redis";
import type { SimState } from "@/app/lib/simState";
import { DEFAULT_STATE } from "@/app/lib/simState";

export const runtime = "nodejs";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  const redis = getRedis();
  if (redis) {
    const state = (await redisGetSimState()) ?? DEFAULT_STATE;
    return NextResponse.json(state, { headers: CORS_HEADERS });
  }
  return NextResponse.json(simRealtimeStore.getState(), { headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    let patch: Partial<SimState>;
    let source = "sim";

    if ("patch" in body && typeof body.patch === "object" && body.patch !== null) {
      patch = body.patch as Partial<SimState>;
      source = typeof body.source === "string" ? body.source : "sim";
    } else {
      patch = body as Partial<SimState>;
    }

    if (source === "stm32") {
      const now = new Date();
      const hhmm = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

      if (patch.seal1Broken === true) {
        patch = {
          ...patch,
          seal1BreakTime: hhmm,
          seal1BreakKm: 1084,
          alertLevel: "alert",
          alertMessage: "🚨 ВСКРЫТА ПЛОМБА #1 (геркон, реальное железо)",
        };
      }

      patch = {
        ...patch,
        lastStmUpdate: now.toISOString(),
        stmOnline: true,
      };
    }

    const redis = getRedis();
    if (redis) {
      const current = (await redisGetSimState()) ?? DEFAULT_STATE;
      await redisSetSimState({ ...current, ...patch });
    } else {
      simRealtimeStore.patchState(patch);
    }

    return NextResponse.json({ ok: true }, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_payload" },
      { status: 400, headers: CORS_HEADERS },
    );
  }
}
