import { ProviderUnavailableError } from "@/lib/providers/types";

export async function fetchProviderPayload(provider: string, url: string, apiKey?: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), Number(process.env.PROVIDER_TIMEOUT_MS ?? 15_000));
  try {
    const response = await fetch(url, { headers: { Accept: "application/json, text/html;q=0.9", ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}) }, cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new ProviderUnavailableError(provider, `Kaynak ${response.status} yanıtı verdi.`);
    return response;
  } catch (error) {
    if (error instanceof ProviderUnavailableError) throw error;
    throw new ProviderUnavailableError(provider, error instanceof Error && error.name === "AbortError" ? "Kaynak zaman aşımına uğradı." : "Kaynağa erişilemedi.");
  } finally { clearTimeout(timeout); }
}
