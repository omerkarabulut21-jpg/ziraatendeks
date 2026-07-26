import type { ExternalPriceRecord } from "@/lib/providers/types";

export type NormalizedPrice = ExternalPriceRecord & { slug: string };

export function normalizePrice(record: ExternalPriceRecord): NormalizedPrice | null {
  const values = [record.minimumPrice, record.maximumPrice, record.averagePrice];
  if (!record.productName?.trim() || !record.category?.trim() || !record.cityName?.trim() || !record.marketName?.trim() || values.some(value => !Number.isFinite(value) || value < 0)) return null;
  const minimumPrice = Math.min(record.minimumPrice, record.maximumPrice);
  const maximumPrice = Math.max(record.minimumPrice, record.maximumPrice);
  const averagePrice = record.averagePrice || (minimumPrice + maximumPrice) / 2;
  const unit = normalizeUnit(record.unit);
  const productName = record.productName.trim().replace(/\s+/g, " ");
  const cityName = record.cityName.trim().replace(/\s+/g, " ");
  return { ...record, productName, category: record.category.trim().replace(/\s+/g, " "), cityName, marketName: record.marketName.trim().replace(/\s+/g, " "), slug: slugify(productName), citySlug: slugify(cityName), unit, currency: record.currency?.trim().toUpperCase() || "TRY", minimumPrice, maximumPrice, averagePrice };
}

export function slugify(value: string) { return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }

function normalizeUnit(value: string | undefined) {
  const unit = value?.trim().toLocaleLowerCase("tr-TR").replace(/[().\s]/g, "") ?? "";
  if (["kg", "kğ", "kilogram"].includes(unit)) return "kg";
  if (["adet", "tane"].includes(unit)) return "adet";
  if (["demet"].includes(unit)) return "demet";
  if (["koli", "sandık", "canta", "çuval"].includes(unit)) return unit;
  return value?.trim() || "kg";
}
