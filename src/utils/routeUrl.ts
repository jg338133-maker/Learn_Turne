import { ROUTES } from "../data/routes";

/**
 * Una "página" (URL) por tournée.
 *
 * El carnet de tournée lleva un QR impreso, y ese QR tiene que abrir SIEMPRE su
 * tournée, sin depender de cuál se usó la última vez. Para eso la tournée viaja
 * en la URL:
 *
 *   .../Learn_Turne/3d/?t=136     → Tournée 136
 *   .../Learn_Turne/3d/?t=112     → Tournée 112
 *   .../Learn_Turne/3d/?t=119     → Tournée 119
 *   .../Learn_Turne/3d/?t=moleson → Moléson → Montsalvens
 *
 * En web la URL manda sobre lo que hubiera guardado el móvil. En nativo (iOS /
 * Android) no hay `window`, así que todo esto son operaciones nulas.
 */

/** Nombres de parámetro que aceptamos, por comodidad al escribir enlaces a mano. */
const PARAM_KEYS = ["t", "tournee", "tournée", "route", "r"];

/** "Tournée 136", " 136 ", "ruta-2" → "136" / "ruta-2" */
function normalizeKey(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^tourn[eé]e[\s._-]*/, "")
    .replace(/^n[.°º]?[\s]*/, "");
}

/** Traduce lo que venga en la URL al id interno de la ruta (o null). */
export function routeIdFromKey(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const key = normalizeKey(raw);
  if (!key) return null;
  const match = ROUTES.find(
    (r) => r.slug.toLowerCase() === key || r.id.toLowerCase() === key
  );
  return match ? match.id : null;
}

/** Lee la tournée pedida en la URL. Devuelve null si la URL no dice nada. */
export function readRouteFromUrl(): string | null {
  if (typeof window === "undefined" || !window.location) return null;
  try {
    const url = new URL(window.location.href);

    for (const key of PARAM_KEYS) {
      const id = routeIdFromKey(url.searchParams.get(key));
      if (id) return id;
    }

    // También aceptamos el fragmento: #136 o #t=136
    const hash = url.hash.replace(/^#/, "");
    if (hash) {
      const fromHash = new URLSearchParams(hash);
      for (const key of PARAM_KEYS) {
        const id = routeIdFromKey(fromHash.get(key));
        if (id) return id;
      }
      const id = routeIdFromKey(hash);
      if (id) return id;
    }
  } catch {
    // Una URL rara no debe tumbar la app.
  }
  return null;
}

/**
 * Deja la URL apuntando a la tournée activa, sin recargar ni añadir entradas al historial.
 * Así se puede copiar la dirección de la barra y compartir esa tournée.
 */
export function writeRouteToUrl(routeId: string): void {
  if (typeof window === "undefined") return;
  if (!window.history || !window.history.replaceState) return;
  const route = ROUTES.find((r) => r.id === routeId);
  if (!route) return;
  try {
    const url = new URL(window.location.href);
    for (const key of PARAM_KEYS) url.searchParams.delete(key);
    url.searchParams.set("t", route.slug);
    url.hash = "";
    window.history.replaceState(null, "", url.toString());
  } catch {
    // idem: nunca rompemos la app por la URL
  }
}

/** Enlace absoluto de una tournée (para el QR del carnet o para compartir). */
export function routeLink(routeId: string, base: string): string {
  const route = ROUTES.find((r) => r.id === routeId);
  const slug = route ? route.slug : routeId;
  const clean = base.replace(/[?#].*$/, "").replace(/\/+$/, "");
  return `${clean}/?t=${encodeURIComponent(slug)}`;
}
