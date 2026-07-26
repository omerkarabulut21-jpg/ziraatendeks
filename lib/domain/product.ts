export type Product = {
  slug: string;
  name: string;
  category: string;
  cityName?: string;
  currentPrice: number;
  previousPrice: number;
  updatedAt: string;
  imageLabel: string;
};

export type PriceChange = { difference: number; percentage: number };

export function changeOf(product: Product): PriceChange {
  const difference = product.currentPrice - product.previousPrice;
  return { difference, percentage: (difference / product.previousPrice) * 100 };
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(price);
}
