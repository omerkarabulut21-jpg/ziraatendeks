import type { Product } from "@/lib/domain/product";
import type { ProductRepository } from "@/lib/repositories/product-repository";

/** No database must never result in fabricated products. */
export class EmptyProductRepository implements ProductRepository {
  async findAll(): Promise<Product[]> { return []; }
  async findBySlug(): Promise<Product | null> { return null; }
  async getStats() { return { totalProducts: 0, totalCities: 0, latest: null }; }
}
