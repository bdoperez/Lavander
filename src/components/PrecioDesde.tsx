"use client";

import { Suspense, use } from "react";
import { browser } from "react-dom";
import { useDatos } from "@/lib/datos";
import { pesos, precioReferencia } from "@/lib/precios";

/** Precio de referencia de la portada, calculado con los lavanderos que hoy reciben pedidos con retiro. */
export function PrecioDesde() {
  return (
    <Suspense fallback={<span aria-hidden="true" className="mt-4 block h-9" />}>
      <Interno />
    </Suspense>
  );
}

function Interno() {
  use(browser("Los datos del modo prueba están en este navegador."));
  const d = useDatos();
  const conRetiro = d.lavanderos.filter((l) => l.estado === "aprobado" && l.disponible && l.haceRetiro);
  const reales = conRetiro.filter((l) => !l.ejemplo);
  // Mientras no haya lavanderos reales, se calcula con los de ejemplo y se dice.
  const base = reales.length ? reales : conRetiro;
  if (!base.length) return <span aria-hidden="true" className="mt-4 block h-9" />;
  const menor = Math.min(...base.map((l) => l.tarifaKg));
  const total = precioReferencia(menor, d.ajustes).total;
  return (
    <p className="mt-4 inline-flex flex-wrap items-baseline gap-x-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-[0.9375rem] leading-snug">
      <span>6 kg con retiro y despacho, desde</span>
      <strong className="font-display text-[1.125rem] tabular-nums">{pesos(total)}</strong>
      {!reales.length && <span className="text-white/75">(lavanderos de ejemplo)</span>}
    </p>
  );
}
