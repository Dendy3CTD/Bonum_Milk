import { NextResponse } from "next/server";
import { simRealtimeStore } from "@/app/lib/simRealtimeStore";
import type { SimState } from "@/app/lib/simState";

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
  return NextResponse.json(simRealtimeStore.getState(), { headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    // Определяем формат: новый {patch, source} или старый Partial<SimState>
    let patch: Partial<SimState>;
    let source = "sim";

    if ("patch" in body && typeof body.patch === "object" && body.patch !== null) {
      patch = body.patch as Partial<SimState>;
      source = typeof body.source === "string" ? body.source : "sim";
    } else {
      patch = body as Partial<SimState>;
    }

    // Автодополнение для stm32-источника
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

      const temp = typeof patch.temperatureNow === "number" ? patch.temperatureNow.toFixed(1) : "—";
      const seal = patch.seal1Broken !== undefined ? String(patch.seal1Broken) : "—";
      console.log(`[STM32] received: temp=${temp}, seal=${seal}`);
    }

    simRealtimeStore.patchState(patch);
    return NextResponse.json({ ok: true }, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_payload" },
      { status: 400, headers: CORS_HEADERS },
    );
  }
}
