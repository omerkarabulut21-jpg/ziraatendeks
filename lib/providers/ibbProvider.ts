import { mapRecords } from "@/lib/providers/hksProvider";
import { fetchProviderPayload } from "@/lib/providers/http";
import { ProviderUnavailableError, type ExternalPriceRecord, type PriceProvider } from "@/lib/providers/types";
import { parseMunicipalityHtmlTable } from "@/lib/providers/html-table";

/** İstanbul Büyükşehir Belediyesi açık-veri/API adaptörü. */
export class IbbProvider implements PriceProvider {
  readonly name = "ibb";
  async fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]> {
    const url = process.env.IBB_DATA_URL;
    if (!url) throw new ProviderUnavailableError(this.name, "IBB_DATA_URL tanımlı değil.");
    const response = await fetchProviderPayload(this.name, url, process.env.IBB_API_KEY);
    const contentType = response.headers.get("content-type") ?? "";
    const market = process.env.IBB_MARKET_NAME ?? "İstanbul Büyükşehir Belediyesi Hali";
    const records = contentType.includes("json") ? mapRecords(await response.json(), date, market, { cityName: "İstanbul", citySlug: "istanbul" }) : parseMunicipalityHtmlTable(await response.text(), date, "İstanbul", "istanbul", market);
    if (!records.length) throw new ProviderUnavailableError(this.name, "İBB kaynağında ayrıştırılabilir fiyat kaydı bulunamadı.");
    return records;
  }
}
