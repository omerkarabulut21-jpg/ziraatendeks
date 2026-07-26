import { NextRequest, NextResponse } from "next/server";
import { apiError, isValidSlug, publicCache } from "@/lib/api/http";
import { rateLimit } from "@/lib/api/rate-limit";
import { productService } from "@/lib/services/product-service";
export const revalidate = 300;
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) { const limited = rateLimit(request, "product"); if (limited) return limited; const slug = (await params).slug; if (!isValidSlug(slug)) return apiError(400, "Geçersiz ürün kimliği.", "INVALID_SLUG"); try { const product = await productService.getBySlug(slug); return product ? NextResponse.json(product, { headers: { "Cache-Control": publicCache } }) : apiError(404, "Ürün bulunamadı.", "NOT_FOUND"); } catch { return apiError(503, "Veritabanına erişilemiyor.", "DATABASE_UNAVAILABLE"); } }
