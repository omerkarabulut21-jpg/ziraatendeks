-- Production schema for Neon or Supabase PostgreSQL.
CREATE TABLE IF NOT EXISTS "products" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "unit" TEXT NOT NULL DEFAULT 'kg',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "products_slug_key" ON "products"("slug");

CREATE TABLE IF NOT EXISTS "cities" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "cities_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "cities_name_key" ON "cities"("name");
CREATE UNIQUE INDEX IF NOT EXISTS "cities_slug_key" ON "cities"("slug");

CREATE TABLE IF NOT EXISTS "price_history" (
  "id" TEXT NOT NULL,
  "productId" TEXT NOT NULL,
  "cityId" TEXT NOT NULL,
  "marketName" TEXT NOT NULL,
  "minimumPrice" DECIMAL(10,2) NOT NULL,
  "maximumPrice" DECIMAL(10,2) NOT NULL,
  "averagePrice" DECIMAL(10,2) NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'TRY',
  "recordedOn" DATE NOT NULL,
  "source" TEXT NOT NULL,
  "capturedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "price_history_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "price_history_productId_cityId_recordedOn_source_key" ON "price_history"("productId", "cityId", "recordedOn", "source");
CREATE INDEX IF NOT EXISTS "price_history_productId_recordedOn_idx" ON "price_history"("productId", "recordedOn");
CREATE INDEX IF NOT EXISTS "price_history_cityId_recordedOn_idx" ON "price_history"("cityId", "recordedOn");
ALTER TABLE "price_history" ADD CONSTRAINT "price_history_productId_fkey" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "price_history" ADD CONSTRAINT "price_history_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "cities"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE IF NOT EXISTS "sync_logs" (
  "id" TEXT NOT NULL,
  "provider" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "received" INTEGER NOT NULL DEFAULT 0,
  "created" INTEGER NOT NULL DEFAULT 0,
  "updated" INTEGER NOT NULL DEFAULT 0,
  "skipped" INTEGER NOT NULL DEFAULT 0,
  "errors" INTEGER NOT NULL DEFAULT 0,
  "durationMs" INTEGER NOT NULL DEFAULT 0,
  "details" TEXT,
  "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "finishedAt" TIMESTAMP(3),
  CONSTRAINT "sync_logs_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "sync_logs_startedAt_idx" ON "sync_logs"("startedAt");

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
