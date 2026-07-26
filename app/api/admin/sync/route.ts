import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/api/rate-limit";
import { syncPrices } from "@/lib/services/syncPrices";

/** Yönetim paneli için geçici, kimlik doğrulamasız tetikleyici. Üretimde erişimi koruyun. */
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, "admin-sync", 5);
  if (limited) return limited;
  const results = await syncPrices();
  const failed = results.some(result => result.status === "failed");
  return NextResponse.json({ results }, { status: failed ? 502 : 200 });
}
