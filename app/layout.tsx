import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site-url";
import { Analytics } from '@vercel/analytics/next';

const siteName = "Hal Fiyatları";
const siteDescription = "Güncel hal fiyatlarını hızlı ve kolay şekilde takip edin. Sebze ve meyvelerde günlük fiyat değişimlerini inceleyin.";
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Hal Fiyatları | Güncel Sebze ve Meyve Fiyatları", template: `%s | ${siteName}` }, description: siteDescription,
  keywords: ["hal fiyatları", "güncel sebze fiyatları", "meyve fiyatları", "hal fiyat listesi", "ürün fiyatları", "domates fiyatı"], applicationName: siteName, manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: { type: "website", locale: "tr_TR", url: "/", siteName, title: siteName, description: siteDescription, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hal Fiyatları" }] },
  twitter: { card: "summary_large_image", title: siteName, description: siteDescription, images: ["/opengraph-image"] }, verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export const viewport: Viewport = { themeColor: "#14532d", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: siteName, description: siteDescription, inLanguage: "tr-TR" }, { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteName, url: siteUrl, logo: { "@type": "ImageObject", url: getAbsoluteUrl("/icon.svg") } }] };
  return <html lang="tr"><body>{children}<Analytics /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}/></body></html>;
}
