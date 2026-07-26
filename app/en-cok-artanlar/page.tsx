import { FutureFeaturePage } from "@/components/future-feature-page";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "En Çok Artan Hal Fiyatları", description: "Fiyatı en çok yükselen sebze ve meyveleri takip edin.", alternates: { canonical: "/en-cok-artanlar" } };
export default function GainersPage() { return <FutureFeaturePage title="En çok artanlar" description="Seçilen dönemde fiyatı en fazla yükselen ürünleri burada listeleyeceğiz."/>; }
