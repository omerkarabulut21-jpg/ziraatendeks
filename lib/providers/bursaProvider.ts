import { parseMunicipalityHtmlTable } from "@/lib/providers/html-table";
import { fetchProviderPayload } from "@/lib/providers/http";
import { ProviderUnavailableError, type ExternalPriceRecord, type PriceProvider } from "@/lib/providers/types";

/** Bursa Büyükşehir Belediyesi'nin herkese açık günlük HTML fiyat tablosu. */
export class BursaProvider implements PriceProvider {
  readonly name = "bursa";
  async fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]> {
    const day = date.toISOString().slice(0, 10);
    const defaultTemplate = "https://www.bursa.bel.tr/hal_fiyatlari?sayfa=hal_fiyatlari&tarih={date}";
    const template = process.env.BURSA_DATA_URL ?? defaultTemplate;
    const url = template.includes("{date}") ? template.replace("{date}", day) : template;
    const response = await fetchProviderPayload(this.name, url);
    const html = await response.text();
    const records = parseMunicipalityHtmlTable(html, publishedDate(html) ?? date, "Bursa", "bursa", "Bursa Hikmet Şahin Kent Hali");
    if (records.length) return records;
    if (template !== defaultTemplate) throw new ProviderUnavailableError(this.name, "Yapılandırılmış Bursa kaynağında ayrıştırılabilir fiyat kaydı bulunamadı.");
    const latestResponse = await fetchProviderPayload(this.name, "https://www.bursa.bel.tr/hal_fiyatlari?sayfa=hal_fiyatlari");
    const latestHtml = await latestResponse.text();
    const latestRecords = parseMunicipalityHtmlTable(latestHtml, publishedDate(latestHtml) ?? date, "Bursa", "bursa", "Bursa Hikmet Şahin Kent Hali");
    if (latestRecords.length) return latestRecords;
    throw new ProviderUnavailableError(this.name, "Resmi Bursa sayfasında ayrıştırılabilir fiyat kaydı bulunamadı.");
  }
}

function publishedDate(html: string) {
  const match = html.match(/(\d{2})\.(\d{2})\.(\d{4})\s+Tarihli/i);
  if (!match) return null;
  return new Date(Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1])));
}
