import { ProviderUnavailableError, type ExternalPriceRecord, type PriceProvider } from "@/lib/providers/types";
import { fetchProviderPayload } from "@/lib/providers/http";

/** HKS JSON uç noktası adaptörü; yayında resmi endpoint ve anahtar ile yapılandırılır. */
export class HksProvider implements PriceProvider {
  readonly name = "hks";
  async fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]> {
    if (!process.env.HKS_DATA_URL) throw new ProviderUnavailableError(this.name, "HKS_DATA_URL tanımlı değil.");
    const response = await fetchProviderPayload(this.name, process.env.HKS_DATA_URL, process.env.HKS_API_KEY);
    return mapRecords(await response.json(), date, "Türkiye HKS");
  }
}

export function mapRecords(payload: unknown, date: Date, defaultMarket: string, defaults?: { cityName: string; citySlug: string }): ExternalPriceRecord[] { const rows = Array.isArray(payload) ? payload : typeof payload === "object" && payload ? ((payload as { data?: unknown[]; items?: unknown[]; result?: unknown[] }).data ?? (payload as { items?: unknown[] }).items ?? (payload as { result?: unknown[] }).result ?? []) : []; return rows.map(row => { const item = row as Record<string, unknown>; const min = numberOf(item.min ?? item.minimumPrice ?? item.enDusukFiyat ?? item.minFiyat); const max = numberOf(item.max ?? item.maximumPrice ?? item.enYuksekFiyat ?? item.maxFiyat); const average = numberOf(item.average ?? item.averagePrice ?? item.ortalamaFiyat ?? item.ortalama) || (min + max) / 2; return { productName: stringOf(item.productName ?? item.urunAdi ?? item.product ?? item.malAdi), category: stringOf(item.category ?? item.kategori ?? item.malGrubu ?? "Diğer"), cityName: stringOf(item.cityName ?? item.il ?? defaults?.cityName ?? "Türkiye"), citySlug: stringOf(item.citySlug ?? item.ilKodu ?? defaults?.citySlug ?? "turkiye"), marketName: stringOf(item.marketName ?? item.halAdi ?? defaultMarket), minimumPrice: min, maximumPrice: max, averagePrice: average, currency: stringOf(item.currency ?? "TRY"), unit: stringOf(item.unit ?? item.birim ?? "kg"), recordedOn: date }; }); }
function stringOf(value: unknown) { return typeof value === "string" ? value : String(value ?? ""); } function numberOf(value: unknown) { const parsed = Number(String(value ?? "").replace(",", ".")); return Number.isFinite(parsed) ? parsed : Number.NaN; }
