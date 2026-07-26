-- Backward-compatible production upgrade for databases created before provider quality tracking.
ALTER TABLE "sync_logs" ADD COLUMN IF NOT EXISTS "durationMs" INTEGER NOT NULL DEFAULT 0;

DROP INDEX IF EXISTS "price_history_productId_cityId_recordedOn_key";
CREATE UNIQUE INDEX IF NOT EXISTS "price_history_productId_cityId_recordedOn_source_key"
  ON "price_history"("productId", "cityId", "recordedOn", "source");
CREATE INDEX IF NOT EXISTS "price_history_productId_recordedOn_idx"
  ON "price_history"("productId", "recordedOn");

CREATE TABLE IF NOT EXISTS "provider_health" (
  "id" TEXT NOT NULL,
  "provider" TEXT NOT NULL,
  "lastStatus" TEXT NOT NULL,
  "successRate" DECIMAL(5,2) NOT NULL,
  "averageLatencyMs" INTEGER NOT NULL DEFAULT 0,
  "missingRecords" INTEGER NOT NULL DEFAULT 0,
  "errorCount" INTEGER NOT NULL DEFAULT 0,
  "lastCheckedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lastError" TEXT,
  CONSTRAINT "provider_health_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "provider_health_provider_key" ON "provider_health"("provider");
