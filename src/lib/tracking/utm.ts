/** Parâmetros de atribuição preservados até o checkout. */
export const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "src",
] as const;

const STORAGE_KEY = "pcm_tracking_params";

export type TrackingParams = Partial<Record<(typeof TRACKED_PARAMS)[number], string>>;

/** Lê apenas os parâmetros rastreados de uma query string, sem inventar valores. */
export function pickTrackingParams(search: string): TrackingParams {
  const source = new URLSearchParams(search);
  const out: TrackingParams = {};
  for (const key of TRACKED_PARAMS) {
    const value = source.get(key);
    if (value) out[key] = value;
  }
  return out;
}

/**
 * Anexa os parâmetros ao link de checkout. Parâmetros que já existem no link
 * (por exemplo, adicionados pela UTMify ou pela própria Cakto) são mantidos e
 * nunca duplicados ou sobrescritos.
 */
export function appendTrackingParams(checkoutUrl: string, params: TrackingParams): string {
  const url = new URL(checkoutUrl);
  for (const [key, value] of Object.entries(params)) {
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}

/** Guarda os parâmetros da URL de entrada para o restante da visita. */
export function captureTrackingParams(): void {
  if (typeof window === "undefined") return;
  const fromUrl = pickTrackingParams(window.location.search);
  if (Object.keys(fromUrl).length === 0) return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
  } catch {
    // armazenamento indisponível: a URL atual continua sendo usada
  }
}

/** Parâmetros guardados + os da URL atual (a URL atual tem prioridade). */
export function getTrackingParams(): TrackingParams {
  if (typeof window === "undefined") return {};
  let stored: TrackingParams = {};
  try {
    stored = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? "{}") as TrackingParams;
  } catch {
    stored = {};
  }
  return { ...stored, ...pickTrackingParams(window.location.search) };
}

/**
 * Link final do checkout:
 * 1. parâmetros do link original da Cakto são mantidos;
 * 2. parâmetros que a UTMify adicionou ao botão entram em seguida;
 * 3. UTMs capturadas na chegada completam o que faltar.
 * Nenhuma chave é duplicada ou sobrescrita.
 */
export function buildCheckoutUrl(
  checkoutUrl: string,
  currentHref: string | undefined,
  params: TrackingParams,
): string {
  const url = new URL(checkoutUrl);
  if (currentHref) {
    try {
      const fromButton = new URL(currentHref);
      if (fromButton.origin === url.origin && fromButton.pathname === url.pathname) {
        fromButton.searchParams.forEach((value, key) => {
          if (!url.searchParams.has(key)) url.searchParams.set(key, value);
        });
      }
    } catch {
      // href inválido: ignora
    }
  }
  return appendTrackingParams(url.toString(), params);
}
