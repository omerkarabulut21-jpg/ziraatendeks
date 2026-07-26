import { NextRequest, NextResponse } from "next/server";
import { apiError, publicCache } from "@/lib/api/http";
import { rateLimit } from "@/lib/api/rate-limit";
import { productService } from "@/lib/services/product-service";
export const revalidate = 300;
export async function GET(request: NextRequest) { const limited = rateLimit(request, "stats"); if (limited) return limited; try { const overview = await productService.getOverview(); const averageChange = overview.products.length ? overview.products.reduce((sum, product) => sum + ((product.currentPrice - product.previousPrice) / product.previousPrice) * 100, 0) / overview.products.length : 0; return NextResponse.json({ totalProducts: overview.totalProducts, updatedPrices: overview.updatedPrices, lastSynchronization: overview.lastUpdated, averageChange }, { headers: { "Cache-Control": publicCache } }); } catch { return apiError(503, "Veritabanına erişilemiyor.", "DATABASE_UNAVAILABLE"); } }
