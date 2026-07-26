export type ExternalPriceRecord = {
  productName: string;
  category: string;
  cityName: string;
  citySlug: string;
  marketName: string;
  minimumPrice: number;
  maximumPrice: number;
  averagePrice: number;
  currency: string;
  unit: string;
  recordedOn: Date;
};

export interface PriceProvider {
  readonly name: string;
  fetchDailyPrices(date: Date): Promise<ExternalPriceRecord[]>;
}

export class ProviderUnavailableError extends Error {
  constructor(provider: string, message = "Resmi veri kaynağı henüz yapılandırılmadı.") { super(`${provider}: ${message}`); this.name = "ProviderUnavailableError"; }
}
