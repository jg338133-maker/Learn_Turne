import { RouteStop } from "../types";
import { ROUTE_STOPS } from "./testRoute";
import { ROUTE2_STOPS } from "./route2";
import { ROUTE3_STOPS } from "./route3";
import { ROUTE4_STOPS } from "./route4";

/**
 * Catálogo de recorridos disponibles en la app.
 *
 * Cada recorrido tiene su propia lista de paradas (en orden). Los paquetes del
 * día y la posición NO van aquí: se cargan a mano y se guardan por separado para
 * cada ruta (ver App.tsx / AsyncStorage).
 *
 * Ruta 1 = recorrido real geocodificado (Moléson → Montsalvens, 238 paradas).
 * Rutas 2 y 3 = pendientes: se rellenarán con las direcciones de sus fotos,
 * geocodificadas con OpenStreetMap igual que la primera.
 */
export type Route = {
  id: string;
  /**
   * Identificador corto y estable que viaja en la URL: una "pagina" por
   * tournee (?t=136). El QR del carnet de tournee apunta a este slug, asi que
   * NO se cambia una vez impreso un carnet.
   */
  slug: string;
  name: string;
  stops: RouteStop[];
};

export const ROUTES: Route[] = [
  {
    id: "moleson-montsalvens",
    slug: "moleson",
    name: "Moléson → Montsalvens",
    stops: ROUTE_STOPS,
  },
  {
    id: "ruta-2",
    slug: "136",
    name: "Tournée 136",
    stops: ROUTE2_STOPS,
  },
  {
    id: "ruta-3",
    slug: "112",
    name: "Tournée 112",
    stops: ROUTE3_STOPS,
  },
  {
    id: "ruta-4",
    slug: "119",
    name: "Tournée 119",
    stops: ROUTE4_STOPS,
  },
];
