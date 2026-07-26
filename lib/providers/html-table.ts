import type { ExternalPriceRecord } from "@/lib/providers/types";

const clean = (value: string) => value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
const numberOf = (value: string) => Number(value.replace(/[^0-9,.-]/g, "").replace(/\./g, "").replace(",", "."));

/** Parses the public three-column municipality tables: product, unit, min-max price. */
export function parseMunicipalityHtmlTable(html: string, date: Date, cityName: string, citySlug: string, marketName: string): ExternalPriceRecord[] {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map(match => [...match[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(cell => clean(cell[1])));
  return rows.flatMap(cells => {
    if (cells.length < 3 || /ürün|fiyat/i.test(cells[0])) return [];
    const prices = cells[2].split(/\s*-\s*/).map(numberOf).filter(Number.isFinite);
    if (!cells[0] || !prices.length) return [];
    const minimumPrice = Math.min(...prices); const maximumPrice = Math.max(...prices);
    return [{ productName: cells[0], category: "Diğer", cityName, citySlug, marketName, minimumPrice, maximumPrice, averagePrice: (minimumPrice + maximumPrice) / 2, currency: "TRY", unit: cells[1] || "kg", recordedOn: date }];
  });
}
