"use client";

import Link from "next/link";
import { FormCliente } from "@/components/FormCliente";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Retrato } from "@/components/Retrato";
import { Estrellas, Pagina } from "@/components/ui";
import { promedio, resenasDe, useDatos } from "@/lib/datos";
import { distanciaKm, pesos, tramoTraslado } from "@/lib/precios";
import { sector } from "@/lib/sectores";

export function PantallaPedir() {
  const d = useDatos();
  const cliente = d.clientes.find((c) => c.id === d.sesion.clienteId);

  if (!cliente) {
    return (
      <Pagina
        titulo="Pedir lavado"
        bajada="Primero tus datos, para calcular el traslado y avisarte cómo va tu ropa."
        volver={{ href: "/", texto: "Portada" }}
      >
        <FormCliente />
      </Pagina>
    );
  }

  const casa = sector(cliente.sectorId);
  const lavanderos = d.lavanderos
    .filter((l) => l.estado === "aprobado" && l.disponible)
    .map((l) => ({ l, km: distanciaKm(casa, sector(l.sectorId)) }))
    .sort((a, b) => a.km - b.km);
  const activos = d.pedidos.filter((p) => p.clienteId === cliente.id && !["calificado", "rechazado", "cancelado"].includes(p.estado) && p.pagado);

  return (
    <Pagina
      titulo="Elige tu lavandero"
      bajada={
        <>
          Hola, {cliente.nombre.split(" ")[0]}. Ordenados por cercanía a {casa.nombre}. El precio es por kilo y lo ves completo antes de confirmar.
        </>
      }
      menu={<MenuCuenta />}
    >
      {activos.length > 0 && (
        <Link
          href="/pedidos"
          className="presionable mb-6 flex items-center justify-between gap-3 rounded-[6px] border-[3px] border-negro bg-aguamarina px-4 py-3"
        >
          <span>
            <span className="block font-semibold">
              {activos.length === 1 ? "Tienes un pedido en curso" : `Tienes ${activos.length} pedidos en curso`}
            </span>
            <span className="block text-[0.9375rem]">Ver cómo va</span>
          </span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}

      {lavanderos.length === 0 ? (
        <p className="border-y-2 border-negro py-6 text-[1.0625rem] leading-snug">
          Todavía no hay lavanderos disponibles en Vitacura. Estamos aprobando los primeros registros; vuelve pronto.
        </p>
      ) : (
        <ul className="border-t-[3px] border-negro">
          {lavanderos.map(({ l, km }) => {
            const prom = promedio(d, l.id);
            const n = resenasDe(d, l.id).length;
            const tramo = tramoTraslado(km, d.ajustes);
            return (
              <li key={l.id} className="border-b-2 border-negro">
                <Link href={`/pedir/lavandero?id=${l.id}`} className="fila-lavandero flex gap-4 py-4">
                  <span className="grid h-20 w-16 shrink-0 place-items-end overflow-hidden rounded-[4px] border-2 border-negro bg-aguamarina">
                    {l.selfie ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={l.selfie} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <Retrato className="h-16 w-16 text-aguamarina-oscura" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-[1.75rem] uppercase leading-none">{l.nombre}</span>
                      <span className="shrink-0 font-display text-[1.5rem] leading-none tabular-nums">
                        {pesos(l.tarifaKg)}
                        <span className="font-sans text-[0.8125rem] font-semibold"> /kg</span>
                      </span>
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9375rem]">
                      {prom ? (
                        <>
                          <Estrellas valor={prom} tamano="h-4 w-4" />
                          <span className="font-semibold">{prom.toLocaleString("es-CL", { maximumFractionDigits: 1 })}</span>
                          <span className="text-negro/75">({n})</span>
                        </>
                      ) : (
                        <span className="font-semibold">Nuevo en Lavander</span>
                      )}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-negro/75">
                      {sector(l.sectorId).nombre} · {km < 0.5 ? "en tu sector" : `a ${km.toLocaleString("es-CL", { maximumFractionDigits: 1 })} km`}
                      {" · "}
                      {l.haceRetiro ? (tramo ? `retiro ${pesos(tramo.precio)}` : "fuera del radio de retiro") : "solo dejar y retirar"}
                    </span>
                    {l.ejemplo && (
                      <span className="mt-1.5 inline-block rounded-[4px] bg-amarillo px-1.5 py-0.5 text-[0.8125rem] font-semibold uppercase">
                        Ejemplo
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Pagina>
  );
}
