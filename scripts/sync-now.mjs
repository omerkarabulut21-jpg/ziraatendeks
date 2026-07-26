import { loadEnvConfig } from "@next/env";
import createJiti from "jiti";

loadEnvConfig(process.cwd());
const jiti = createJiti(import.meta.url, { alias: { "@": process.cwd() }, interopDefault: true });

try {
  const { syncPrices } = await jiti.import("../lib/services/syncPrices");
  const results = await syncPrices();
  console.log(JSON.stringify({ ranAt: new Date().toISOString(), results }, null, 2));
  if (results.some(result => result.status === "failed")) process.exitCode = 1;
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
