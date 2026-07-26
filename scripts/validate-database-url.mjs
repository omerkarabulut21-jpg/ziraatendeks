const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("DATABASE_URL is required for the production deployment.");
  process.exit(1);
}

if (databaseUrl !== databaseUrl.trim()) {
  console.error("DATABASE_URL must not contain leading/trailing whitespace or a newline. Re-enter the value in Vercel.");
  process.exit(1);
}

if (/^["']|["']$/.test(databaseUrl)) {
  console.error("DATABASE_URL in Vercel must not include surrounding quotes. Paste only the postgresql://... URL.");
  process.exit(1);
}

let parsed;
try {
  parsed = new URL(databaseUrl);
} catch {
  console.error("DATABASE_URL is not a valid URL. In particular, any reserved characters in the password must be percent-encoded.");
  process.exit(1);
}

if (!['postgresql:', 'postgres:'].includes(parsed.protocol) || !parsed.hostname || !parsed.pathname || parsed.pathname === '/') {
  console.error("DATABASE_URL must use the form postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require.");
  process.exit(1);
}

if (parsed.port && !/^\d+$/.test(parsed.port)) {
  console.error("DATABASE_URL contains an invalid port. Use a numeric port only, or omit it for Neon pooled connections.");
  process.exit(1);
}

console.info(`DATABASE_URL format validated for ${parsed.hostname}/${parsed.pathname.slice(1)}.`);
