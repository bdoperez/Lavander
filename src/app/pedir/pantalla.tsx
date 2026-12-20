"use client";

import Link from "next/link";
import { FormCliente } from "@/components/FormCliente";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Avatar } from "@/components/Marca";
import { SelloVerificado } from "@/components/Verificado";
import { Estrellas, Pagina, Seccion } from "@/components/ui";
import { entregadosDe, faltaPagarDiferencia, promedio, resenasDe, tieneNovedad, useDatos } from "@/lib/datos";
import { calcularPrecio, distanciaKm, pesos, tramoTraslado } from "@/lib/precios";
import { sector } from "@/lib/sectores";

export function PantallaPedir() {
  const d = useDatos();
  const cliente = d.clientes.find((c) => c.id === d.sesion.clienteId);

  if (!cliente) {
    return (
      <Pagina
        titulo="Pedir lavado"
        bajada="Primero tus datos, para calcular el retiro y despacho y coordinar con tu lavandero."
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
  const conNovedad = d.pedidos.filter((p) => p.clienteId === cliente.id && (tieneNovedad(p) || faltaPagarDiferencia(p)));

  return (
    <Pagina
      titulo="Elige tu lavandero"
      bajada={
        <>
          Hola, {cliente.nombre.split(" ")[0]}. Ordenados por cercanía a {casa.nombre}. El precio es por kilo y lo ves completo antes de confirmar.
        </>
      }
      menu={<MenuCuenta />}
      navegacion="pedir"
    >
      {(activos.length > 0 || conNovedad.length > 0) && (
        <Link href="/pedidos" className="presionable relative mb-6 flex items-center gap-3 overflow-hidden rounded-[20px] bg-noche px-4 py-3.5 text-white">
          <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sol text-noche">
            {conNovedad.length > 0 && <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-noche bg-durazno" />}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="3" width="14" height="18" rx="3" />
              <circle cx="12" cy="13" r="4" />
              <path d="M8 6.5h.01M11 6.5h2" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold">
              {conNovedad.length > 0
                ? conNovedad.length === 1
                  ? "Hay una novedad en tu pedido"
                  : `Hay novedades en ${conNovedad.length} pedidos`
                : activos.length === 1
                  ? "Tienes un pedido en curso"
                  : `Tienes ${activos.length} pedidos en curso`}
            </span>
            <span className="block text-[0.875rem] text-white/90">{conNovedad.length > 0 ? "Ver qué cambió" : "Ver cómo va"}</span>
          </span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-sol" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}

      <Seccion titulo="Lavanderos cerca">
        {lavanderos.length === 0 ? (
          <p className="tarjeta px-4 py-5 leading-snug text-tinta-2">
            Todavía no hay lavanderos disponibles en Vitacura. Estamos aprobando los primeros registros; vuelve pronto.
          </p>
        ) : (
          <>
          {lavanderos.some(({ l }) => l.ejemplo) && (
            <p className="mb-3 flex items-start gap-2 rounded-2xl bg-sol-50 px-3.5 py-2.5 text-[0.9375rem] leading-snug">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sol" />
              Son lavanderos de ejemplo para probar la app: no son personas reales.
            </p>
          )}
          <ul className="flex flex-col gap-3">
            {lavanderos.map(({ l, km }) => {
              const prom = promedio(d, l.id);
              const n = resenasDe(d, l.id).length;
              const tramo = tramoTraslado(km, d.ajustes);
              return (
                <li key={l.id}>
                  <Link href={`/pedir/lavandero?id=${l.id}`} className="presionable fila-lavandero tarjeta flex gap-3.5 px-4 py-4">
                    <Avatar nombre={l.nombre} foto={l.fotoPerfil} className="h-14 w-14 text-[1.375rem] ring-4 ring-lavanda-50" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate font-display text-[1.125rem] leading-tight">{l.nombre}</span>
                        <span className="shrink-0 font-display text-[1.125rem] leading-tight text-lavanda tabular-nums">
                          {pesos(l.tarifaKg)}
                          <span className="text-[0.8125rem] font-semibold text-tinta-2"> /kg</span>
                        </span>
                      </span>
                      {/* Como el precio del viaje en Uber: cuánto saldría un pedido típico, no solo la tarifa. */}
                      <span className="mt-0.5 block text-right text-[0.8125rem] font-semibold text-tinta-2 tabular-nums">
                        6 kg {l.haceRetiro && tramo ? "con retiro" : "llevándola tú"}:{" "}
                        {pesos(calcularPrecio({ kg: 6, tarifaKg: l.tarifaKg, entrega: l.haceRetiro && tramo ? "domicilio" : "en_casa_del_lavandero", km, ajustes: d.ajustes }).total)}
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.875rem]">
                        {prom ? (
                          <>
                            <Estrellas valor={prom} tamano="h-3.5 w-3.5" />
                            <span className="font-bold">{prom.toLocaleString("es-CL", { maximumFractionDigits: 1 })}</span>
                            <span className="text-tinta-3">({n})</span>
                          </>
                        ) : (
                          <span className="pildora bg-lavanda-50 text-lavanda-oscura">Nuevo en Lavander</span>
                        )}
                        <SelloVerificado lavandero={l} />
                        {entregadosDe(d, l.id) > 0 && <span className="text-tinta-3">· {entregadosDe(d, l.id)} pedidos</span>}
                      </span>
                      <span className="mt-1.5 block text-[0.875rem] leading-snug text-tinta-2">
                        {sector(l.sectorId).nombre} · {km < 0.5 ? "en tu sector" : `a ${km.toLocaleString("es-CL", { maximumFractionDigits: 1 })} km`}
                        {" · "}
                        {l.haceRetiro ? (tramo ? `retiro ${pesos(tramo.precio)}` : "fuera del radio de retiro") : "solo dejar y retirar"}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          </>
        )}
      </Seccion>
    </Pagina>
  );
}
