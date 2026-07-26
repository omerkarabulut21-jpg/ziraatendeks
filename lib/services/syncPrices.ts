import { getEnabledProviders, hasConfiguredProviderEndpoint } from "@/lib/providers";
import { normalizePrice } from "@/lib/domain/normalize-price";
import { isDemoMode } from "@/lib/services/product-service";
import { getDatabaseStatus, prisma } from "@/lib/db/prisma";
import { PrismaProductRepository } from "@/lib/repositories/prisma-product-repository";

export type SyncResult = { provider: string; received: number; created: number; updated: number; skipped: number; errors: number; durationMs: number; status: "success" | "skipped" | "failed"; error?: string };

export async function syncPrices(date = new Date()): Promise<SyncResult[]> {
  if (isDemoMode) return [{ provider: "database", received: 0, created: 0, updated: 0, skipped: 0, errors: 1, durationMs: 0, status: "failed", error: "DATABASE_URL tanımlı değil; sahte veri veya mock provider kullanılmaz." }];
  const database = await getDatabaseStatus();
  if (!database.connected) return [{ provider: "database", received: 0, created: 0, updated: 0, skipped: 0, errors: 1, durationMs: 0, status: "failed", error: database.error }];
  if (!hasConfiguredProviderEndpoint()) return [{ provider: "configuration", received: 0, created: 0, updated: 0, skipped: 0, errors: 0, durationMs: 0, status: "skipped", error: "Senkronizasyon bekleniyor: gerçek provider endpoint'i yapılandırılmadı." }];
  const repository = new PrismaProductRepository();
  let providers;
  try { providers = getEnabledProviders(); } catch (error) { return [{ provider: "configuration", received: 0, created: 0, updated: 0, skipped: 0, errors: 1, durationMs: 0, status: "failed", error: error instanceof Error ? error.message : "Sağlayıcı yapılandırma hatası" }]; }
  const results = await Promise.all(providers.map(async provider => {
    const startedAt = new Date();
    const log = await prisma.syncLog.create({ data: { provider: provider.name, status: "running", startedAt } });
    let result: SyncResult;
    try { const records = await provider.fetchDailyPrices(date); let created = 0; let updated = 0; let skipped = 0; let errors = 0; for (const raw of records) { const record = normalizePrice(raw); if (!record) { skipped++; continue; } try { const outcome = await repository.upsertDailyPrice(record, provider.name); if (outcome === "created") created++; else updated++; } catch { errors++; } } result = { provider: provider.name, received: records.length, created, updated, skipped, errors, durationMs: Date.now() - startedAt.getTime(), status: errors ? "failed" : "success" }; }
    catch (error) { const message = error instanceof Error ? error.message : "Bilinmeyen hata"; result = { provider: provider.name, received: 0, created: 0, updated: 0, skipped: 0, errors: 1, durationMs: Date.now() - startedAt.getTime(), status: "failed", error: message }; }
    await prisma.syncLog.update({ where: { id: log.id }, data: { status: result.status, received: result.received, created: result.created, updated: result.updated, skipped: result.skipped, errors: result.errors, durationMs: result.durationMs, details: result.error, finishedAt: new Date() } });
    const total = result.received || 1;
    await prisma.providerHealth.upsert({ where: { provider: provider.name }, create: { provider: provider.name, lastStatus: result.status, successRate: ((result.received - result.errors - result.skipped) / total) * 100, averageLatencyMs: result.durationMs, missingRecords: result.skipped, errorCount: result.errors, lastCheckedAt: new Date(), lastError: result.error }, update: { lastStatus: result.status, successRate: ((result.received - result.errors - result.skipped) / total) * 100, averageLatencyMs: result.durationMs, missingRecords: result.skipped, errorCount: { increment: result.errors }, lastCheckedAt: new Date(), lastError: result.error } });
    return result;
  }));
  return results;
}
