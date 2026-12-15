import type { Ajustes, Entrega, Precio, Sector } from "./tipos";

export const AJUSTES_INICIALES: Ajustes = {
  // Valores por defecto del piloto; se cambian en Administración.
  comisionPct: 10,
  trasladoCerca: 1500,
  trasladoMedio: 2500,
  kmCerca: 2,
  kmMaximo: 5,
};

/** Tarifa por kilo con que se muestran las ganancias de referencia a quien piensa registrarse (decisión de Bernardo, 14 dic 2026). */
export const TARIFA_REFERENCIA = 2000;

const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });

export function pesos(n: number) {
  return clp.format(Math.round(n));
}

export function kilos(n: number) {
  return `${n.toLocaleString("es-CL", { maximumFractionDigits: 1 })} kg`;
}

// Distancia en línea recta entre dos sectores (fórmula de haversine).
export function distanciaKm(a: Sector, b: Sector) {
  const r = 6371;
  const rad = (g: number) => (g * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(h));
}

export type Tramo = { nombre: string; precio: number } | null;

// El traslado se cobra por tramos (ida y vuelta incluidas), nunca por metro.
export function tramoTraslado(km: number, ajustes: Ajustes): Tramo {
  if (km <= ajustes.kmCerca) return { nombre: `Hasta ${ajustes.kmCerca} km`, precio: ajustes.trasladoCerca };
  if (km <= ajustes.kmMaximo)
    return { nombre: `${ajustes.kmCerca} a ${ajustes.kmMaximo} km`, precio: ajustes.trasladoMedio };
  return null;
}

export function calcularPrecio(opciones: {
  kg: number;
  tarifaKg: number;
  entrega: Entrega;
  km: number;
  ajustes: Ajustes;
  /** Para recalcular un pedido con el % que se le cobró al pedir, aunque el admin lo haya cambiado. */
  comisionPct?: number;
}): Precio {
  const { kg, tarifaKg, entrega, km, ajustes } = opciones;
  const comisionPct = opciones.comisionPct ?? ajustes.comisionPct;
  const lavado = Math.round(kg * tarifaKg);
  const tramo = entrega === "domicilio" ? tramoTraslado(km, ajustes) : null;
  const traslado = tramo ? tramo.precio : 0;
  const servicio = Math.round((lavado * comisionPct) / 100);
  return { kg, tarifaKg, lavado, traslado, servicio, total: lavado + traslado + servicio, comisionPct };
}

/** Cuánto cambia el total por cada kilo de más o de menos (lavado más servicio; el traslado no cambia). */
export function precioPorKilo(tarifaKg: number, comisionPct: number) {
  return tarifaKg + Math.round((tarifaKg * comisionPct) / 100);
}

// Lo que recibe el lavandero: el lavado y el traslado (lo hace él).
export function gananciaLavandero(p: Precio) {
  return p.lavado + p.traslado;
}

/** Precio de 6 kg con retiro y despacho en el tramo cercano: la referencia de la portada. */
export function precioReferencia(tarifaKg: number, ajustes: Ajustes, kg = 6) {
  return calcularPrecio({ kg, tarifaKg, entrega: "domicilio", km: 0, ajustes });
}
