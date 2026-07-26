import { FutureFeaturePage } from "@/components/future-feature-page";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Hal Fiyat Grafikleri", description: "Sebze ve meyve fiyatlarının günlük, haftalık ve aylık hareketlerini karşılaştırın.", alternates: { canonical: "/grafikler" } };
export default function ChartsPage() { return <FutureFeaturePage title="Fiyat grafikleri" description="Ürün fiyatlarının günlük, haftalık ve aylık hareketlerini karşılaştırabileceğiniz grafik altyapısı hazırlanıyor."/>; }
