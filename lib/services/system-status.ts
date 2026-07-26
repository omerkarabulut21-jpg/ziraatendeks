import { getDatabaseStatus, prisma } from "@/lib/db/prisma";
import { getConfiguredProviderName } from "@/lib/providers";
import { isDemoMode } from "@/lib/services/product-service";

export const APP_VERSION = process.env.APP_VERSION ?? "1.0.0";
export const BUILD_TIME = process.env.BUILD_TIME ?? "Yerel geliştirme";

export async function getSystemStatus() {
  const database = await getDatabaseStatus();
  let lastSynchronization: Date | null = null;
  if (database.connected) {
    lastSynchronization = (await prisma.syncLog.findFirst({ where: { status: "success" }, orderBy: { finishedAt: "desc" }, select: { finishedAt: true } }))?.finishedAt ?? null;
  }
  return { database, provider: getConfiguredProviderName(), demoMode: isDemoMode, lastSynchronization, buildTime: BUILD_TIME, version: APP_VERSION };
}
