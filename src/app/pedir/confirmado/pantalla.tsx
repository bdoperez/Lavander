"use client";

import { useSearchParams } from "next/navigation";
import { Check } from "@/components/Check";
import { Avatar } from "@/components/Marca";
import { MenuCuenta } from "@/components/MenuCuenta";
import { EnlaceContorno, EnlacePrincipal, Pagina } from "@/components/ui";
import { SelloVerificado } from "@/components/Verificado";
import { useDatos } from "@/lib/datos";
import { cuando, fechaLarga, listaEstimada, plazoAceptar } from "@/lib/estados";
import { pesos } from "@/lib/precios";

/** Justo después de pagar: el pedido quedó hecho, qué viene ahora y dónde seguirlo. */
export function PantallaConfirmado() {
  const d = useDatos();
  const id = useSearchParams().get("id");
  const p = d.pedidos.find((x) => x.id === id && x.clienteId === d.sesion.clienteId && x.pagado);

  if (!p) {
    return (
      <Pagina titulo="No encontramos ese pedido" volver={{ href: "/pedidos", texto: "Mis pedidos" }}>
        <EnlaceContorno href="/pedidos">Ver mis pedidos</EnlaceContorno>
      </Pagina>
    );
  }

  const l = d.lavanderos.find((x) => x.id === p.lavanderoId)!;
  const nombre = l.nombre.split(" ")[0];
  const enCasa = p.entrega === "en_casa_del_lavandero";
  const pasos = [
    `${nombre} acepta tu pedido antes de ${cuando(plazoAceptar(p))}. Si no responde, puedes cancelarlo y te devolvemos todo.`,
    enCasa
      ? `Llevas tu ropa el ${fechaLarga(p.fecha).toLowerCase()}, entre ${p.franja.replace(" a ", " y ")}.`
      : `Pasa a buscar tu ropa el ${fechaLarga(p.fecha).toLowerCase()}, entre ${p.franja.replace(" a ", " y ")}.`,
    `La pesa al recibirla; si el peso cambia, ves el total ajustado en tu pedido. Tendrías tu ropa lista aprox. ${cuando(listaEstimada(p, l), false)} en la tarde.`,
    `Tu pago de ${pesos(p.estimado.total)} queda protegido: se lo entregamos a ${nombre} cuando confirmes que recibiste todo bien.`,
  ];

  return (
    <Pagina
      titulo="Pedido confirmado"
      bajada={`Pedido N.º ${p.numero}. Lo puedes seguir paso a paso en Mis pedidos.`}
      menu={<MenuCuenta />}
      ilustracion={
        <span className="relative">
          <span aria-hidden="true" className="burbujas-suben">
            {[
              ["18%", "10px", "520ms"],
              ["70%", "14px", "600ms"],
              ["42%", "8px", "700ms"],
              ["88%", "9px", "760ms"],
              ["5%", "12px", "820ms"],
            ].map(([x, t, d]) => (
              <span key={x} style={{ "--x": x, "--t": t, "--d": d } as React.CSSProperties} />
            ))}
          </span>
          <span className="sello-confirmado grid h-20 w-20 place-items-center rounded-full bg-white text-menta shadow-[var(--sombra-tarjeta)]">
          <Check className="h-10 w-10" medir />
          </span>
        </span>
      }
      accion={
        <div className="flex flex-col gap-3">
          <EnlacePrincipal href={`/pedidos/detalle?id=${p.id}`} bajada="Ves cada paso, con fotos y horarios">
            Seguir mi pedido
          </EnlacePrincipal>
        </div>
      }
    >
      <div className="tarjeta -mt-1 flex items-center gap-3.5 px-4 py-4">
        <Avatar nombre={l.nombre} foto={l.fotoPerfil} className="h-14 w-14 text-[1.375rem] ring-4 ring-lavanda-50" />
        <p className="min-w-0 flex-1 leading-snug">
          <span className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[1.125rem] leading-tight">{l.nombre}</span>
            <SelloVerificado lavandero={l} />
          </span>
          <span className="mt-0.5 block text-[0.9375rem] text-tinta-2">Lava tu ropa sola, sin mezclarla con la de otros clientes.</span>
        </p>
      </div>

      <section aria-labelledby="que-sigue" className="mt-8">
        <h2 id="que-sigue" className="font-display text-[1.25rem] leading-tight">
          Lo que viene
        </h2>
        <ol className="tarjeta mt-3 px-4 py-1">
          {pasos.map((t, i) => (
            <li key={t} className="flex gap-3 border-b border-tinta/6 py-3 leading-snug last:border-b-0">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lavanda-50 text-[0.875rem] font-extrabold text-lavanda tabular-nums">
                {i + 1}
              </span>
              <span className="pt-0.5 text-[0.9375rem]">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      <EnlaceContorno href={`/pedidos/comprobante?id=${p.id}`} className="mt-6">
        Ver comprobante
      </EnlaceContorno>
    </Pagina>
  );
}
