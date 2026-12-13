"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { flushSync } from "react-dom";
import { Check } from "@/components/Check";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Avatar } from "@/components/Marca";
import { Aviso, BotonPrincipal, Campo, EnlaceContorno, Estrellas, Fila, Opciones, Pagina } from "@/components/ui";
import { crearPedido, promedio, resenasDe, useDatos } from "@/lib/datos";
import { DIAS, PRENDAS, franjas, proximosDias } from "@/lib/estados";
import { calcularPrecio, distanciaKm, kilos, pesos, tramoTraslado } from "@/lib/precios";
import { sector } from "@/lib/sectores";
import type { Entrega, Prenda } from "@/lib/tipos";

export function PantallaLavandero() {
  const d = useDatos();
  const router = useRouter();
  const id = useSearchParams().get("id");
  const l = d.lavanderos.find((x) => x.id === id && x.estado === "aprobado");
  const cliente = d.clientes.find((c) => c.id === d.sesion.clienteId);

  const [kgElegido, setKg] = useState(6);
  const [prendas, setPrendas] = useState<Prenda[]>(["diaria"]);
  const [entrega, setEntrega] = useState<Entrega | null>(null);
  const [fecha, setFecha] = useState("");
  const [franja, setFranja] = useState("");
  const [notas, setNotas] = useState("");
  const [intento, setIntento] = useState(false);

  if (!l || !cliente) {
    return (
      <Pagina titulo="No encontramos a ese lavandero" volver={{ href: "/pedir", texto: "Lavanderos" }}>
        <p className="text-[1.0625rem]">Puede que ya no esté disponible. Elige otro de la lista.</p>
        <EnlaceContorno href="/pedir" className="mt-6">
          Ver lavanderos
        </EnlaceContorno>
      </Pagina>
    );
  }

  // Nunca más kilos de los que este lavandero recibe al día (mínimo 2).
  const maxKg = Math.max(2, Math.min(20, l.kgPorDia));
  const kg = Math.min(kgElegido, maxKg);
  const km = distanciaKm(sector(cliente.sectorId), sector(l.sectorId));
  const tramo = tramoTraslado(km, d.ajustes);
  const puedeDomicilio = l.haceRetiro && tramo !== null;
  const entregaFinal: Entrega = entrega ?? (puedeDomicilio ? "domicilio" : "en_casa_del_lavandero");
  const precio = calcularPrecio({ kg, tarifaKg: l.tarifaKg, entrega: entregaFinal, km, ajustes: d.ajustes });
  const dias = proximosDias(l);
  const horarios = franjas(l);
  const resenas = resenasDe(d, l.id);
  const prom = promedio(d, l.id);

  const errores = {
    prendas: prendas.length === 0 ? "Elige al menos un tipo de ropa." : null,
    fecha: !fecha ? "Elige el día." : null,
    franja: !franja ? "Elige la franja horaria." : null,
  };
  const listo = !Object.values(errores).some(Boolean);
  const sinHorarios = dias.length === 0 || horarios.length === 0;
  // Qué falta, en palabras, para la línea bajo el botón.
  const faltan = [errores.prendas && "tipo de ropa", errores.fecha && "día", errores.franja && "hora"].filter(Boolean) as string[];
  const falta = faltan.length > 1 ? `${faltan.slice(0, -1).join(", ")} y ${faltan[faltan.length - 1]}` : faltan[0];

  return (
    <Pagina
      titulo={l.nombre}
      volver={{ href: "/pedir", texto: "Lavanderos" }}
      menu={<MenuCuenta />}
      accion={
        <div>
          <p className="mb-2.5 flex items-baseline justify-between text-[0.9375rem] text-tinta-2">
            <span>
              Total estimado por <strong className="font-semibold">{kilos(kg)}</strong>
            </span>
            <strong className="font-display text-[1.5rem] leading-none tabular-nums">{pesos(precio.total)}</strong>
          </p>
          <BotonPrincipal
            type="submit"
            form="form-pedido"
            bajada={listo ? "Revisas y pagas en el paso siguiente" : sinHorarios ? "Sin horarios por ahora" : `Falta elegir ${falta}`}
          >
            Pedir a {l.nombre.split(" ")[0]}
          </BotonPrincipal>
        </div>
      }
    >
      {/* Perfil */}
      <section aria-label="Perfil del lavandero" className="tarjeta relative -mt-1 overflow-hidden px-4 pt-4 pb-4">
        <div className="flex items-center gap-4">
          <Avatar nombre={l.nombre} foto={l.selfie} className="h-[4.5rem] w-[4.5rem] text-[1.75rem] ring-4 ring-sol-50" />
          <div className="min-w-0">
            <p className="font-display text-[1.75rem] leading-none text-lavanda tabular-nums">
              {pesos(l.tarifaKg)}
              <span className="text-[0.9375rem] font-semibold text-tinta-2"> por kilo</span>
            </p>
            <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[0.875rem]">
              {prom ? (
                <>
                  <Estrellas valor={prom} tamano="h-4 w-4" />
                  <span className="font-bold">{prom.toLocaleString("es-CL", { maximumFractionDigits: 1 })}</span>
                  <span className="text-tinta-3">({resenas.length} reseñas)</span>
                </>
              ) : (
                <span className="pildora bg-lavanda-50 text-lavanda-oscura">Nuevo en Lavander, sin reseñas aún</span>
              )}
              {l.ejemplo && <span className="pildora bg-sol-50 text-noche">Ejemplo</span>}
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            ["Sector", sector(l.sectorId).nombre],
            ["Al día", `hasta ${l.kgPorDia} kg`],
            ["Horario", `${l.horaDesde} a ${l.horaHasta}`],
          ].map(([t, v]) => (
            <div key={t} className="rounded-2xl bg-superficie px-2 py-2.5">
              <span className="block text-[0.75rem] font-semibold text-tinta-3">{t}</span>
              <span className="mt-0.5 block text-[0.875rem] font-bold leading-tight">{v}</span>
            </div>
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Días que lava">
          {DIAS.map((x) => {
            const lava = l.dias.includes(x.valor);
            return (
              <li key={x.valor} className={`grid h-8 min-w-8 place-items-center rounded-full px-2 text-[0.8125rem] font-bold ${lava ? "bg-lavanda text-white" : "bg-superficie text-tinta-3"}`}>
                <span className="sr-only">
                  {x.largo}: {lava ? "lava" : "no lava"}
                </span>
                <span aria-hidden="true">{x.corto}</span>
              </li>
            );
          })}
        </ul>
        {l.presentacion && <p className="mt-4 leading-snug text-tinta-2">“{l.presentacion}”</p>}
      </section>

      <ul className="mt-3 flex flex-col gap-2 text-[0.9375rem]">
        {["Cédula y selfie revisadas", "Antecedentes al día", "Responde por tu ropa si algo se daña o se pierde"].map((t) => (
          <li key={t} className="flex items-center gap-2.5 rounded-2xl bg-menta-50 px-3.5 py-2.5 font-semibold">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-menta text-white">
              <Check className="h-3.5 w-3.5" />
            </span>
            {t}
          </li>
        ))}
      </ul>

      {resenas.length > 0 && (
        <details className="tarjeta mt-3 px-4">
          <summary className="cursor-pointer py-3.5 font-bold">Ver reseñas ({resenas.length})</summary>
          <ul className="pb-2">
            {resenas.map((r) => (
              <li key={r.id} className="border-t border-tinta/6 py-2.5">
                <Estrellas valor={r.calificacion ?? 0} tamano="h-4 w-4" />
                {r.resena && <p className="mt-1 leading-snug">{r.resena}</p>}
              </li>
            ))}
          </ul>
        </details>
      )}

      {/* Pedido */}
      <form
        id="form-pedido"
        noValidate
        className="mt-10 flex flex-col gap-8"
        onSubmit={(e) => {
          e.preventDefault();
          // flushSync: los errores tienen que estar en pantalla antes de mover el foco.
          flushSync(() => setIntento(true));
          if (!listo) {
            e.currentTarget.querySelector<HTMLElement>("[data-error='true'] input, [aria-invalid='true']")?.focus();
            return;
          }
          const p = crearPedido({
            clienteId: cliente.id,
            lavanderoId: l.id,
            prendas,
            kgEstimados: kg,
            entrega: entregaFinal,
            fecha,
            franja,
            notas: notas.trim(),
          });
          router.push(`/pedir/pago?id=${p.id}`);
        }}
      >
        <h2 className="font-display text-[1.375rem] leading-tight">Tu pedido</h2>

        <div>
          <p className="font-bold" id="kg-etiqueta">
            ¿Cuánta ropa, más o menos?
          </p>
          <p className="mt-0.5 text-[0.9375rem] leading-snug text-tinta-2">
            Una carga de lavadora llena pesa cerca de 5 kg. Se cobra el peso real, con foto de la balanza.
          </p>
          <div className="tarjeta mt-3 flex items-center justify-between gap-3 px-3 py-3" role="group" aria-labelledby="kg-etiqueta">
            <button
              type="button"
              className="presionable boton-contorno h-12 w-12 rounded-full p-0 text-[1.5rem]"
              aria-label="Un kilo menos"
              disabled={kg <= 2}
              onClick={() => setKg(Math.max(2, kg - 1))}
            >
              −
            </button>
            <output aria-live="polite" className="min-w-24 text-center font-display text-[2.25rem] leading-none tabular-nums">
              {kg} kg
            </output>
            <button
              type="button"
              className="presionable boton-contorno h-12 w-12 rounded-full p-0 text-[1.5rem]"
              aria-label="Un kilo más"
              disabled={kg >= maxKg}
              onClick={() => setKg(Math.min(maxKg, kg + 1))}
            >
              +
            </button>
          </div>
        </div>

        <div data-error={intento && Boolean(errores.prendas)}>
          <Opciones
            leyenda="¿Qué tipo de ropa?"
            multiple
            valor={prendas}
            opciones={PRENDAS}
            onChange={(v) => setPrendas((ps) => (ps.includes(v) ? ps.filter((x) => x !== v) : [...ps, v]))}
          />
          {intento && errores.prendas && <p className="mt-1.5 font-semibold text-error">{errores.prendas}</p>}
        </div>

        <Opciones<Entrega>
          leyenda="¿Cómo le llega tu ropa?"
          valor={entregaFinal}
          onChange={setEntrega}
          opciones={[
            {
              valor: "domicilio",
              titulo: tramo ? `Retiro y despacho: ${pesos(tramo.precio)}` : "Retiro y despacho",
              detalle: !l.haceRetiro
                ? `${l.nombre.split(" ")[0]} no hace retiros.`
                : tramo
                  ? `Pasa a buscarla y te la devuelve. Tramo ${tramo.nombre.toLowerCase()}, ida y vuelta.`
                  : `Estás a más de ${d.ajustes.kmMaximo} km: fuera de su radio de retiro.`,
              deshabilitada: !puedeDomicilio,
            },
            {
              valor: "en_casa_del_lavandero",
              titulo: "La llevo y la retiro yo: sin costo",
              detalle: `En ${sector(l.sectorId).nombre}. Te damos la dirección al aceptar.`,
            },
          ]}
        />

        {sinHorarios && (
          <Aviso tono="alerta">
            {l.nombre.split(" ")[0]} no tiene horarios disponibles en los próximos días. Puedes elegir a otro lavandero de la lista.
          </Aviso>
        )}

        {!sinHorarios && (
          <>
            <div data-error={intento && Boolean(errores.fecha)}>
              <Opciones
                leyenda={entregaFinal === "domicilio" ? "¿Qué día la retira?" : "¿Qué día la llevas?"}
                valor={fecha}
                onChange={setFecha}
                opciones={dias.map((x) => ({ valor: x.valor, titulo: x.titulo }))}
              />
              {intento && errores.fecha && <p className="mt-1.5 font-semibold text-error">{errores.fecha}</p>}
            </div>

            <div data-error={intento && Boolean(errores.franja)}>
              <Opciones leyenda="¿A qué hora?" valor={franja} onChange={setFranja} opciones={horarios.map((h) => ({ valor: h, titulo: h }))} />
              {intento && errores.franja && <p className="mt-1.5 font-semibold text-error">{errores.franja}</p>}
            </div>
          </>
        )}

        <Campo etiqueta="Indicaciones (opcional)" ayuda="Manchas, prendas que no van a secadora, conserjería…">
          {(p) => <textarea {...p} maxLength={300} value={notas} onChange={(e) => setNotas(e.target.value)} />}
        </Campo>

        <section aria-labelledby="desglose">
          <h2 id="desglose" className="font-display text-[1.375rem] leading-tight">
            Precio
          </h2>
          <dl className="tarjeta mt-3 px-4 py-3">
            <Fila etiqueta={`Lavado, secado y doblado (${kilos(kg)} × ${pesos(l.tarifaKg)})`} valor={pesos(precio.lavado)} />
            <Fila etiqueta="Retiro y despacho" valor={precio.traslado ? pesos(precio.traslado) : "Sin costo"} />
            <Fila etiqueta={`Servicio Lavander (${precio.comisionPct}%)`} valor={pesos(precio.servicio)} />
            <Fila etiqueta="Total estimado" valor={pesos(precio.total)} fuerte />
          </dl>
          <div className="mt-4">
            <Aviso>
              Si tu ropa pesa distinto, el total se ajusta al peso real y te mostramos la foto de la balanza antes de lavar.
            </Aviso>
          </div>
        </section>
      </form>
    </Pagina>
  );
}
