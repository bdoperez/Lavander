"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check } from "@/components/Check";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Retrato } from "@/components/Retrato";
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

  const [kg, setKg] = useState(6);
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

  return (
    <Pagina
      titulo={l.nombre}
      volver={{ href: "/pedir", texto: "Lavanderos" }}
      menu={<MenuCuenta />}
      accion={
        <div>
          <p className="mb-2 flex items-baseline justify-between text-[0.9375rem]">
            <span>
              Total estimado por <strong className="font-semibold">{kilos(kg)}</strong>
            </span>
            <strong className="font-display text-[1.75rem] leading-none tabular-nums">{pesos(precio.total)}</strong>
          </p>
          <BotonPrincipal
            type="submit"
            form="form-pedido"
            bajada={listo ? "Revisas y pagas en el paso siguiente" : "Falta elegir día y hora"}
          >
            Pedir a {l.nombre.split(" ")[0]}
          </BotonPrincipal>
        </div>
      }
    >
      {/* Perfil */}
      <section aria-label="Perfil del lavandero" className="flex gap-4">
        <span className="grid h-28 w-24 shrink-0 place-items-end overflow-hidden rounded-[4px] border-2 border-negro bg-aguamarina">
          {l.selfie ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={l.selfie} alt={`Foto de ${l.nombre}`} className="h-full w-full object-cover" />
          ) : (
            <Retrato className="h-24 w-24 text-aguamarina-oscura" />
          )}
        </span>
        <div className="min-w-0">
          <p className="font-display text-[2rem] leading-none tabular-nums">
            {pesos(l.tarifaKg)}
            <span className="font-sans text-[0.9375rem] font-semibold"> por kilo</span>
          </p>
          <p className="mt-1.5 flex items-center gap-2 text-[0.9375rem]">
            {prom ? (
              <>
                <Estrellas valor={prom} tamano="h-4 w-4" />
                <span className="font-semibold">{prom.toLocaleString("es-CL", { maximumFractionDigits: 1 })}</span>
                <span className="text-negro/75">({resenas.length} reseñas)</span>
              </>
            ) : (
              <span className="font-semibold">Nuevo en Lavander, sin reseñas aún</span>
            )}
          </p>
          <p className="mt-1 text-[0.9375rem] leading-snug text-negro/75">
            {sector(l.sectorId).nombre} · hasta {l.kgPorDia} kg al día ·{" "}
            {l.dias.map((x) => DIAS.find((y) => y.valor === x)?.corto).join(", ")} de {l.horaDesde} a {l.horaHasta}
          </p>
          {l.ejemplo && (
            <span className="mt-1.5 inline-block rounded-[4px] bg-amarillo px-1.5 py-0.5 text-[0.8125rem] font-semibold uppercase">
              Ejemplo
            </span>
          )}
        </div>
      </section>
      {l.presentacion && <p className="mt-4 text-[1.0625rem] leading-snug">“{l.presentacion}”</p>}

      <ul className="mt-4 flex flex-col text-[0.9375rem]">
        {["Cédula y selfie revisadas", "Antecedentes al día", "Responde por tu ropa si algo se daña o se pierde"].map((t) => (
          <li key={t} className="flex items-center gap-2 border-t-2 border-negro/15 py-2">
            <Check className="h-5 w-5 shrink-0 text-aguamarina-oscura" />
            {t}
          </li>
        ))}
      </ul>

      {resenas.length > 0 && (
        <details className="mt-2 border-y-2 border-negro">
          <summary className="cursor-pointer py-3 font-semibold">Ver reseñas ({resenas.length})</summary>
          <ul className="pb-2">
            {resenas.map((r) => (
              <li key={r.id} className="border-t-2 border-negro/15 py-2">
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
          setIntento(true);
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
        <h2 className="font-display text-[2rem] uppercase leading-none">Tu pedido</h2>

        <div>
          <p className="font-semibold" id="kg-etiqueta">
            ¿Cuánta ropa, más o menos?
          </p>
          <p className="mt-0.5 text-[0.9375rem] leading-snug text-negro/75">
            Una carga de lavadora llena pesa cerca de 5 kg. Se cobra el peso real, con foto de la balanza.
          </p>
          <div className="mt-3 flex items-center gap-3" role="group" aria-labelledby="kg-etiqueta">
            <button
              type="button"
              className="presionable boton-contorno h-14 w-14 p-0 text-[1.75rem]"
              aria-label="Un kilo menos"
              disabled={kg <= 2}
              onClick={() => setKg((k) => Math.max(2, k - 1))}
            >
              −
            </button>
            <output aria-live="polite" className="min-w-24 text-center font-display text-[2.75rem] leading-none tabular-nums">
              {kg} kg
            </output>
            <button
              type="button"
              className="presionable boton-contorno h-14 w-14 p-0 text-[1.75rem]"
              aria-label="Un kilo más"
              disabled={kg >= Math.min(20, l.kgPorDia)}
              onClick={() => setKg((k) => Math.min(Math.min(20, l.kgPorDia), k + 1))}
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
          {intento && errores.prendas && <p className="mt-1.5 font-semibold text-rojo">{errores.prendas}</p>}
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

        <div data-error={intento && Boolean(errores.fecha)}>
          <Opciones
            leyenda={entregaFinal === "domicilio" ? "¿Qué día la retira?" : "¿Qué día la llevas?"}
            valor={fecha}
            onChange={setFecha}
            opciones={dias.map((x) => ({ valor: x.valor, titulo: x.titulo }))}
          />
          {intento && errores.fecha && <p className="mt-1.5 font-semibold text-rojo">{errores.fecha}</p>}
        </div>

        <div data-error={intento && Boolean(errores.franja)}>
          <Opciones leyenda="¿A qué hora?" valor={franja} onChange={setFranja} opciones={horarios.map((h) => ({ valor: h, titulo: h }))} />
          {intento && errores.franja && <p className="mt-1.5 font-semibold text-rojo">{errores.franja}</p>}
        </div>

        <Campo etiqueta="Indicaciones (opcional)" ayuda="Manchas, prendas que no van a secadora, conserjería…">
          {(p) => <textarea {...p} maxLength={300} value={notas} onChange={(e) => setNotas(e.target.value)} />}
        </Campo>

        <section aria-labelledby="desglose">
          <h2 id="desglose" className="font-display text-[2rem] uppercase leading-none">
            Precio
          </h2>
          <dl className="mt-3">
            <Fila etiqueta={`Lavado, secado y doblado (${kilos(kg)} × ${pesos(l.tarifaKg)})`} valor={pesos(precio.lavado)} />
            <Fila etiqueta="Retiro y despacho" valor={precio.traslado ? pesos(precio.traslado) : "Sin costo"} />
            <Fila etiqueta={`Servicio Lavander (${d.ajustes.comisionPct}%)`} valor={pesos(precio.servicio)} />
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
