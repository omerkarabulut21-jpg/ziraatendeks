import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Hal Fiyatları | Güncel Sebze ve Meyve Fiyatları", short_name: "Hal Fiyatları", description: "Güncel sebze ve meyve hal fiyatlarını, günlük değişimleri ve piyasa verilerini takip edin.", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#14532d", lang: "tr", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }] };
}
