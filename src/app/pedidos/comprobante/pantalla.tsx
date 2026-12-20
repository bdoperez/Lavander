"use client";

import { useSearchParams } from "next/navigation";
import { Logo } from "@/components/Marca";
import { MenuCuenta } from "@/components/MenuCuenta";
import { BotonContorno, EnlaceContorno, Fila, Pagina } from "@/components/ui";
import { diferenciaDe, estadoPago, useDatos } from "@/lib/datos";
import { fechaLarga } from "@/lib/estados";
import { kilos, pesos } from "@/lib/precios";

/** Comprobante del pago: lo que pagó, cuándo y a quién, para guardarlo o imprimirlo. */
export function PantallaComprobante() {
  const d = useDatos();
  const id = useSearchParams().get("id");
  const p = d.pedidos.find((x) => x.id === id && x.clienteId === d.sesion.clienteId && x.pagado);

  if (!p) {
    return (
      <Pagina titulo="No encontramos ese comprobante" volver={{ href: "/pedidos", texto: "Mis pedidos" }}>
        <EnlaceContorno href="/pedidos">Ver mis pedidos</EnlaceContorno>
      </Pagina>
    );
  }

  const l = d.lavanderos.find((x) => x.id === p.lavanderoId)!;
  const c = d.clientes.find((x) => x.id === p.clienteId);
  const pagadoEn = p.historial.find((h) => h.estado === "solicitado")?.en ?? p.creadoEn;
  const e = p.estimado;
  const diferencia = diferenciaDe(p);
  const pago = estadoPago(d, p);
  const anulado = ["rechazado", "cancelado"].includes(p.estado);

  return (
    <Pagina titulo="Comprobante" bajada={`Pedido N.º ${p.numero}`} volver={{ href: `/pedidos/detalle?id=${p.id}`, texto: "Tu pedido" }} menu={<MenuCuenta />}>
      <div className="ticket-sombra -mt-1">
      <article className="ticket px-5 pt-7 pb-7" aria-label={`Comprobante del pedido N.º ${p.numero}`}>
        <div className="flex items-start justify-between gap-3">
          <span className="text-[1.375rem]">
            <Logo />
          </span>
          <span className="text-right text-[0.875rem] leading-snug text-tinta-2">
            <span className="ticket-numero block text-[1.75rem] leading-none text-tinta">N.º {p.numero}</span>
            {new Date(pagadoEn).toLocaleString("es-CL", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        <dl className="mt-4 border-t border-dashed border-tinta/15 pt-3">
          {c && <Fila etiqueta="Cliente" valor={c.nombre} />}
          <Fila etiqueta="Lavandero" valor={l.nombre} />
          <Fila etiqueta={p.entrega === "domicilio" ? "Retiro" : "La llevas"} valor={`${fechaLarga(p.fecha)}, ${p.franja}`} />
        </dl>

        <dl className="mt-3 border-t border-dashed border-tinta/15 pt-3">
          <Fila etiqueta={`Lavado (${kilos(e.kg)} × ${pesos(e.tarifaKg)})`} valor={pesos(e.lavado)} />
          <Fila etiqueta="Retiro y despacho" valor={e.traslado ? pesos(e.traslado) : "Sin costo"} />
          <Fila etiqueta="Servicio Lavander" valor={pesos(e.servicio)} />
          <Fila etiqueta="Pagado al pedir" valor={pesos(e.total)} fuerte />
        </dl>

        {p.final && diferencia !== 0 && (
          <dl className="mt-3">
            <Fila
              etiqueta={`Peso real: ${kilos(p.kgReales ?? e.kg)}`}
              valor={diferencia > 0 ? `${p.diferenciaPagada ? "Pagaste" : "Por pagar"} ${pesos(diferencia)}` : `Devuelto ${pesos(-diferencia)}`}
            />
            <Fila etiqueta="Total final" valor={pesos(p.final.total)} fuerte />
          </dl>
        )}

        <p className="mt-4 rounded-2xl bg-superficie px-3.5 py-2.5 text-[0.9375rem] leading-snug">
          {anulado
            ? "Pedido anulado: se devuelve todo el pago."
            : pago === "liberado"
              ? `Pago entregado a ${l.nombre.split(" ")[0]}.`
              : pago === "en_reclamo"
                ? "Pago retenido mientras revisamos tu reclamo."
                : `Pago protegido: se lo entregamos a ${l.nombre.split(" ")[0]} cuando confirmes que recibiste todo bien.`}
        </p>
        <p className="mt-3 text-[0.8125rem] leading-snug text-tinta-3">
          Pago de prueba: Mercado Pago aún no está conectado y no se cobró dinero real. Este comprobante no reemplaza una boleta.
        </p>
      </article>
      </div>

      <BotonContorno className="mt-5 print:hidden" onClick={() => window.print()}>
        Guardar o imprimir
      </BotonContorno>
    </Pagina>
  );
}
