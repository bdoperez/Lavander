"use client";

import Link from "next/link";
import { MenuCuenta } from "@/components/MenuCuenta";
import { EnlaceContorno, EnlacePrincipal, Pagina } from "@/components/ui";
import { faltaPagarDiferencia, tieneNovedad, useDatos } from "@/lib/datos";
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
          <p className="tarjeta px-4 py-5 leading-snug text-tinta-2">
            Aún no tienes pedidos. Elige un lavandero, ves el precio total y pagas en dos pasos.
          </p>
          <div className="mt-6">
            <EnlacePrincipal href="/pedir">Pedir lavado</EnlacePrincipal>
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {pedidos.map((p) => {
            const l = d.lavanderos.find((x) => x.id === p.lavanderoId);
            const novedad = tieneNovedad(p);
            const porPagar = faltaPagarDiferencia(p);
            return (
              <li key={p.id}>
                <Link href={`/pedidos/detalle?id=${p.id}`} className="presionable fila-lavandero tarjeta flex items-center justify-between gap-3 px-4 py-4">
                  <span>
                    <span className="block font-display text-[1.125rem] leading-tight">
                      N.º {p.numero} · {l?.nombre}
                    </span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="pildora bg-lavanda-50 text-lavanda-oscura">{nombreEstado(p.estado, p.entrega)}</span>
                      {porPagar ? (
                        <span className="pildora bg-sol-50 text-noche">Revisa la diferencia por peso</span>
                      ) : (
                        novedad && (
                          <span className="pildora bg-sol-50 text-noche">
                            <span aria-hidden="true" className="punto-novedad" />
                            Novedad
                          </span>
                        )
                      )}
                    </span>
                    <span className="mt-1 block text-[0.875rem] text-tinta-2">{fechaLarga(p.fecha)}</span>
                  </span>
                  <span className="font-display text-[1.125rem] leading-none tabular-nums">{pesos((p.final ?? p.estimado).total)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Pagina>
  );
}
