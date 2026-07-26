import { NextRequest, NextResponse } from "next/server";
import { apiError, isValidSlug, publicCache } from "@/lib/api/http";
import { rateLimit } from "@/lib/api/rate-limit";
import { PrismaProductRepository } from "@/lib/repositories/prisma-product-repository";
import { isDemoMode } from "@/lib/services/product-service";

export const runtime = "nodejs";
export const revalidate = 300;

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const limited = rateLimit(request, "history", 60); if (limited) return limited;
  const { slug } = await params;
  if (!isValidSlug(slug)) return apiError(400, "Geçersiz ürün kimliği.", "INVALID_SLUG");
  if (isDemoMode) return apiError(503, "Fiyat geçmişi yalnızca PostgreSQL modunda kullanılabilir.", "DEMO_MODE");
  const requestedDays = Number(request.nextUrl.searchParams.get("days") ?? "30");
  if (!Number.isInteger(requestedDays) || requestedDays < 1 || requestedDays > 365) return apiError(400, "days 1 ile 365 arasında bir tam sayı olmalıdır.", "INVALID_DAYS");
  try { const history = await new PrismaProductRepository().getHistory(slug, requestedDays); return history ? NextResponse.json(history, { headers: { "Cache-Control": publicCache } }) : apiError(404, "Ürün bulunamadı.", "NOT_FOUND"); }
  catch { return apiError(503, "Veritabanına erişilemiyor.", "DATABASE_UNAVAILABLE"); }
}
