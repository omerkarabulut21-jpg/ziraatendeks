import { changeOf, type Product } from "@/lib/domain/product";
import { EmptyProductRepository } from "@/lib/repositories/empty-product-repository";
import { PrismaProductRepository } from "@/lib/repositories/prisma-product-repository";

/** DATABASE_URL yoksa ürün gösterilmez; hiçbir ortamda sahte fiyat üretilmez. */
export const isDemoMode = !process.env.DATABASE_URL;
const repository = isDemoMode ? new EmptyProductRepository() : new PrismaProductRepository();

export const productService = {
  getAll: () => repository.findAll(),
  getBySlug: (slug: string) => repository.findBySlug(slug),
  async getMovers(limit = 3) { return (await repository.findAll()).sort((a, b) => Math.abs(changeOf(b).percentage) - Math.abs(changeOf(a).percentage)).slice(0, limit); },
  async getOverview() { const [products, stats] = await Promise.all([repository.findAll(), repository.getStats()]); return { products, updatedPrices: products.length, totalProducts: stats.totalProducts, totalMarkets: stats.totalCities, lastUpdated: stats.latest ? new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" }).format(stats.latest.capturedAt) : isDemoMode ? "08:30" : "—" }; },
  getSlugs: async () => (await repository.findAll()).map(({ slug }) => slug),
};

export type ProductWithChange = Product & ReturnType<typeof changeOf>;
