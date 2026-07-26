import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://halfiyatlari.com";
  return ["", "/sehir-fiyatlari", "/gecmis-fiyatlar", "/en-cok-artanlar", "/en-cok-dusenler", "/grafikler"].map(path => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: "daily", priority: path ? 0.7 : 1 }));
}
