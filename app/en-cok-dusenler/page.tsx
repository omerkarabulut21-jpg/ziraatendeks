import { FutureFeaturePage } from "@/components/future-feature-page";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "En Çok Düşen Hal Fiyatları", description: "Fiyatı en çok düşen sebze ve meyveleri takip edin.", alternates: { canonical: "/en-cok-dusenler" } };
export default function LosersPage() { return <FutureFeaturePage title="En çok düşenler" description="Seçilen dönemde fiyatı en fazla düşen ürünleri burada listeleyeceğiz."/>; }
