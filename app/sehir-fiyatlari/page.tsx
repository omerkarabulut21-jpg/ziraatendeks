import { FutureFeaturePage } from "@/components/future-feature-page";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Şehir Bazlı Hal Fiyatları", description: "Şehirler arasındaki sebze ve meyve hal fiyatlarını karşılaştırın.", alternates: { canonical: "/sehir-fiyatlari" } };
export default function CityPricesPage() { return <FutureFeaturePage title="Şehir bazlı fiyatlar" description="Şehirler arasındaki fiyat farklarını karşılaştırmanızı sağlayacak piyasa görünümü hazırlanıyor."/>; }
