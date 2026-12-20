"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { flushSync } from "react-dom";
import { Check } from "@/components/Check";
import { Bolsa, Canasto } from "@/components/Ilustraciones";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Avatar } from "@/components/Marca";
import { SelloVerificado } from "@/components/Verificado";
import { SIMBOLO_PRENDA, SimboloLavado } from "@/components/SimbolosLavado";
import { Aviso, BotonPrincipal, Campo, EnlaceContorno, Estrellas, IndicadorPasos, Opciones, Pagina } from "@/components/ui";
import { borradorDe, entregadosDe, guardarBorrador, promedio, resenasDe, useDatos } from "@/lib/datos";
import { DIAS, PREFERENCIAS, PRENDAS, fechaLarga, franjas, nombreEquipo, nombreNoAcepta, nombrePrenda, proximosDias } from "@/lib/estados";
import { calcularPrecio, distanciaKm, kilos, pesos, tramoTraslado } from "@/lib/precios";
import { sector } from "@/lib/sectores";
import type { Entrega, Lavandero, Preferencia, Prenda } from "@/lib/tipos";

// Cantidades que la gente reconoce sin saber cuánto pesa su ropa.
const CANTIDADES = [
  { kg: 3, titulo: "Una bolsa chica", dibujo: <Bolsa className="h-14 w-14" /> },
  { kg: 6, titulo: "Un canasto", dibujo: <Canasto className="h-14 w-14" /> },
  {
    kg: 10,
    titulo: "Dos canastos",
    dibujo: (
      <span className="relative block h-14 w-16">
        <Canasto className="absolute top-0 left-0 h-12 w-12" />
        <Canasto className="absolute right-0 bottom-0 h-12 w-12" />
      </span>
    ),
  },
];

// Solo se muestra lo que administración revisó de verdad. Cada línea se toca para ver qué se revisó.
function Verificaciones({ l }: { l: Lavandero }) {
  const nombre = l.nombre.split(" ")[0];
  const cuando = l.revisadoEn ? ` el ${fechaLarga(l.revisadoEn).toLowerCase()}` : "";
  const items: { titulo: string; detalle: string; tono: "ok" | "ejemplo" }[] = [];
  if (l.ejemplo) {
    items.push({
      titulo: "Perfil de ejemplo, sin documentos",
      detalle: "Es un lavandero de muestra para probar la app. En los lavanderos reales aquí ves qué documentos revisamos y cuándo.",
      tono: "ejemplo",
    });
  } else {
    if (l.fotoCedula && l.selfie)
      items.push({
        titulo: "Cédula y selfie revisadas",
        detalle: `Comparamos su selfie con la foto de su cédula${cuando}.`,
        tono: "ok",
      });
    if (l.antecedentes)
      items.push({
        titulo: "Antecedentes al día",
        detalle: `Revisamos su certificado de antecedentes${cuando}.`,
        tono: "ok",
      });
  }
  items.push({
    titulo: "Tu pago queda protegido",
    detalle: `Le entregamos el pago a ${nombre} cuando confirmas que recibiste tu ropa y está todo bien. Si hay un problema, lo reportas y el pago espera.`,
    tono: "ok",
  });
  items.push({
    titulo: "Tu ropa se lava sola",
    detalle: `${nombre} lava la ropa de cada cliente por separado, nunca mezclada con la de otros.`,
    tono: "ok",
  });
  items.push({
    titulo: "Pesa y fotografía tu ropa al recibirla",
    detalle: "Ves la foto de la ropa, la de la balanza y cualquier mancha o daño que ya traía, antes de que la lave.",
    tono: "ok",
  });
  items.push({
    titulo: "Responde por tu ropa si algo se daña o se pierde",
    detalle: `Si pasa algo, lo reportas en el pedido y ${nombre} se hace cargo.`,
    tono: "ok",
  });
  return (
    <ul className="mt-3 flex flex-col gap-2 text-[0.9375rem]" aria-label="Lo que revisamos">
      {items.map((t) => (
        <li key={t.titulo}>
          <details className={`verificacion rounded-2xl ${t.tono === "ok" ? "bg-menta-50" : "bg-sol-50"}`}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2.5 px-3.5 py-2.5 font-semibold">
              <span
                aria-hidden="true"
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${t.tono === "ok" ? "bg-menta text-white" : "bg-sol text-noche"}`}
              >
                {t.tono === "ok" ? <Check className="h-3.5 w-3.5" /> : <span className="text-[0.8125rem] font-bold">i</span>}
              </span>
              <span className="flex-1">{t.titulo}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="flecha h-4 w-4 shrink-0 text-tinta-2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="px-3.5 pb-3 pl-12 leading-snug text-tinta-2">{t.detalle}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

export function PantallaLavandero() {
  const d = useDatos();
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get("id");
  const paso: 1 | 2 = params.get("paso") === "2" ? 2 : 1;
  const l = d.lavanderos.find((x) => x.id === id && x.estado === "aprobado");
  const cliente = d.clientes.find((c) => c.id === d.sesion.clienteId);
  // Si ya armó un pedido con este lavandero y volvió sin pagar, sigue donde lo dejó.
  const borrador = l && cliente ? borradorDe(d, cliente.id, l.id) : undefined;

  const [kgElegido, setKg] = useState(() => borrador?.kgEstimados ?? 6);
  const [prendas, setPrendas] = useState<Prenda[]>(() => borrador?.prendas ?? ["diaria"]);
  const [entrega, setEntrega] = useState<Entrega | null>(() => borrador?.entrega ?? null);
  const [fecha, setFecha] = useState(() => borrador?.fecha ?? "");
  const [franja, setFranja] = useState(() => borrador?.franja ?? "");
  const [notas, setNotas] = useState(() => borrador?.notas ?? "");
  const [preferencias, setPreferencias] = useState<Preferencia[]>(() => borrador?.preferencias ?? []);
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
  const entregaFinal: Entrega = entrega === "domicilio" && !puedeDomicilio ? "en_casa_del_lavandero" : (entrega ?? (puedeDomicilio ? "domicilio" : "en_casa_del_lavandero"));
  const precio = calcularPrecio({ kg, tarifaKg: l.tarifaKg, entrega: entregaFinal, km, ajustes: d.ajustes });
  const dias = proximosDias(l);
  const horarios = franjas(l);
  // Un día u hora guardados en el borrador pueden haber dejado de estar disponibles.
  // El primer día disponible queda elegido; la hora la elige la persona (equivocarse ahí es quedar sin nadie en casa).
  const fechaOk = dias.some((x) => x.valor === fecha) ? fecha : (dias[0]?.valor ?? "");
  const franjaOk = horarios.includes(franja) ? franja : "";
  const resenas = resenasDe(d, l.id);
  const prom = promedio(d, l.id);
  const entregados = entregadosDe(d, l.id);
  // Primera vez: le sugerimos partir con poco, para probar sin arriesgar mucha ropa.
  const primeraVez = !d.pedidos.some((p) => p.clienteId === cliente?.id && p.pagado);

  const errores = {
    prendas: prendas.length === 0 ? "Elige al menos un tipo de ropa." : null,
    fecha: !fechaOk ? "Elige el día." : null,
    franja: !franjaOk ? "Elige la hora." : null,
  };
  const sinHorarios = dias.length === 0 || horarios.length === 0;
  const listo1 = !errores.prendas;
  const listo2 = !errores.fecha && !errores.franja && !sinHorarios;
  // Qué falta, en palabras, para la línea bajo el botón.
  const faltan = [errores.fecha && "el día", errores.franja && "la hora"].filter(Boolean) as string[];
  const falta = faltan.join(" y ");
  const nombre = l.nombre.split(" ")[0];
  const urlPaso = (n: 1 | 2) => `/pedir/lavandero?id=${l.id}${n === 2 ? "&paso=2" : ""}`;

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    // flushSync: los errores tienen que estar en pantalla antes de mover el foco.
    flushSync(() => setIntento(true));
    const enfocarError = () => form.querySelector<HTMLElement>("[data-error='true'] input, [aria-invalid='true']")?.focus();
    if (paso === 1) {
      if (!listo1) return enfocarError();
      setIntento(false);
      router.push(urlPaso(2));
      window.scrollTo(0, 0);
      return;
    }
    if (!listo1) {
      router.push(urlPaso(1));
      return;
    }
    if (!listo2) return enfocarError();
    const p = guardarBorrador(
      {
        clienteId: cliente.id,
        lavanderoId: l.id,
        prendas,
        kgEstimados: kg,
        entrega: entregaFinal,
        fecha: fechaOk,
        franja: franjaOk,
        notas: notas.trim(),
        preferencias,
      },
      borrador?.id,
    );
    router.push(`/pedir/pago?id=${p.id}`);
  };

  return (
    <Pagina
      titulo={l.nombre}
      volver={paso === 1 ? { href: "/pedir", texto: "Lavanderos" } : { href: urlPaso(1), texto: "Qué lavas" }}
      menu={<MenuCuenta />}
      accion={
        <div>
          <p className="mb-2.5 flex items-baseline justify-between text-[0.9375rem] text-tinta-2">
            <span>
              Total estimado por <strong className="font-semibold">{kilos(kg)}</strong>
            </span>
            <strong className="font-display text-[1.5rem] leading-none tabular-nums">{pesos(precio.total)}</strong>
          </p>
          {paso === 1 ? (
            <BotonPrincipal type="submit" form="form-pedido" bajada="Luego eliges día y hora">
              Pedir a {nombre}
            </BotonPrincipal>
          ) : (
            <BotonPrincipal
              type="submit"
              form="form-pedido"
              bajada={sinHorarios ? "Sin horarios por ahora" : listo2 ? "En el paso 3 revisas todo antes de pagar" : `Falta elegir ${falta}`}
            >
              Revisar y pagar
            </BotonPrincipal>
          )}
        </div>
      }
    >
      {paso === 1 && (
        <>
        {/* Perfil */}
        <section aria-label="Perfil del lavandero" className="tarjeta relative -mt-1 overflow-hidden px-4 pt-4 pb-4">
          <div className="flex items-center gap-4">
            <Avatar nombre={l.nombre} foto={l.fotoPerfil} className="h-[4.5rem] w-[4.5rem] text-[1.75rem] ring-4 ring-sol-50" />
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
                <SelloVerificado lavandero={l} />
                {l.ejemplo && <span className="pildora bg-sol-50 text-noche">Ejemplo</span>}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              ["Sector", sector(l.sectorId).nombre],
              ["Entregados", entregados === 1 ? "1 pedido" : `${entregados} pedidos`],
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
          <p className="mt-3 text-[0.9375rem] leading-snug">
            {l.equipo && l.equipo.length > 0 && (
              <>
                <strong className="font-semibold">Lava con:</strong> {l.equipo.map(nombreEquipo).join(", ").toLowerCase()}.{" "}
              </>
            )}
            Recibe hasta {l.kgPorDia} kg al día.
          </p>
          {l.noAcepta && l.noAcepta.length > 0 && (
            <p className="mt-3 rounded-2xl bg-durazno-50 px-3.5 py-2.5 text-[0.9375rem] leading-snug">
              <strong className="font-semibold">No recibe:</strong> {l.noAcepta.map(nombreNoAcepta).join(", ").toLowerCase()}.
            </p>
          )}
        </section>

        <Verificaciones l={l} />

        {resenas.length > 0 && (
          <details className="verificacion tarjeta mt-3 px-4">
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 py-3 font-bold">
              <span className="flex-1">Ver reseñas ({resenas.length})</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="flecha h-4 w-4 shrink-0 text-tinta-2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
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
        </>
      )}

      {paso === 2 && (
        <div className="tarjeta -mt-1 flex items-center gap-3 px-4 py-3">
          <Avatar nombre={l.nombre} foto={l.fotoPerfil} className="h-12 w-12 text-[1.25rem] ring-4 ring-sol-50" />
          <p className="min-w-0 flex-1 leading-snug">
            <span className="block font-bold">{kilos(kg)} con {nombre}</span>
            <span className="block text-[0.9375rem] text-tinta-2">{prendas.map(nombrePrenda).join(", ")}</span>
          </p>
          <Link href={urlPaso(1)} className="presionable pildora min-h-11 shrink-0 bg-lavanda-50 px-3.5 text-lavanda-oscura">
            Cambiar
          </Link>
        </div>
      )}

      {/* Pedido, en pasos cortos: qué lavas, cuándo, y revisar y pagar (en la pantalla de pago). */}
      <form id="form-pedido" noValidate className={`flex flex-col gap-8 ${paso === 1 ? "mt-10" : "mt-6"}`} onSubmit={enviar}>
        <div>
          <IndicadorPasos paso={paso} />
          <h2 className="mt-2 font-display text-[1.375rem] leading-tight">{paso === 1 ? "¿Qué lavas?" : "¿Cuándo?"}</h2>
          {borrador && (
            <p className="mt-2 rounded-2xl bg-lavanda-50 px-4 py-3 text-[0.9375rem] leading-snug">
              {borrador.fecha && params.get("repetir") !== "1"
                ? "Seguimos con el pedido que dejaste sin pagar. Cambia lo que quieras y lo actualizamos."
                : "Copiamos tu pedido anterior. Revisa el día y la hora, y pagas en el paso siguiente."}
            </p>
          )}
        </div>

        {paso === 1 && (
          <>
            <fieldset>
              <legend className="font-bold">¿Cuánta ropa, más o menos?</legend>
              <p className="mt-0.5 text-[0.9375rem] leading-snug text-tinta-2">Elige lo que se parece más. No tiene que ser exacto: se cobra el peso real, con foto de la balanza.</p>
              {primeraVez && (
                <p className="mt-2 rounded-2xl bg-sol-50 px-3.5 py-2.5 text-[0.9375rem] leading-snug">
                  <strong className="font-semibold">¿Primera vez?</strong> Puedes partir con una bolsa chica para conocer a {nombre} antes de mandarle más ropa.
                </p>
              )}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {CANTIDADES.map((c) => {
                  const elegida = kg === c.kg;
                  const cabe = c.kg <= maxKg;
                  return (
                    <label
                      key={c.kg}
                      className={`opcion-cantidad tarjeta relative flex cursor-pointer flex-col items-center px-1.5 pt-3 pb-2.5 text-center ${elegida ? "ring-2 ring-lavanda bg-lavanda-50" : ""} ${cabe ? "" : "cursor-not-allowed opacity-50"}`}
                    >
                      <input
                        type="radio"
                        name="cantidad"
                        className="peer sr-only"
                        checked={elegida}
                        disabled={!cabe}
                        onChange={() => setKg(c.kg)}
                      />
                      <span aria-hidden="true" className="grid h-14 place-items-center">
                        {c.dibujo}
                      </span>
                      <span className="mt-1.5 block text-[0.9375rem] font-bold leading-tight">{c.titulo}</span>
                      <span className="mt-0.5 block text-[0.8125rem] leading-tight text-tinta-2">
                        {cabe ? `unos ${c.kg} kg` : `más de lo que recibe al día`}
                      </span>
                      {elegida && (
                        <span aria-hidden="true" className="absolute top-2 right-2 grid h-5 w-5 place-items-center rounded-full bg-lavanda text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-superficie px-3 py-2" role="group" aria-labelledby="kg-etiqueta">
                <span id="kg-etiqueta" className="text-[0.9375rem] font-semibold text-tinta-2">
                  Ajustar kilos
                </span>
                <span className="flex items-center gap-2">
                  <button
                    type="button"
                    className="presionable boton-contorno h-12 w-12 rounded-full p-0 text-[1.5rem]"
                    aria-label="Un kilo menos"
                    disabled={kg <= 2}
                    onClick={() => setKg(Math.max(2, kg - 1))}
                  >
                    −
                  </button>
                  <output aria-live="polite" className="min-w-16 text-center font-display text-[1.5rem] leading-none tabular-nums">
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
                </span>
              </div>
            </fieldset>

        <div data-error={intento && Boolean(errores.prendas)}>
              <Opciones
                leyenda="¿Qué tipo de ropa?"
                multiple
                valor={prendas}
                opciones={PRENDAS.map((o) => ({ ...o, icono: <SimboloLavado tipo={SIMBOLO_PRENDA[o.valor]} /> }))}
                onChange={(v) => setPrendas((ps) => (ps.includes(v) ? ps.filter((x) => x !== v) : [...ps, v]))}
              />
              {intento && errores.prendas && <p className="mt-1.5 font-semibold text-error">{errores.prendas}</p>}
            </div>

            <Opciones<Preferencia>
              leyenda="¿Algún cuidado especial? (opcional)"
              multiple
              valor={preferencias}
              opciones={PREFERENCIAS.map((o) =>
                o.valor === "sin_secadora_delicadas" ? { ...o, icono: <SimboloLavado tipo="sinSecadora" /> } : o.valor === "doblado_por_persona" ? { ...o, icono: <Doblado /> } : { ...o, icono: <Gota tachada={o.valor === "sin_suavizante"} /> },
              )}
              onChange={(v) => setPreferencias((ps) => (ps.includes(v) ? ps.filter((x) => x !== v) : [...ps, v]))}
            />

          </>
        )}

        {paso === 2 && (
          <>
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
                      ? `Pasa a buscarla y te la devuelve. Precio para ${tramo.nombre.toLowerCase()} de distancia, ida y vuelta.`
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
                    valor={fechaOk}
                    onChange={setFecha}
                    opciones={dias.map((x) => ({ valor: x.valor, titulo: x.titulo }))}
                  />
                  {intento && errores.fecha && <p className="mt-1.5 font-semibold text-error">{errores.fecha}</p>}
                </div>

                <div data-error={intento && Boolean(errores.franja)}>
                  <Opciones leyenda="¿A qué hora?" valor={franjaOk} onChange={setFranja} opciones={horarios.map((h) => ({ valor: h, titulo: h }))} />
                  {intento && errores.franja && <p className="mt-1.5 font-semibold text-error">{errores.franja}</p>}
                </div>
              </>
            )}

        <Campo etiqueta="Indicaciones (opcional)" ayuda="Manchas, prendas que no van a secadora, conserjería…">
              {(p) => <textarea {...p} maxLength={300} value={notas} onChange={(e) => setNotas(e.target.value)} />}
            </Campo>

          </>
        )}
      </form>
    </Pagina>
  );
}

/** Íconos de cuidados sin símbolo de etiqueta: gota (detergente, tachada sin suavizante) y ropa doblada. */
function Gota({ tachada }: { tachada?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5c3 3.6 5.5 6.6 5.5 9.8a5.5 5.5 0 0 1-11 0c0-3.2 2.5-6.2 5.5-9.8z" />
      {tachada && <path d="M4.5 4.5l15 15" />}
    </svg>
  );
}

function Doblado() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5h16v4H4zM5 13.5h14v4H5zM6.5 9.5l2-3h7l2 3" />
    </svg>
  );
}
