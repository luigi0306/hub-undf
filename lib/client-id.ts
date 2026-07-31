/**
 * Gera identificadores para estado local sem exigir um contexto HTTPS.
 * `crypto.randomUUID` não está disponível em alguns navegadores quando o
 * projeto é acessado por um IP da rede local usando HTTP.
 */
export function createClientId(prefix = "local"): string {
  const cryptoApi = globalThis.crypto;

  if (typeof cryptoApi?.randomUUID === "function") {
    return cryptoApi.randomUUID();
  }

  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${timestamp}-${random}`;
}
