import type { ExternalPriceRecord } from "@/lib/providers/types";

export type NormalizedPrice = ExternalPriceRecord & { slug: string };

export function normalizePrice(record: ExternalPriceRecord): NormalizedPrice | null {
  const values = [record.minimumPrice, record.maximumPrice, record.averagePrice];
  if (!record.productName?.trim() || !record.category?.trim() || !record.cityName?.trim() || !record.marketName?.trim() || values.some(value => !Number.isFinite(value) || value < 0)) return null;
  const minimumPrice = Math.min(record.minimumPrice, record.maximumPrice);
  const maximumPrice = Math.max(record.minimumPrice, record.maximumPrice);
  const averagePrice = record.averagePrice || (minimumPrice + maximumPrice) / 2;
  return { ...record, productName: record.productName.trim(), category: record.category.trim(), cityName: record.cityName.trim(), marketName: record.marketName.trim(), slug: slugify(record.productName), citySlug: slugify(record.cityName), unit: record.unit?.trim() || "kg", currency: record.currency?.trim().toUpperCase() || "TRY", minimumPrice, maximumPrice, averagePrice };
}

export function slugify(value: string) { return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }
