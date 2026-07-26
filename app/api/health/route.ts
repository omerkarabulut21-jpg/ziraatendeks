import { NextResponse } from "next/server";
import { getSystemStatus } from "@/lib/services/system-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const system = await getSystemStatus();
  const connected = system.database.connected;
  return NextResponse.json({
    status: connected || system.demoMode ? "ok" : "degraded",
    database: connected ? "connected" : "disconnected",
    provider: system.provider,
    demoMode: system.demoMode,
    version: system.version,
    ...(system.database.error ? { error: system.database.error } : {}),
  }, { status: connected || system.demoMode ? 200 : 503 });
}
