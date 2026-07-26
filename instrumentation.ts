import { getDatabaseStatus } from "@/lib/db/prisma";

export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || !process.env.DATABASE_URL) return;
  const status = await getDatabaseStatus();
  if (!status.connected) console.error(`[startup] ${status.error}`);
  else console.info("[startup] PostgreSQL bağlantısı doğrulandı.");
}
