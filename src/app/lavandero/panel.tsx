"use client";

import Link from "next/link";
import { useState } from "react";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Aviso, BotonPrincipal, CampoFoto, EnlaceContorno, Pagina } from "@/components/ui";
import { editarLavandero, promedio, reenviarRegistro, useDatos } from "@/lib/datos";
import { fechaLarga, nombreEstado, tiempoParaAceptar } from "@/lib/estados";
import { gananciaLavandero, kilos, pesos } from "@/lib/precios";
import { sector } from "@/lib/sectores";
import type { Documento, Lavandero, Pedido } from "@/lib/tipos";

const EN_CURSO = ["aceptado", "retirado", "lavando", "listo"];
const HECHOS = ["entregado", "calificado"];

export function Panel({ lavandero: l }: { lavandero: Lavandero }) {
  const d = useDatos();
  const nombre = l.nombre.split(" ")[0];

  if (l.estado === "en_revision") {
    return (
      <Pagina tono="noche" titulo="Estamos revisando tu registro" menu={<MenuCuenta />}>
        <p className="text-[1.0625rem] leading-snug">
          Gracias, {nombre}. Revisamos tu cédula, tu selfie y tus antecedentes antes de que recibas pedidos. Vuelve a esta página para
          ver el resultado: aquí aparece apenas terminemos.
        </p>
        <dl className="tarjeta mt-6 px-4 py-1">
          <Dato etiqueta="Tarifa" valor={`${pesos(l.tarifaKg)} por kilo`} />
          <Dato etiqueta="Hasta" valor={`${kilos(l.kgPorDia)} al día`} />
          <Dato etiqueta="Retiro y despacho" valor={l.haceRetiro ? "Sí" : "No"} />
          <Dato etiqueta="Sector" valor={sector(l.sectorId).nombre} />
        </dl>
        <div className="mt-6">
          <Aviso tono="alerta">
            <strong className="font-semibold">Modo prueba:</strong> puedes aprobarte tú mismo entrando como administración desde Cuenta.
          </Aviso>
        </div>
      </Pagina>
    );
  }

  if (l.estado === "rechazado") return <Corregir lavandero={l} />;

  const mios = d.pedidos.filter((p) => p.lavanderoId === l.id && p.pagado);
  const nuevos = mios.filter((p) => p.estado === "solicitado");
  const enCurso = mios.filter((p) => EN_CURSO.includes(p.estado));
  const hechos = mios.filter((p) => HECHOS.includes(p.estado)).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const ganado = hechos.reduce((s, p) => s + gananciaLavandero(p.final ?? p.estimado), 0);
  const nota = promedio(d, l.id);

  return (
    <Pagina tono="noche" titulo={`Hola, ${nombre}`} bajada="Modo lavandero" menu={<MenuCuenta />}>
      {/* Lo urgente primero: pedidos que esperan respuesta, con el tiempo que queda. */}
      {nuevos.length > 0 ? (
        <section aria-labelledby="nuevos" className="-mt-1 rounded-[24px] bg-sol-50 px-4 pt-4 pb-4">
          <h2 id="nuevos" className="font-display text-[1.375rem] leading-tight">
            {nuevos.length === 1 ? "Un pedido espera tu respuesta" : `${nuevos.length} pedidos esperan tu respuesta`}
          </h2>
          <ul className="mt-3 flex flex-col gap-2.5">
            {nuevos.map((p) => (
              <FilaPedido key={p.id} pedido={p} urgente />
            ))}
          </ul>
        </section>
      ) : (
        <p className="-mt-1 rounded-2xl bg-superficie px-4 py-4 leading-snug text-tinta-2">
          No tienes pedidos nuevos. Cuando llegue uno, aparece aquí arriba.
        </p>
      )}

      <Lista titulo="En curso" vacio="Nada en curso." pedidos={enCurso} />

      <label className="opcion tarjeta mt-8 flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5">
        <span>
          <span className="block font-bold">{l.disponible ? "Recibiendo pedidos" : "Pausado"}</span>
          <span className="block text-[0.9375rem] leading-snug text-tinta-2">
            {l.disponible ? "Apareces en la lista de lavanderos." : "No apareces en la lista hasta que lo actives."}
          </span>
        </span>
        <input
          type="checkbox"
          role="switch"
          className="peer sr-only"
          checked={l.disponible}
          onChange={(e) => editarLavandero(l.id, { disponible: e.target.checked })}
        />
        <span
          aria-hidden="true"
          className={`interruptor relative h-8 w-14 shrink-0 rounded-full transition-colors ${l.disponible ? "bg-menta" : "bg-tinta/15"}`}
        >
          <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-[left] ${l.disponible ? "left-7" : "left-1"}`} />
        </span>
      </label>

      <section aria-labelledby="ganancias" className="mt-10">
        <h2 id="ganancias" className="font-display text-[1.25rem] leading-tight">
          Tus números
        </h2>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <Cifra valor={String(hechos.length)} etiqueta="Entregados" />
          <Cifra valor={String(enCurso.length)} etiqueta="En curso" borde />
          <Cifra valor={pesos(ganado)} etiqueta="Ganado" borde chico />
        </div>
      </section>

      {hechos.length > 0 && <Lista titulo="Entregados" pedidos={hechos.slice(0, 10)} />}

      <section aria-labelledby="mi-servicio" className="mt-10">
        <h2 id="mi-servicio" className="font-display text-[1.25rem] leading-tight">
          Mi servicio
        </h2>
        <dl className="tarjeta mt-3 px-4 py-1">
          <Dato etiqueta="Tarifa" valor={`${pesos(l.tarifaKg)} por kilo`} />
          <Dato etiqueta="Hasta" valor={`${kilos(l.kgPorDia)} al día`} />
          <Dato etiqueta="Retiro y despacho" valor={l.haceRetiro ? "Sí" : "No"} />
          <Dato etiqueta="Horario" valor={`${l.horaDesde} a ${l.horaHasta}`} />
          {nota && <Dato etiqueta="Nota de clientes" valor={`${nota.toLocaleString("es-CL", { maximumFractionDigits: 1 })} de 5`} />}
        </dl>
        <div className="mt-4">
          <EnlaceContorno href="/lavandero/servicio">Cambiar tarifa y horario</EnlaceContorno>
        </div>
      </section>
    </Pagina>
  );
}

function Cifra({ valor, etiqueta, borde, chico }: { valor: string; etiqueta: string; borde?: boolean; chico?: boolean }) {
  return (
    <div className={`tarjeta px-3 py-3 ${borde ? "" : "bg-sol-50! shadow-none!"}`}>
      <span className={`block font-display leading-none tabular-nums ${chico ? "pt-1 text-[1.125rem]" : "text-[1.75rem]"}`}>{valor}</span>
      <span className="mt-1.5 block text-[0.8125rem] font-semibold text-tinta-2">{etiqueta}</span>
    </div>
  );
}

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-tinta/6 py-2.5 last:border-b-0">
      <dt className="text-tinta-2">{etiqueta}</dt>
      <dd className="font-semibold">{valor}</dd>
    </div>
  );
}

function Lista({ titulo, vacio, pedidos }: { titulo: string; vacio?: string; pedidos: Pedido[] }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-[1.25rem] leading-tight">{titulo}</h2>
      {pedidos.length === 0 ? (
        <p className="mt-3 rounded-2xl bg-superficie px-4 py-4 leading-snug text-tinta-2">{vacio}</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2.5">
          {pedidos.map((p) => (
            <FilaPedido key={p.id} pedido={p} />
          ))}
        </ul>
      )}
    </section>
  );
}

function FilaPedido({ pedido: p, urgente }: { pedido: Pedido; urgente?: boolean }) {
  const d = useDatos();
  const c = d.clientes.find((x) => x.id === p.clienteId);
  const precio = p.final ?? p.estimado;
  const queda = urgente ? tiempoParaAceptar(p) : null;
  return (
    <li>
      <Link
        href={`/lavandero/pedido?id=${p.id}`}
        className={`presionable fila-lavandero tarjeta flex items-center justify-between gap-3 px-4 py-3.5 ${urgente ? "ring-2 ring-sol" : ""}`}
      >
        <span className="min-w-0">
          <span className="block font-bold">
            N.º {p.numero} · {c?.nombre.split(" ")[0] ?? "Cliente de ejemplo"}
          </span>
          {urgente ? (
            <span className="mt-1 block">
              <span className="pildora bg-sol text-noche">{queda ? `Quedan ${queda} para responder` : "Pasó el plazo para responder"}</span>
            </span>
          ) : (
            <span className="block text-[0.9375rem] leading-snug text-tinta-2">{nombreEstado(p.estado, p.entrega)}</span>
          )}
          <span className="mt-0.5 block text-[0.9375rem] leading-snug text-tinta-2">
            {fechaLarga(p.fecha)}, {p.franja}
          </span>
        </span>
        <span className="shrink-0 text-right">
          <span className="block font-display text-[1.125rem] leading-none text-menta-oscura tabular-nums">{pesos(gananciaLavandero(precio))}</span>
          <span className="mt-1 block text-[0.8125rem] text-tinta-3">{kilos(p.kgReales ?? p.kgEstimados)}</span>
        </span>
      </Link>
    </li>
  );
}

const NOMBRES_DOCUMENTO: Record<Documento, { titulo: string; ayuda: string; camara: "user" | "environment" }> = {
  fotoCedula: { titulo: "Frente de tu cédula", ayuda: "Que se lean tu nombre, RUT y foto.", camara: "environment" },
  selfie: { titulo: "Tu selfie", ayuda: "De frente, con buena luz y sin lentes de sol.", camara: "user" },
  antecedentes: { titulo: "Certificado de antecedentes", ayuda: "Vigente, a tu nombre.", camara: "environment" },
};

// Tras un rechazo: el motivo, solo los documentos que fallaron y un botón para reenviar.
function Corregir({ lavandero: l }: { lavandero: Lavandero }) {
  const porCorregir: Documento[] = l.documentosRechazados?.length ? l.documentosRechazados : ["fotoCedula", "selfie", "antecedentes"];
  const [nuevos, setNuevos] = useState<Partial<Record<Documento, string>>>({});
  const [intento, setIntento] = useState(false);
  const faltan = porCorregir.filter((doc) => !nuevos[doc]);
  return (
    <Pagina
      tono="noche"
      titulo="Corrige tu registro"
      bajada="Cambia solo lo que falló y lo revisamos de nuevo."
      menu={<MenuCuenta />}
      accion={
        <BotonPrincipal
          type="submit"
          form="form-corregir"
          bajada={faltan.length ? `Falta subir ${faltan.length === 1 ? "1 documento" : `${faltan.length} documentos`}` : "Lo revisamos de nuevo antes de que recibas pedidos"}
        >
          Enviar de nuevo a revisión
        </BotonPrincipal>
      }
    >
      <Aviso tono="alerta">
        <strong className="font-semibold">Por qué no lo aprobamos:</strong> {l.motivoRechazo || "No pudimos verificar tus documentos."}
      </Aviso>
      <form
        id="form-corregir"
        noValidate
        className="mt-6 flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          setIntento(true);
          if (faltan.length) return;
          reenviarRegistro(l.id, nuevos);
        }}
      >
        {porCorregir.map((doc) => (
          <CampoFoto
            key={doc}
            etiqueta={NOMBRES_DOCUMENTO[doc].titulo}
            ayuda={NOMBRES_DOCUMENTO[doc].ayuda}
            camara={NOMBRES_DOCUMENTO[doc].camara}
            valor={nuevos[doc]}
            onChange={(v) => setNuevos((n) => ({ ...n, [doc]: v }))}
            error={intento && !nuevos[doc] ? "Sube una foto nueva de este documento." : null}
          />
        ))}
      </form>
      {l.documentosRechazados?.length ? (
        <p className="mt-6 text-[0.9375rem] leading-snug text-tinta-2">El resto de tu registro queda como estaba.</p>
      ) : null}
    </Pagina>
  );
}
