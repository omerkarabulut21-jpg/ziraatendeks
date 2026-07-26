import { parseMunicipalityHtmlTable } from "@/lib/providers/html-table";
import { fetchProviderPayload } from "@/lib/providers/http";
import { ProviderUnavailableError, type ExternalPriceRecord, type PriceProvider } from "@/lib/providers/types";

/** Ankara Büyükşehir Belediyesi resmi filtreli hal fiyatı sayfası. */
export class AnkaraProvider implements PriceProvider {
  readonly name = "ankara";
  async fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]> {
    const base = process.env.ANKARA_DATA_URL ?? "https://www.ankara.bel.tr/hal-fiyatlari";
    const url = base.includes("{date}") ? base.replace("{date}", date.toISOString().slice(0, 10)) : base;
    const response = await fetchProviderPayload(this.name, url);
    const records = parseMunicipalityHtmlTable(await response.text(), date, "Ankara", "ankara", "Ankara Büyükşehir Belediyesi Hali");
    if (!records.length) throw new ProviderUnavailableError(this.name, "Resmi sayfada ayrıştırılabilir fiyat tablosu bulunamadı.");
    return records;
  }
}
