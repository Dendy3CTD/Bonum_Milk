import { NextResponse } from "next/server";
import { simRealtimeStore } from "@/app/lib/simRealtimeStore";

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
  const state = simRealtimeStore.getState();
  const now = Date.now();

  let stm_online = false;
  let last_telemetry_age_ms: number | null = null;

  if (state.lastStmUpdate) {
    last_telemetry_age_ms = now - new Date(state.lastStmUpdate).getTime();
    stm_online = last_telemetry_age_ms < 5000;
  }

  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      stm_online,
      last_telemetry_age_ms,
    },
    { headers: CORS_HEADERS },
  );
}
