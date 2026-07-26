import { mapRecords } from "@/lib/providers/hksProvider";
import { fetchProviderPayload } from "@/lib/providers/http";
import { ProviderUnavailableError, type ExternalPriceRecord, type PriceProvider } from "@/lib/providers/types";

/** İzmir BB resmi açık JSON web servisi; URL, kurumun güncel API sözleşmesinden verilmelidir. */
export class IzmirProvider implements PriceProvider {
  readonly name = "izmir";
  async fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]> {
    const template = process.env.IZMIR_DATA_URL;
    if (!template) throw new ProviderUnavailableError(this.name, "IZMIR_DATA_URL tanımlı değil.");
    const url = template.replace("{date}", date.toISOString().slice(0, 10));
    const response = await fetchProviderPayload(this.name, url, process.env.IZMIR_API_KEY);
    if (!(response.headers.get("content-type") ?? "").includes("json")) throw new ProviderUnavailableError(this.name, "İzmir kaynağı JSON yanıtı vermedi.");
    const records = mapRecords(await response.json(), date, "İzmir Büyükşehir Belediyesi Hali", { cityName: "İzmir", citySlug: "izmir" });
    if (!records.length) throw new ProviderUnavailableError(this.name, "İzmir kaynağında ayrıştırılabilir fiyat kaydı bulunamadı.");
    return records;
  }
}
