import type { Sector } from "./tipos";

// Sectores de Vitacura con su punto central aproximado. Sirven para calcular
// el tramo de traslado mientras no esté conectado Google Maps.
export const SECTORES: Sector[] = [
  { id: "vitacura-centro", nombre: "Vitacura centro", lat: -33.3986, lng: -70.5946 },
  { id: "nueva-costanera", nombre: "Nueva Costanera y Bicentenario", lat: -33.4032, lng: -70.6003 },
  { id: "lo-castillo", nombre: "Lo Castillo", lat: -33.4095, lng: -70.5878 },
  { id: "lo-curro", nombre: "Lo Curro", lat: -33.378, lng: -70.583 },
  { id: "santa-maria", nombre: "Santa María de Manquehue", lat: -33.381, lng: -70.567 },
  { id: "jardin-del-este", nombre: "Jardín del Este", lat: -33.384, lng: -70.548 },
  { id: "tabancura", nombre: "Tabancura", lat: -33.372, lng: -70.548 },
  { id: "las-hualtatas", nombre: "Las Hualtatas", lat: -33.379, lng: -70.539 },
];

export function sector(id: string) {
  return SECTORES.find((s) => s.id === id) ?? SECTORES[0];
}
