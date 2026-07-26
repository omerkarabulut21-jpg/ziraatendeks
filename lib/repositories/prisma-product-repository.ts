import { prisma } from "@/lib/db/prisma";
import type { Product } from "@/lib/domain/product";
import type { NormalizedPrice } from "@/lib/domain/normalize-price";
import type { ProductRepository } from "@/lib/repositories/product-repository";

function toProduct(record: { slug: string; name: string; category: string; unit: string; priceHistory: { averagePrice: { toNumber(): number }; recordedOn: Date; capturedAt: Date; city: { name: string } }[] }): Product {
  const [current, previous] = record.priceHistory;
  return { slug: record.slug, name: record.name, category: record.category, cityName: current.city.name, currentPrice: current.averagePrice.toNumber(), previousPrice: previous?.averagePrice.toNumber() ?? current.averagePrice.toNumber(), updatedAt: new Intl.DateTimeFormat("tr-TR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Istanbul" }).format(current.capturedAt), imageLabel: "◌" };
}

export class PrismaProductRepository implements ProductRepository {
  private readonly cityIds = new Map<string, string>();
  private readonly productIds = new Map<string, string>();
  async findAll(): Promise<Product[]> {
    const records = await prisma.product.findMany({ include: { priceHistory: { include: { city: true }, orderBy: [{ recordedOn: "desc" }, { capturedAt: "desc" }], take: 2 } }, orderBy: { name: "asc" } });
    return records.filter(record => record.priceHistory.length > 0).map(toProduct);
  }
  async findBySlug(slug: string): Promise<Product | null> {
    const record = await prisma.product.findUnique({ where: { slug }, include: { priceHistory: { include: { city: true }, orderBy: [{ recordedOn: "desc" }, { capturedAt: "desc" }], take: 2 } } });
    return record?.priceHistory.length ? toProduct(record) : null;
  }
  async upsertDailyPrice(record: NormalizedPrice, source: string): Promise<"created" | "updated"> {
    return prisma.$transaction(async tx => {
      const slug = slugify(record.productName);
      let cityId = this.cityIds.get(record.citySlug);
      if (!cityId) { const city = await tx.city.upsert({ where: { slug: record.citySlug }, create: { name: record.cityName, slug: record.citySlug }, update: { name: record.cityName } }); cityId = city.id; this.cityIds.set(record.citySlug, cityId); }
      let productId = this.productIds.get(slug);
      if (!productId) { const product = await tx.product.upsert({ where: { slug }, create: { slug, name: record.productName, category: record.category, unit: record.unit }, update: { name: record.productName, category: record.category, unit: record.unit } }); productId = product.id; this.productIds.set(slug, productId); }
      const key = { productId_cityId_recordedOn_source: { productId, cityId, recordedOn: startOfDay(record.recordedOn), source } }; const existing = await tx.priceHistory.findUnique({ where: key });
      await tx.priceHistory.upsert({ where: key, create: { productId, cityId, marketName: record.marketName, minimumPrice: record.minimumPrice, maximumPrice: record.maximumPrice, averagePrice: record.averagePrice, currency: record.currency, source, recordedOn: startOfDay(record.recordedOn) }, update: { marketName: record.marketName, minimumPrice: record.minimumPrice, maximumPrice: record.maximumPrice, averagePrice: record.averagePrice, currency: record.currency, source, capturedAt: new Date() } });
      return existing ? "updated" : "created";
    });
  }
  async getStats() { const [totalProducts, totalCities, latest] = await Promise.all([prisma.product.count(), prisma.city.count(), prisma.priceHistory.findFirst({ orderBy: { capturedAt: "desc" } })]); return { totalProducts, totalCities, latest }; }
  async getHistory(slug: string, days = 90) {
    const product = await prisma.product.findUnique({ where: { slug }, select: { id: true, slug: true, name: true, unit: true } });
    if (!product) return null;
    const from = new Date(); from.setUTCDate(from.getUTCDate() - days);
    const prices = await prisma.priceHistory.findMany({ where: { productId: product.id, recordedOn: { gte: from } }, select: { recordedOn: true, capturedAt: true, source: true, minimumPrice: true, maximumPrice: true, averagePrice: true, currency: true, city: { select: { name: true, slug: true } } }, orderBy: [{ recordedOn: "asc" }, { capturedAt: "desc" }], distinct: ["cityId", "recordedOn"] });
    return { product: { slug: product.slug, name: product.name, unit: product.unit }, prices: prices.map(price => ({ ...price, minimumPrice: price.minimumPrice.toNumber(), maximumPrice: price.maximumPrice.toNumber(), averagePrice: price.averagePrice.toNumber() })) };
  }
}

function slugify(value: string) { return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }
function startOfDay(value: Date) { const date = new Date(value); date.setUTCHours(0, 0, 0, 0); return date; }
