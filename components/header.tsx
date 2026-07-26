import Link from "next/link";

export function Header() {
  return <header className="border-b border-stone-200 bg-white"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"><Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-brand-900"><span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-600 text-lg text-white">✦</span><span>Hal Fiyatları</span></Link><span className="hidden text-sm text-stone-500 sm:block">Güncel fiyatlar, tek bakışta.</span></div></header>;
}
