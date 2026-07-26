const fallbackSiteUrl = "https://ziraatendeks.vercel.app";

/** The canonical public origin. Set NEXT_PUBLIC_SITE_URL to the production domain in Vercel. */
export function getSiteUrl() {
  const publicUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const configuredUrl = publicUrl && !publicUrl.includes("your-project.vercel.app") ? publicUrl : (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined) || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
  try { return new URL(configuredUrl || fallbackSiteUrl).origin; } catch { return fallbackSiteUrl; }
}

export function getAbsoluteUrl(path = "/") { return new URL(path, `${getSiteUrl()}/`).toString(); }
