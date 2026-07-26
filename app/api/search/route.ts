import { NextRequest, NextResponse } from "next/server";
import { productService } from "@/lib/services/product-service";
export const revalidate = 60;
export async function GET(request: NextRequest) { const query = request.nextUrl.searchParams.get("q")?.toLocaleLowerCase("tr") ?? ""; const products = (await productService.getAll()).filter(product => product.name.toLocaleLowerCase("tr").includes(query)).slice(0, 10); return NextResponse.json(products, { headers: { "Cache-Control": "public, s-maxage=60" } }); }
