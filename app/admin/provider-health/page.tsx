import { Header } from "@/components/header";
import { getDatabaseStatus } from "@/lib/db/prisma";
import { getProviderHealth } from "@/lib/services/provider-health";

export const dynamic = "force-dynamic";

export default async function ProviderHealthPage() {
  const database = await getDatabaseStatus();
  const providers = database.connected ? await getProviderHealth() : [];
  return <><Header/><main className="mx-auto max-w-5xl px-4 py-8 sm:px-6"><p className="text-sm font-semibold text-brand-700">YÖNETİM</p><h1 className="mt-1 text-3xl font-bold tracking-tight">Provider Sağlığı</h1>{!database.connected ? <p className="mt-6 rounded-xl bg-rose-50 p-4 text-sm text-rose-800">Provider raporu için PostgreSQL bağlantısı ve migration gereklidir.</p> : <div className="mt-6 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-card"><table className="w-full text-left text-sm"><thead className="bg-stone-50 text-stone-600"><tr><th className="p-3">Provider</th><th className="p-3">Durum</th><th className="p-3">Başarı</th><th className="p-3">Ort. süre</th><th className="p-3">Eksik kayıt</th><th className="p-3">Hata</th></tr></thead><tbody>{providers.map(provider => <tr key={provider.id} className="border-t border-stone-100"><td className="p-3 font-medium">{provider.provider}</td><td className="p-3">{provider.lastStatus}</td><td className="p-3">{provider.successRate.toString()}%</td><td className="p-3">{provider.averageLatencyMs} ms</td><td className="p-3">{provider.missingRecords}</td><td className="p-3">{provider.errorCount}</td></tr>)}{providers.length === 0 && <tr><td className="p-4 text-stone-500" colSpan={6}>Henüz gerçek sağlayıcı senkronizasyonu yok.</td></tr>}</tbody></table></div>}</main></>;
}
