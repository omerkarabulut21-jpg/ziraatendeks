import { mapRecords } from "@/lib/providers/hksProvider";
import { ProviderUnavailableError, type ExternalPriceRecord, type PriceProvider } from "@/lib/providers/types";
import { fetchProviderPayload } from "@/lib/providers/http";
import { parseMunicipalityHtmlTable } from "@/lib/providers/html-table";

/** Belediye açık veri portalları için şehir bağımsız adaptör. */
export class BelediyeProvider implements PriceProvider {
  readonly name = "belediye";
  async fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]> {
    if (!process.env.BELEDIYE_DATA_URL) throw new ProviderUnavailableError(this.name, "BELEDIYE_DATA_URL tanımlı değil.");
    const response = await fetchProviderPayload(this.name, process.env.BELEDIYE_DATA_URL, process.env.BELEDIYE_API_KEY);
    const type = response.headers.get("content-type") ?? ""; if (type.includes("json")) return mapRecords(await response.json(), date, "Belediye Hali");
    return parseMunicipalityHtmlTable(await response.text(), date, process.env.BELEDIYE_CITY_NAME ?? "İstanbul", process.env.BELEDIYE_CITY_SLUG ?? "istanbul", process.env.BELEDIYE_MARKET_NAME ?? "Belediye Hali");
  }
}
