import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"] });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export type DatabaseStatus = { connected: boolean; type: "PostgreSQL" | "Demo"; error?: string };

/** A lightweight connection probe used at startup and by operational endpoints. */
export async function getDatabaseStatus(): Promise<DatabaseStatus> {
  if (!process.env.DATABASE_URL) return { connected: false, type: "Demo", error: "DATABASE_URL tanımlı değil." };
  try {
    await prisma.$queryRaw`SELECT 1`;
    const tables = await prisma.$queryRaw<Array<{ table_name: string }>>`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('products', 'cities', 'price_history', 'sync_logs', 'provider_health')`;
    const missing = ["products", "cities", "price_history", "sync_logs", "provider_health"].filter(table => !tables.some(row => row.table_name === table));
    if (missing.length) return { connected: false, type: "PostgreSQL", error: `PostgreSQL bağlı ancak migration eksik: ${missing.join(", ")}. Yayın öncesi prisma migrate deploy çalıştırın.` };
    return { connected: true, type: "PostgreSQL" };
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Bilinmeyen bağlantı hatası";
    return { connected: false, type: "PostgreSQL", error: `PostgreSQL bağlantısı kurulamadı: ${detail}` };
  }
}
