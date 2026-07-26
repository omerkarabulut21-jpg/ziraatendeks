import { NextRequest, NextResponse } from "next/server";
import { syncPrices } from "@/lib/services/syncPrices";

export const runtime = "nodejs";

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function GET(request: NextRequest) {
  const authorization = request.headers.get("authorization");
  if (!process.env.CRON_SECRET || authorization !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  let results = await syncPrices();
  let attempts = 1;
  while (attempts < 3 && results.some(result => result.status === "failed")) { await wait(500 * attempts); results = await syncPrices(); attempts++; }
  const failed = results.some(result => result.status === "failed");
  return NextResponse.json({ ranAt: new Date().toISOString(), attempts, results }, { status: failed ? 502 : 200, headers: { "Cache-Control": "no-store" } });
}
