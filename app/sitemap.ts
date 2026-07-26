import type { MetadataRoute } from "next";
import { productService } from "@/lib/services/product-service";
import { getAbsoluteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = ["", "/sehir-fiyatlari", "/gecmis-fiyatlar", "/en-cok-artanlar", "/en-cok-dusenler", "/grafikler"].map(path => ({ url: getAbsoluteUrl(path), lastModified: new Date(), changeFrequency: "daily", priority: path ? 0.7 : 1 }));
  try { const products = await productService.getAll(); return [...staticPages, ...products.map(product => ({ url: getAbsoluteUrl(`/urun/${product.slug}`), lastModified: new Date(product.updatedAt), changeFrequency: "daily" as const, priority: 0.8 }))]; } catch { return staticPages; }
}
