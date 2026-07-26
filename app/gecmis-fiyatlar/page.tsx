import { FutureFeaturePage } from "@/components/future-feature-page";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Geçmiş Hal Fiyatları", description: "Sebze ve meyve fiyatlarının tarih bazlı değişimini inceleyin.", alternates: { canonical: "/gecmis-fiyatlar" } };
export default function HistoryPage() { return <FutureFeaturePage title="Geçmiş fiyatlar" description="Tarih aralığı seçerek geçmiş hal fiyatlarını inceleyebileceğiniz tablo yakında burada olacak."/>; }
