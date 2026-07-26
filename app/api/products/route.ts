import { NextRequest, NextResponse } from "next/server";
import { apiError, publicCache } from "@/lib/api/http";
import { rateLimit } from "@/lib/api/rate-limit";
import { productService } from "@/lib/services/product-service";
export const revalidate = 300;
export async function GET(request: NextRequest) { const limited = rateLimit(request, "products"); if (limited) return limited; try { return NextResponse.json(await productService.getAll(), { headers: { "Cache-Control": publicCache } }); } catch { return apiError(503, "Veritabanına erişilemiyor.", "DATABASE_UNAVAILABLE"); } }
