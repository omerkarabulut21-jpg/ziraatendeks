import { prisma } from "@/lib/db/prisma";

export async function getProviderHealth() {
  return prisma.providerHealth.findMany({ orderBy: { provider: "asc" } });
}
