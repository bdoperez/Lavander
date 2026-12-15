"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Toallas } from "@/components/Ilustraciones";
import { Aviso, BotonPrincipal, EnlaceContorno, Fila, IndicadorPasos, Pagina } from "@/components/ui";
import { pagarPedido, useDatos } from "@/lib/datos";
import { cuando, fechaLarga, listaEstimada, nombrePreferencia, nombrePrenda } from "@/lib/estados";
import { kilos, pesos, precioPorKilo } from "@/lib/precios";
import { sector } from "@/lib/sectores";

export function PantallaPago() {
  const d = useDatos();
  const router = useRouter();
  const id = useSearchParams().get("id");
  const p = d.pedidos.find((x) => x.id === id && x.clienteId === d.sesion.clienteId);
  const [pagando, setPagando] = useState(false);

  if (!p) {
    return (
      <Pagina titulo="No encontramos ese pedido" volver={{ href: "/pedir", texto: "Lavanderos" }}>
        <EnlaceContorno href="/pedir">Volver a pedir</EnlaceContorno>
      </Pagina>
    );
  }
  if (p.pagado && !pagando) {
    return (
      <Pagina titulo="Este pedido ya está pagado" volver={{ href: "/pedidos", texto: "Mis pedidos" }}>
        <EnlaceContorno href={`/pedidos/detalle?id=${p.id}`}>Ver cómo va</EnlaceContorno>
      </Pagina>
    );
  }

  const l = d.lavanderos.find((x) => x.id === p.lavanderoId)!;
  const e = p.estimado;
  const porKilo = precioPorKilo(e.tarifaKg, e.comisionPct ?? d.ajustes.comisionPct);

  return (
    <Pagina
      titulo="Revisa y paga"
      bajada="Así queda tu pedido. Puedes volver atrás para cambiar algo."
      volver={{ href: `/pedir/lavandero?id=${l.id}&paso=2`, texto: "Cambiar el pedido" }}
      ilustracion={<Toallas className="h-24 w-24" />}
      accion={
        <BotonPrincipal
          disabled={pagando}
          bajada={pagando ? "Procesando el pago de prueba…" : "Pago de prueba: no se cobra nada real"}
          onClick={() => {
            setPagando(true);
            // Mercado Pago aún no está conectado: el pago es simulado.
            setTimeout(() => {
              pagarPedido(p.id);
              router.push(`/pedidos/detalle?id=${p.id}&nuevo=1`);
            }, 700);
          }}
        >
          Pagar {pesos(e.total)}
        </BotonPrincipal>
      }
    >
      <IndicadorPasos paso={3} />
      <dl className="tarjeta mt-4 px-4 py-3">
        <Fila etiqueta="Lavandero" valor={l.nombre} />
        <Fila etiqueta="Ropa" valor={p.prendas.map(nombrePrenda).join(", ")} />
        {p.preferencias && p.preferencias.length > 0 && <Fila etiqueta="Cuidados" valor={p.preferencias.map(nombrePreferencia).join(", ")} />}
        <Fila etiqueta={p.entrega === "domicilio" ? "Retiro" : "La llevas"} valor={`${fechaLarga(p.fecha)}, ${p.franja}`} />
        <Fila
          etiqueta="Dónde"
          valor={p.entrega === "domicilio" ? "En tu dirección" : `Casa de ${l.nombre.split(" ")[0]}, ${sector(l.sectorId).nombre}`}
        />
        <Fila etiqueta="Lista aprox." valor={`${cuando(listaEstimada(p, l), false).replace(/^el /, "")}, en la tarde`} />
      </dl>

      <h2 className="mt-7 font-display text-[1.25rem] leading-tight">Precio</h2>
      <dl className="tarjeta mt-3 px-4 py-3">
        <Fila etiqueta={`Lavado, secado y doblado (${kilos(e.kg)} × ${pesos(e.tarifaKg)})`} valor={pesos(e.lavado)} />
        <Fila etiqueta="Retiro y despacho" valor={e.traslado ? pesos(e.traslado) : "Sin costo"} />
        <Fila etiqueta={`Servicio Lavander (${e.comisionPct ?? d.ajustes.comisionPct}%)`} valor={pesos(e.servicio)} />
        <Fila etiqueta="Total" valor={pesos(e.total)} fuerte />
      </dl>
      <p className="mt-2.5 text-[0.875rem] leading-snug text-tinta-2">
        El servicio Lavander paga la revisión de cada lavandero, el pago protegido dentro de la app y la ayuda si algo sale mal:
        revisamos las fotos del pedido y hablamos con {l.nombre.split(" ")[0]} por ti.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <Aviso tono="exito">
          <strong className="font-semibold">Tu pago queda protegido.</strong> Se lo entregamos a {l.nombre.split(" ")[0]} solo cuando
          confirmas que recibiste tu ropa y está todo bien. Si hay un problema, lo reportas y el pago espera mientras lo resolvemos.
        </Aviso>
        <Aviso>
          <strong className="font-semibold">Se cobra el peso real.</strong> Al recibir tu ropa, {l.nombre.split(" ")[0]} la pesa
          y te deja la foto de la balanza. Si pesa 1 kg más, pagas {pesos(porKilo)} más; si pesa 1 kg menos, te devolvemos{" "}
          {pesos(porKilo)}. Nunca te cobramos la diferencia sin que la veas y la apruebes en la app.
        </Aviso>
        <Aviso tono="alerta">
          <strong className="font-semibold">Pago de prueba.</strong> Mercado Pago todavía no está conectado, así que este botón
          simula el pago y no te cobra.
        </Aviso>
      </div>
    </Pagina>
  );
}
