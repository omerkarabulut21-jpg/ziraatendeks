import { BelediyeProvider } from "@/lib/providers/belediyeProvider";
import { HksProvider } from "@/lib/providers/hksProvider";
import { IbbProvider } from "@/lib/providers/ibbProvider";
import { BursaProvider } from "@/lib/providers/bursaProvider";
import { AnkaraProvider } from "@/lib/providers/ankaraProvider";
import { IzmirProvider } from "@/lib/providers/izmirProvider";
import type { PriceProvider } from "@/lib/providers/types";

export function getEnabledProviders(): PriceProvider[] {
  if (!process.env.DATABASE_URL) return [];
  const names = (process.env.PRICE_PROVIDERS ?? process.env.PRICE_PROVIDER ?? "BURSA").split(",").map(name => name.trim().toUpperCase()).filter(Boolean);
  return names.map(name => {
    if (name === "HKS") return new HksProvider();
    if (name === "IBB") return new IbbProvider();
    if (name === "BURSA") return new BursaProvider();
    if (name === "ANKARA") return new AnkaraProvider();
    if (name === "IZMIR") return new IzmirProvider();
    if (name === "BELEDIYE") return new BelediyeProvider();
    throw new Error(`Geçersiz provider: ${name}. HKS, IBB, ANKARA, IZMIR, BURSA veya BELEDIYE kullanın.`);
  });
}

export function getConfiguredProviderName() {
  return process.env.DATABASE_URL ? (process.env.PRICE_PROVIDERS ?? process.env.PRICE_PROVIDER ?? "BURSA").toUpperCase() : "Yapılandırılmadı";
}

export function hasConfiguredProviderEndpoint() {
  const names = (process.env.PRICE_PROVIDERS ?? process.env.PRICE_PROVIDER ?? "BURSA").split(",").map(name => name.trim().toUpperCase()).filter(Boolean);
  return names.some(name => name === "BURSA" || (name === "HKS" && Boolean(process.env.HKS_DATA_URL)) || (name === "IBB" && Boolean(process.env.IBB_DATA_URL)) || (name === "ANKARA" && Boolean(process.env.ANKARA_DATA_URL)) || (name === "IZMIR" && Boolean(process.env.IZMIR_DATA_URL)) || (name === "BELEDIYE" && Boolean(process.env.BELEDIYE_DATA_URL)));
}
