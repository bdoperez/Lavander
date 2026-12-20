"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IndicePedido } from "@/components/IndicePedido";
import { SeguimientoPedido } from "@/components/SeguimientoPedido";
import { Lavadora } from "@/components/Ilustraciones";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Aviso, BotonContorno, BotonPrincipal, Campo, EnlaceContorno, Fila, Opciones, Pagina } from "@/components/ui";
import {
  calificar,
  cambiarEstado,
  confirmarRecepcion,
  crearReclamo,
  diferenciaDe,
  estadoPago,
  faltaPagarDiferencia,
  liberacionAutomatica,
  marcarVisto,
  pagarDiferencia,
  promedio,
  repetirPedido,
  tieneNovedad,
  useDatos,
} from "@/lib/datos";
import { cuando, fechaLarga, nombrePreferencia, nombrePrenda, plazoAceptar, plazoVencido, proximosDias } from "@/lib/estados";
import { kilos, pesos } from "@/lib/precios";
import { sector } from "@/lib/sectores";

const MOTIVOS = ["Falta una prenda", "Una prenda llegó dañada", "No llegó a la hora acordada", "Cobro incorrecto", "Otro"];

export function PantallaDetalle() {
  const d = useDatos();
  const params = useSearchParams();
  const id = params.get("id");
  const nuevo = params.get("nuevo") === "1";
  const p = d.pedidos.find((x) => x.id === id && x.clienteId === d.sesion.clienteId);
  const router = useRouter();
  const [resena, setResena] = useState<string | null>(null);
  const [reclamando, setReclamando] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [motivo, setMotivo] = useState("");
  const [detalle, setDetalle] = useState("");
  const [pagando, setPagando] = useState(false);

  // Al abrir el pedido, lo que cambió deja de marcarse como novedad en Mis pedidos.
  const novedad = p ? tieneNovedad(p) : false;
  useEffect(() => {
    if (p && novedad) marcarVisto(p.id);
  }, [p, novedad]);

  if (!p) {
    return (
      <Pagina titulo="No encontramos ese pedido" volver={{ href: "/pedidos", texto: "Mis pedidos" }}>
        <EnlaceContorno href="/pedidos">Ver mis pedidos</EnlaceContorno>
      </Pagina>
    );
  }

  const l = d.lavanderos.find((x) => x.id === p.lavanderoId)!;
  const nombreL = l.nombre.split(" ")[0];
  const precio = p.final ?? p.estimado;
  const diferencia = diferenciaDe(p);
  const porPagar = faltaPagarDiferencia(p);
  const difKg = p.kgReales !== undefined ? Math.round((p.kgReales - p.kgEstimados) * 10) / 10 : 0;
  const reclamo = d.reclamos.find((r) => r.pedidoId === p.id);
  // Para repetir: el mismo día de la semana en que pidió, si el lavandero trabaja ese día en los próximos 7 días.
  const diaSemana = new Date(`${p.fecha}T12:00:00`).getDay();
  const mismoDia = proximosDias(l, 7).find((x) => new Date(`${x.valor}T12:00:00`).getDay() === diaSemana);
  const verDireccion = p.entrega === "en_casa_del_lavandero" && ["aceptado", "retirado", "lavando", "listo"].includes(p.estado);

  return (
    <Pagina
      titulo={`Pedido N.º ${p.numero}`}
      // Los avisos por WhatsApp aún no están conectados: el estado se revisa aquí.
      // Cuando se conecten, este texto puede volver a prometer el aviso.
      bajada={nuevo && p.estado === "solicitado" ? `¡Listo! Le enviamos tu pedido a ${nombreL}. Revisa aquí cuando lo acepte.` : undefined}
      volver={{ href: "/pedidos", texto: "Mis pedidos" }}
      menu={<MenuCuenta />}
      navegacion="pedidos"
      ilustracion={<Lavadora className="h-28 w-28" />}
      accion={
        porPagar ? (
          <BotonPrincipal
            disabled={pagando}
            bajada={pagando ? "Procesando el pago de prueba…" : "Pago de prueba: no se cobra nada real"}
            onClick={() => {
              setPagando(true);
              // Mercado Pago aún no está conectado: el pago es simulado.
              setTimeout(() => {
                pagarDiferencia(p.id);
                setPagando(false);
              }, 700);
            }}
          >
            Pagar la diferencia: {pesos(diferencia)}
          </BotonPrincipal>
        ) : undefined
      }
    >
      <SeguimientoPedido pedido={p} lavandero={l} nota={promedio(d, l.id)} />

      {(p.estado === "entregado" || p.estado === "calificado") && (
        <section aria-labelledby="final" className="relative mb-6 overflow-hidden rounded-[24px] bg-sol-50 px-4 pt-4 pb-5">
          <h2 id="final" className="font-display text-[1.5rem] leading-tight">
            ¡Tu ropa está lista para guardar!
          </h2>
          <p className="mt-1 leading-snug">Gracias por confiar en {nombreL}.</p>

          {/* El pago al lavandero se libera con esta confirmación: por eso va antes de las estrellas. */}
          {!p.recibidoConforme && !reclamo && estadoPago(d, p) === "retenido" && (
            <div className="mt-4 rounded-2xl bg-white px-4 py-4">
              <p className="font-bold">¿Recibiste tu ropa y está todo bien?</p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-tinta-2">
                Al confirmar, le entregamos el pago a {nombreL}. Si no confirmas ni reportas un problema, se lo entregamos{" "}
                {cuando(liberacionAutomatica(p))}.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <BotonContorno className="bg-white" onClick={() => confirmarRecepcion(p.id)}>
                  Sí, recibí todo bien
                </BotonContorno>
                <BotonContorno
                  className="bg-white"
                  onClick={() => {
                    setReclamando(true);
                    document.getElementById("problema")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                >
                  Hay un problema
                </BotonContorno>
              </div>
            </div>
          )}
          {p.recibidoConforme && (
            <p className="mt-3 text-[0.9375rem] leading-snug">Confirmaste que recibiste todo bien. Le entregamos el pago a {nombreL}.</p>
          )}

          {/* Un toque en una estrella ya guarda la nota; la reseña es opcional. */}
          <fieldset className="mt-4">
            <legend className="font-bold">{p.calificacion ? `Le diste ${p.calificacion} de 5` : `¿Cómo te fue con ${nombreL}?`}</legend>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="estrella cursor-pointer">
                  <input
                    type="radio"
                    name="estrellas"
                    className="peer sr-only"
                    checked={p.calificacion === n}
                    onChange={() => calificar(p.id, n, p.resena ?? "")}
                  />
                  <span className="sr-only">{n} de 5</span>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className={`h-12 w-12 ${n <= (p.calificacion ?? 0) ? "text-sol" : "text-tinta/15"} rounded-lg peer-focus-visible:outline-[3px] peer-focus-visible:outline-lavanda`}
                  >
                    <path fill="currentColor" d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" />
                  </svg>
                </label>
              ))}
            </div>
            {!p.calificacion && <p className="mt-1 text-[0.9375rem] text-tinta-2">Toca una estrella: se guarda de inmediato.</p>}
          </fieldset>

          {p.calificacion && (
            <form
              className="aparece mt-4 flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                calificar(p.id, p.calificacion!, (resena ?? "").trim());
                setResena(null);
              }}
            >
              {resena === null ? (
                <p className="leading-snug">
                  {p.resena ? <>Tu reseña: “{p.resena}” </> : null}
                  <button type="button" className="font-bold text-lavanda-oscura underline decoration-2 underline-offset-4" onClick={() => setResena(p.resena ?? "")}>
                    {p.resena ? "Cambiarla" : "Dejar una reseña (opcional)"}
                  </button>
                </p>
              ) : (
                <>
                  <Campo etiqueta="Tu reseña" ayuda="La verán otros clientes en su perfil.">
                    {(pr) => <textarea {...pr} maxLength={280} value={resena} onChange={(e) => setResena(e.target.value)} />}
                  </Campo>
                  <div className="flex gap-3">
                    <BotonContorno type="submit">Guardar reseña</BotonContorno>
                    <BotonContorno type="button" onClick={() => setResena(null)}>
                      Cancelar
                    </BotonContorno>
                  </div>
                </>
              )}
            </form>
          )}

          {l.estado === "aprobado" && l.disponible && (
            <div className="mt-5 border-t border-dashed border-tinta/15 pt-4">
              <p className="font-bold">{mismoDia ? `¿Lo repetimos el ${mismoDia.titulo.toLowerCase()}?` : "¿Repetir este pedido?"}</p>
              <p className="mt-0.5 text-[0.9375rem] leading-snug text-tinta-2">
                Con {nombreL}, {kilos(p.kgReales ? Math.max(2, Math.round(p.kgReales)) : p.kgEstimados)}, la misma ropa y la misma hora.
                Revisas y pagas; nunca te cobramos solo.
              </p>
              <BotonContorno
                className="mt-3 bg-white"
                onClick={() => {
                  if (repetirPedido(p.id, mismoDia?.valor)) router.push(`/pedir/lavandero?id=${l.id}&paso=2&repetir=1`);
                }}
              >
                Repetir con {nombreL}
              </BotonContorno>
            </div>
          )}
        </section>
      )}

      {/* Como en Uber: la tarjeta de arriba ya dice en qué va; la lista completa se abre si la quieres. */}
      {["rechazado", "cancelado"].includes(p.estado) ? (
        <IndicePedido pedido={p} />
      ) : (
        <details className="verificacion tarjeta px-4">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 py-3 font-bold">
            <span className="flex-1">Ver todos los pasos</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="flecha h-4 w-4 shrink-0 text-tinta-2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <IndicePedido pedido={p} plano />
        </details>
      )}

      {/* Cuándo: saber cuánto falta tranquiliza más que saber en qué paso va. */}
      {p.estado === "solicitado" && (
        <div className="mt-4 flex flex-col gap-2">
          {p.estado === "solicitado" &&
            (!plazoVencido(p) ? (
              <Aviso>
                {nombreL} tiene hasta <strong className="font-semibold">{cuando(plazoAceptar(p))}</strong> para aceptarlo. Si no responde, puedes
                cancelar y te devolvemos todo.
              </Aviso>
            ) : (
              <Aviso tono="alerta">
                {nombreL} no respondió a tiempo. Puedes cancelarlo abajo y te devolvemos todo, o seguir esperando.
              </Aviso>
            ))}
        </div>
      )}

      {verDireccion && (
        <div className="mt-6">
          <Aviso tono="exito">
            <strong className="font-semibold">Dónde llevarla:</strong> {l.direccion || `casa de ${nombreL}`}, {sector(l.sectorId).nombre}.
            {l.telefono && <> Celular: {l.telefono}.</>}
          </Aviso>
        </div>
      )}

      {p.kgReales !== undefined && p.final && (
        <section aria-labelledby="peso" className="mt-8">
          <h2 id="peso" className="font-display text-[1.25rem] leading-tight">
            {porPagar ? "Tu ropa pesó más: revisa la diferencia" : "Peso real"}
          </h2>
          <div className={`tarjeta mt-3 p-3 ${porPagar ? "ring-2 ring-sol" : ""}`}>
            <div className="flex gap-4">
              {p.fotoBalanza && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.fotoBalanza} alt={`Foto de la balanza marcando ${kilos(p.kgReales)}`} className="h-32 w-28 shrink-0 rounded-2xl object-cover" />
              )}
              <p className="leading-snug">
                <span className="balanza" role="img" aria-label={`La balanza marca ${kilos(p.kgReales)}`}>
                  <span className="balanza-etiqueta" aria-hidden="true">Balanza</span>
                  <span className="balanza-cifra" aria-hidden="true">{kilos(p.kgReales)}</span>
                </span>
                <span className="mt-1 block">Pediste {kilos(p.kgEstimados)}.</span>
                {diferencia === 0 && <span className="mt-1 block font-semibold">El precio no cambia.</span>}
                {diferencia > 0 && (
                  <span className="mt-1 block font-semibold">
                    {p.diferenciaPagada ? `Pagaste ${pesos(diferencia)} de diferencia.` : `Diferencia por pagar: ${pesos(diferencia)}.`}
                  </span>
                )}
                {diferencia < 0 && <span className="mt-1 block font-semibold">Te devolvemos {pesos(-diferencia)}.</span>}
              </p>
            </div>
            {diferencia !== 0 && (
              <p className="mt-3 border-t border-dashed border-tinta/15 pt-3 text-[0.9375rem] leading-snug text-tinta-2">
                {kilos(Math.abs(difKg))} {diferencia > 0 ? "más" : "menos"} que lo estimado: lavado {pesos(Math.abs(p.final.lavado - p.estimado.lavado))}
                {" + "}servicio {pesos(Math.abs(p.final.servicio - p.estimado.servicio))} = {pesos(Math.abs(diferencia))}. El retiro y despacho no cambia.
                {diferencia > 0 && !p.diferenciaPagada && " No te cobramos nada hasta que tú lo pagues aquí."}
                {diferencia < 0 && " Vuelve al mismo medio con que pagaste (en modo prueba no se mueve dinero real)."}
              </p>
            )}
          </div>
          {p.fotoRopa && (
            <div className="tarjeta mt-3 flex gap-4 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.fotoRopa} alt="Foto de tu ropa al recibirla" className="h-32 w-28 shrink-0 rounded-2xl object-cover" />
              <p className="leading-snug">
                <strong className="block font-semibold">Así la recibió {nombreL}</strong>
                <span className="mt-1 block text-[0.9375rem] text-tinta-2">
                  {p.danosPrevios ? <>Anotó lo que ya traía: “{p.danosPrevios}”</> : "No anotó manchas ni daños previos."}
                </span>
                <span className="mt-1 block text-[0.9375rem] text-tinta-2">Se lava sola, sin mezclarla con ropa de otros clientes.</span>
              </p>
            </div>
          )}
        </section>
      )}

      <section aria-labelledby="resumen" className="mt-8">
        <h2 id="resumen" className="font-display text-[1.25rem] leading-tight">
          Resumen
        </h2>
        <div className="ticket-sombra mt-3">
        <dl className="ticket px-4 pt-5 pb-5">
          <Fila etiqueta="Lavandero" valor={l.nombre} />
          <Fila etiqueta="Ropa" valor={p.prendas.map(nombrePrenda).join(", ")} />
          <Fila etiqueta={p.entrega === "domicilio" ? "Retiro" : "La llevas"} valor={`${fechaLarga(p.fecha)}, ${p.franja}`} />
          <Fila etiqueta={`Lavado (${kilos(precio.kg)} × ${pesos(precio.tarifaKg)})`} valor={pesos(precio.lavado)} />
          <Fila etiqueta="Retiro y despacho" valor={precio.traslado ? pesos(precio.traslado) : "Sin costo"} />
          <Fila etiqueta="Servicio Lavander" valor={pesos(precio.servicio)} />
          <Fila etiqueta={p.final ? "Total final" : "Total estimado"} valor={pesos(precio.total)} fuerte />
          {porPagar && <Fila etiqueta="Ya pagaste" valor={pesos(p.estimado.total)} />}
        </dl>
        </div>
        {p.preferencias && p.preferencias.length > 0 && (
          <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">Cuidados que pediste: {p.preferencias.map(nombrePreferencia).join(", ").toLowerCase()}.</p>
        )}
        {p.notas && <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">Tus indicaciones: {p.notas}</p>}
        {["solicitado", "aceptado", "retirado", "lavando", "listo"].includes(p.estado) && (
          <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">
            Tu pago queda protegido: {nombreL} lo recibe cuando confirmas que te llegó todo bien.
          </p>
        )}
        {p.pagado && (
          <EnlaceContorno href={`/pedidos/comprobante?id=${p.id}`} className="mt-4">
            Ver comprobante
          </EnlaceContorno>
        )}
      </section>

      {p.estado === "solicitado" && (
        <section aria-labelledby="cancelar" className="tarjeta mt-8 px-4 py-4">
          <h2 id="cancelar" className="font-bold">
            ¿Te arrepentiste?
          </h2>
          <p className="mt-1 leading-snug">Puedes cancelar mientras {nombreL} no lo acepte. Te devolvemos todo el pago.</p>
          {confirmando ? (
            <div className="aparece mt-3" role="group" aria-labelledby="confirmar-cancelar">
              <p id="confirmar-cancelar" className="font-semibold leading-snug">
                ¿Seguro que quieres cancelarlo? {nombreL} ya no lo verá.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <BotonContorno onClick={() => cambiarEstado(p.id, "cancelado")}>Sí, cancelar</BotonContorno>
                <BotonContorno onClick={() => setConfirmando(false)}>No, mantenerlo</BotonContorno>
              </div>
            </div>
          ) : (
            <BotonContorno className="mt-3" onClick={() => setConfirmando(true)}>
              Cancelar pedido
            </BotonContorno>
          )}
        </section>
      )}

      {!["solicitado", "rechazado", "cancelado"].includes(p.estado) && (
        <section aria-labelledby="problema" className="tarjeta mt-8 px-4 py-4">
          <h2 id="problema" className="font-bold">
            ¿Algo salió mal?
          </h2>
          {reclamo ? (
            <p className="mt-2 leading-snug">
              {reclamo.resuelto ? (
                <>Resolvimos tu reclamo: {reclamo.respuesta}</>
              ) : (
                <>
                  Recibimos tu reclamo ({reclamo.motivo.toLowerCase()}). Revisamos las fotos del pedido y lo vemos con {nombreL}; la
                  respuesta aparece aquí. Mientras tanto, el pago queda retenido.
                </>
              )}
            </p>
          ) : reclamando ? (
            <form
              className="aparece mt-3 flex flex-col gap-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (!motivo) return;
                crearReclamo(p.id, motivo, detalle.trim());
                setReclamando(false);
              }}
            >
              <Opciones leyenda="¿Qué pasó?" valor={motivo} onChange={setMotivo} opciones={MOTIVOS.map((m) => ({ valor: m, titulo: m }))} />
              <Campo etiqueta="Cuéntanos más (opcional)">
                {(pr) => <textarea {...pr} maxLength={500} value={detalle} onChange={(e) => setDetalle(e.target.value)} />}
              </Campo>
              <div className="flex gap-3">
                <BotonContorno type="submit" disabled={!motivo}>
                  Enviar reclamo
                </BotonContorno>
                <BotonContorno type="button" onClick={() => setReclamando(false)}>
                  Cancelar
                </BotonContorno>
              </div>
            </form>
          ) : (
            <>
              <p className="mt-1 leading-snug">
                {nombreL} responde por tu ropa si algo se daña o se pierde. Si lo reportas, revisamos las fotos que tomó al recibirla,
                lo vemos con {nombreL} y el pago queda retenido hasta resolverlo.
              </p>
              <BotonContorno className="mt-3" onClick={() => setReclamando(true)}>
                Reportar un problema
              </BotonContorno>
            </>
          )}
        </section>
      )}
    </Pagina>
  );
}
