export function StatCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <article className="rounded-2xl border border-stone-200 bg-white p-4 shadow-card"><p className="text-xs font-semibold uppercase tracking-wider text-stone-400">{label}</p><p className="mt-2 text-2xl font-bold tracking-tight text-stone-900">{value}</p><p className="mt-1 text-xs text-stone-500">{detail}</p></article>;
}
