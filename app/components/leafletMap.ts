import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Location } from "../data/trip";

/** Mapa de OpenStreetMap encuadrado en las paradas. Los colores y el modo oscuro viven en globals.css. */
export function createMap(container: HTMLElement, locations: Location[], padding: number): L.Map {
  const map = L.map(container);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  map.fitBounds(L.latLngBounds(locations.map((l) => [l.lat, l.lng])), {
    padding: [padding, padding],
    maxZoom: 15,
  });
  return map;
}
