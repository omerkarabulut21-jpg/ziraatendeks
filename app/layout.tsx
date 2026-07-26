import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://halfiyatlari.com"),
  alternates: { canonical: "/" },
  title: { default: "Hal Fiyatları | Güncel Sebze ve Meyve Fiyatları", template: "%s | Hal Fiyatları" },
  description: "Güncel hal fiyatlarını hızlı ve kolay şekilde takip edin. Sebze ve meyvelerde günlük fiyat değişimlerini inceleyin.",
  keywords: ["hal fiyatları", "güncel sebze fiyatları", "meyve fiyatları", "domates fiyatı"],
  openGraph: { type: "website", locale: "tr_TR", siteName: "Hal Fiyatları" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
