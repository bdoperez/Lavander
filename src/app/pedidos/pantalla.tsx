"use client";

import Link from "next/link";
import { MenuCuenta } from "@/components/MenuCuenta";
import { EnlaceContorno, EnlacePrincipal, Pagina } from "@/components/ui";
import { useDatos } from "@/lib/datos";
import { fechaLarga, nombreEstado } from "@/lib/estados";
import { pesos } from "@/lib/precios";

export function PantallaPedidos() {
  const d = useDatos();
  const cliente = d.clientes.find((c) => c.id === d.sesion.clienteId);

  if (!cliente) {
    return (
      <Pagina titulo="Mis pedidos" bajada="Ingresa como cliente para ver tus pedidos." volver={{ href: "/", texto: "Portada" }}>
        <EnlaceContorno href="/pedir">Pedir lavado</EnlaceContorno>
      </Pagina>
    );
  }

  const pedidos = d.pedidos
    .filter((p) => p.clienteId === cliente.id && p.pagado)
    .sort((a, b) => b.creadoEn.localeCompare(a.creadoEn));

  return (
    <Pagina titulo="Mis pedidos" volver={{ href: "/pedir", texto: "Lavanderos" }} menu={<MenuCuenta />}>
      {pedidos.length === 0 ? (
        <div>
          <p className="border-y-2 border-negro py-6 text-[1.0625rem] leading-snug">
            Aún no tienes pedidos. Elige un lavandero, ves el precio total y pagas en dos pasos.
          </p>
          <div className="mt-6">
            <EnlacePrincipal href="/pedir">Pedir lavado</EnlacePrincipal>
          </div>
        </div>
      ) : (
        <ul className="border-t-[3px] border-negro">
          {pedidos.map((p) => {
            const l = d.lavanderos.find((x) => x.id === p.lavanderoId);
            return (
              <li key={p.id} className="border-b-2 border-negro">
                <Link href={`/pedidos/detalle?id=${p.id}`} className="fila-lavandero flex items-center justify-between gap-3 py-4">
                  <span>
                    <span className="block font-display text-[1.5rem] uppercase leading-none">
                      N.º {p.numero} · {l?.nombre}
                    </span>
                    <span className="mt-1 block font-semibold">{nombreEstado(p.estado, p.entrega)}</span>
                    <span className="block text-[0.9375rem] text-negro/75">{fechaLarga(p.fecha)}</span>
                  </span>
                  <span className="font-display text-[1.5rem] leading-none tabular-nums">{pesos((p.final ?? p.estimado).total)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Pagina>
  );
}
