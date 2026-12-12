"use client";

import Link from "next/link";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Aviso, EnlaceContorno, Pagina } from "@/components/ui";
import { editarLavandero, promedio, useDatos } from "@/lib/datos";
import { fechaLarga, nombreEstado } from "@/lib/estados";
import { gananciaLavandero, kilos, pesos } from "@/lib/precios";
import { sector } from "@/lib/sectores";
import type { Lavandero, Pedido } from "@/lib/tipos";

const EN_CURSO = ["aceptado", "retirado", "lavando", "listo"];
const HECHOS = ["entregado", "calificado"];

export function Panel({ lavandero: l }: { lavandero: Lavandero }) {
  const d = useDatos();
  const nombre = l.nombre.split(" ")[0];

  if (l.estado === "en_revision") {
    return (
      <Pagina titulo="Estamos revisando tu registro" menu={<MenuCuenta />}>
        <p className="text-[1.0625rem] leading-snug">
          Gracias, {nombre}. Revisamos tu cédula, tu selfie y tus antecedentes antes de que recibas pedidos. Te avisamos por WhatsApp
          y correo apenas terminemos la revisión.
        </p>
        <dl className="mt-6 border-t-[3px] border-negro">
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

  if (l.estado === "rechazado") {
    return (
      <Pagina titulo="No pudimos aprobar tu registro" menu={<MenuCuenta />}>
        <p className="text-[1.0625rem] leading-snug">{l.motivoRechazo || "No pudimos verificar tus documentos."}</p>
        <p className="mt-3 leading-snug">Corrige lo que falta y vuelve a enviarlo. Lo revisamos de nuevo.</p>
        <div className="mt-6">
          <button
            type="button"
            className="presionable boton-contorno"
            onClick={() => editarLavandero(l.id, { estado: "en_revision", motivoRechazo: undefined })}
          >
            Enviar de nuevo a revisión
          </button>
        </div>
      </Pagina>
    );
  }

  const mios = d.pedidos.filter((p) => p.lavanderoId === l.id && p.pagado);
  const nuevos = mios.filter((p) => p.estado === "solicitado");
  const enCurso = mios.filter((p) => EN_CURSO.includes(p.estado));
  const hechos = mios.filter((p) => HECHOS.includes(p.estado)).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const ganado = hechos.reduce((s, p) => s + gananciaLavandero(p.final ?? p.estimado), 0);
  const nota = promedio(d, l.id);

  return (
    <Pagina titulo={`Hola, ${nombre}`} menu={<MenuCuenta />}>
      <div className="grid grid-cols-3 border-y-[3px] border-negro">
        <Cifra valor={String(nuevos.length)} etiqueta="Nuevos" />
        <Cifra valor={String(enCurso.length)} etiqueta="En curso" borde />
        <Cifra valor={pesos(ganado)} etiqueta="Ganado" borde chico />
      </div>

      <label className="opcion mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-[6px] border-[3px] border-negro px-4 py-3">
        <span>
          <span className="block font-semibold">{l.disponible ? "Recibiendo pedidos" : "Pausado"}</span>
          <span className="block text-[0.9375rem] leading-snug text-negro/75">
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
          className={`interruptor relative h-8 w-14 shrink-0 rounded-full border-[3px] border-negro ${l.disponible ? "bg-aguamarina" : "bg-negro/15"}`}
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-negro ${l.disponible ? "left-[1.6rem]" : "left-0.5"}`} />
        </span>
      </label>

      <Lista titulo="Pedidos nuevos" vacio="No tienes pedidos nuevos. Te avisamos por WhatsApp cuando llegue uno." pedidos={nuevos} />
      <Lista titulo="En curso" vacio="Nada en curso." pedidos={enCurso} />
      {hechos.length > 0 && <Lista titulo="Entregados" pedidos={hechos.slice(0, 10)} />}

      <section aria-labelledby="mi-servicio" className="mt-10">
        <h2 id="mi-servicio" className="font-display text-[2rem] uppercase leading-none">
          Mi servicio
        </h2>
        <dl className="mt-3 border-t-[3px] border-negro">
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
    <div className={`px-3 py-3 ${borde ? "border-l-2 border-negro/20" : ""}`}>
      <span className={`block font-display leading-none tabular-nums ${chico ? "text-[1.5rem]" : "text-[2.5rem]"}`}>{valor}</span>
      <span className="mt-1 block text-[0.9375rem] font-semibold">{etiqueta}</span>
    </div>
  );
}

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b-2 border-negro/15 py-2">
      <dt>{etiqueta}</dt>
      <dd className="font-semibold">{valor}</dd>
    </div>
  );
}

function Lista({ titulo, vacio, pedidos }: { titulo: string; vacio?: string; pedidos: Pedido[] }) {
  const d = useDatos();
  return (
    <section className="mt-8">
      <h2 className="font-display text-[2rem] uppercase leading-none">{titulo}</h2>
      {pedidos.length === 0 ? (
        <p className="mt-3 border-y-2 border-negro/15 py-4 leading-snug">{vacio}</p>
      ) : (
        <ul className="mt-3 border-t-[3px] border-negro">
          {pedidos.map((p) => {
            const c = d.clientes.find((x) => x.id === p.clienteId);
            const precio = p.final ?? p.estimado;
            return (
              <li key={p.id} className="border-b-2 border-negro">
                <Link href={`/lavandero/pedido?id=${p.id}`} className="fila-lavandero flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0">
                    <span className="block font-semibold">
                      N.º {p.numero} · {c?.nombre.split(" ")[0] ?? "Cliente de ejemplo"}
                    </span>
                    <span className="block text-[0.9375rem] leading-snug text-negro/75">
                      {nombreEstado(p.estado, p.entrega)} · {fechaLarga(p.fecha)}, {p.franja}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-[1.5rem] leading-none tabular-nums">{pesos(gananciaLavandero(precio))}</span>
                    <span className="block text-[0.8125rem] text-negro/75">{kilos(p.kgReales ?? p.kgEstimados)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
