import Link from "next/link";
import { Header } from "@/components/header";

export function FutureFeaturePage({ title, description }: { title: string; description: string }) {
  return <><Header/><main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20"><Link href="/" className="text-sm font-semibold text-brand-700 hover:underline">← Ana sayfa</Link><section className="mt-6 rounded-3xl border border-dashed border-stone-300 bg-white p-8 sm:p-12"><p className="text-xs font-bold tracking-[0.18em] text-brand-700">YAKINDA</p><h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1><p className="mt-3 max-w-xl leading-7 text-stone-600">{description}</p><div className="mt-9 h-32 rounded-2xl bg-[linear-gradient(135deg,#f0fdf4_25%,#fff_25%,#fff_50%,#f0fdf4_50%,#f0fdf4_75%,#fff_75%)] bg-[length:18px_18px]"/></section></main></>;
}
