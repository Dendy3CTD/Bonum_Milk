import { NextResponse } from "next/server";
import { commandStore } from "@/app/lib/commandStore";
import type { CommandType } from "@/app/lib/commandStore";

export const runtime = "nodejs";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const VALID_COMMANDS: CommandType[] = ["OPEN_SEAL", "CLOSE_SEAL", "PING"];

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  const cmd = commandStore.getCommand();
  if (!cmd) {
    return NextResponse.json({ id: null, command: null, timestamp: null }, { headers: CORS_HEADERS });
  }
  return NextResponse.json(cmd, { headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { command?: unknown };

    if (!VALID_COMMANDS.includes(body.command as CommandType)) {
      return NextResponse.json(
        { ok: false, error: "invalid_command" },
        { status: 400, headers: CORS_HEADERS },
      );
    }

    const stored = commandStore.setCommand(body.command as CommandType);
    return NextResponse.json(
      { ok: true, id: stored.id, timestamp: stored.timestamp },
      { headers: CORS_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_payload" },
      { status: 400, headers: CORS_HEADERS },
    );
  }
}
