import { parseMunicipalityHtmlTable } from "@/lib/providers/html-table";
import { fetchProviderPayload } from "@/lib/providers/http";
import type { ExternalPriceRecord, PriceProvider } from "@/lib/providers/types";

/** Bursa Büyükşehir Belediyesi'nin herkese açık günlük HTML fiyat tablosu. */
export class BursaProvider implements PriceProvider {
  readonly name = "bursa";
  async fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]> {
    const response = await fetchProviderPayload(this.name, process.env.BURSA_DATA_URL ?? "https://www.bursa.bel.tr/hal_fiyatlari");
    return parseMunicipalityHtmlTable(await response.text(), date, "Bursa", "bursa", "Bursa Hikmet Şahin Kent Hali");
  }
}
