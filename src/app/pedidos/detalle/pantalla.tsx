"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { IndicePedido } from "@/components/IndicePedido";
import { Lavadora } from "@/components/Ilustraciones";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Aviso, BotonContorno, BotonPrincipal, Campo, EnlaceContorno, Fila, Opciones, Pagina } from "@/components/ui";
import { calificar, cambiarEstado, crearReclamo, useDatos } from "@/lib/datos";
import { fechaLarga, nombrePrenda } from "@/lib/estados";
import { kilos, pesos } from "@/lib/precios";
import { sector } from "@/lib/sectores";

const MOTIVOS = ["Falta una prenda", "Una prenda llegó dañada", "No llegó a la hora acordada", "Cobro incorrecto", "Otro"];

export function PantallaDetalle() {
  const d = useDatos();
  const params = useSearchParams();
  const id = params.get("id");
  const nuevo = params.get("nuevo") === "1";
  const p = d.pedidos.find((x) => x.id === id && x.clienteId === d.sesion.clienteId);
  const [estrellas, setEstrellas] = useState(0);
  const [resena, setResena] = useState("");
  const [reclamando, setReclamando] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [motivo, setMotivo] = useState("");
  const [detalle, setDetalle] = useState("");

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
  const diferencia = p.final ? p.final.total - p.estimado.total : 0;
  const reclamo = d.reclamos.find((r) => r.pedidoId === p.id);
  const entregado = p.estado === "entregado" || p.estado === "calificado";
  const verDireccion = p.entrega === "en_casa_del_lavandero" && ["aceptado", "retirado", "lavando", "listo"].includes(p.estado);

  return (
    <Pagina
      titulo={`Pedido N.º ${p.numero}`}
      bajada={nuevo && p.estado === "solicitado" ? `¡Listo! Le avisamos a ${nombreL}. Te escribimos por WhatsApp cuando lo acepte.` : undefined}
      volver={{ href: "/pedidos", texto: "Mis pedidos" }}
      menu={<MenuCuenta />}
      ilustracion={<Lavadora className="h-28 w-28" />}
    >
      <IndicePedido pedido={p} />

      {verDireccion && (
        <div className="mt-6">
          <Aviso tono="exito">
            <strong className="font-semibold">Dónde llevarla:</strong> {l.direccion || `casa de ${nombreL}`}, {sector(l.sectorId).nombre}.
            {l.telefono && <> Celular: {l.telefono}.</>}
          </Aviso>
        </div>
      )}

      {p.kgReales !== undefined && (
        <section aria-labelledby="peso" className="mt-8">
          <h2 id="peso" className="font-display text-[1.25rem] leading-tight">
            Peso real
          </h2>
          <div className="tarjeta mt-3 flex gap-4 p-3">
            {p.fotoBalanza && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.fotoBalanza} alt={`Foto de la balanza marcando ${kilos(p.kgReales)}`} className="h-32 w-28 shrink-0 rounded-2xl object-cover" />
            )}
            <p className="leading-snug">
              <span className="block font-display text-[2rem] leading-none text-lavanda tabular-nums">{kilos(p.kgReales)}</span>
              <span className="mt-1 block">Pediste {kilos(p.kgEstimados)}.</span>
              {diferencia > 0 && (
                <span className="mt-1 block font-semibold">
                  {entregado ? `Pagaste ${pesos(diferencia)} más al recibir.` : `Pagas ${pesos(diferencia)} más al recibir.`}
                </span>
              )}
              {diferencia < 0 && (
                <span className="mt-1 block font-semibold">
                  {entregado ? `Te devolvimos ${pesos(-diferencia)}.` : `Te devolvemos ${pesos(-diferencia)}.`}
                </span>
              )}
              {diferencia === 0 && <span className="mt-1 block font-semibold">El precio no cambia.</span>}
            </p>
          </div>
        </section>
      )}

      {p.estado === "entregado" && (
        <section aria-labelledby="calificar" className="mt-8">
          <h2 id="calificar" className="font-display text-[1.25rem] leading-tight">
            ¿Cómo te fue con {nombreL}?
          </h2>
          <form
            className="mt-4 flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (estrellas) calificar(p.id, estrellas, resena.trim());
            }}
          >
            <fieldset>
              <legend className="font-bold">Tu nota</legend>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className="estrella cursor-pointer">
                    <input type="radio" name="estrellas" className="peer sr-only" checked={estrellas === n} onChange={() => setEstrellas(n)} />
                    <span className="sr-only">{n} de 5</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-11 w-11 ${n <= estrellas ? "text-sol" : "text-tinta/15"} rounded-lg peer-focus-visible:outline-[3px] peer-focus-visible:outline-lavanda`}>
                      <path fill="currentColor" d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" />
                    </svg>
                  </label>
                ))}
              </div>
            </fieldset>
            <Campo etiqueta="Reseña (opcional)" ayuda="La verán otros clientes en su perfil.">
              {(pr) => <textarea {...pr} maxLength={280} value={resena} onChange={(e) => setResena(e.target.value)} />}
            </Campo>
            <BotonPrincipal type="submit" disabled={!estrellas}>
              Enviar nota
            </BotonPrincipal>
          </form>
        </section>
      )}

      {p.estado === "calificado" && p.calificacion && (
        <div className="mt-8">
          <Aviso tono="exito">Gracias. Le diste {p.calificacion} de 5 a {nombreL}.</Aviso>
        </div>
      )}

      <section aria-labelledby="resumen" className="mt-8">
        <h2 id="resumen" className="font-display text-[1.25rem] leading-tight">
          Resumen
        </h2>
        <dl className="tarjeta mt-3 px-4 py-3">
          <Fila etiqueta="Lavandero" valor={l.nombre} />
          <Fila etiqueta="Ropa" valor={p.prendas.map(nombrePrenda).join(", ")} />
          <Fila etiqueta={p.entrega === "domicilio" ? "Retiro" : "La llevas"} valor={`${fechaLarga(p.fecha)}, ${p.franja}`} />
          <Fila etiqueta={`Lavado (${kilos(precio.kg)} × ${pesos(precio.tarifaKg)})`} valor={pesos(precio.lavado)} />
          <Fila etiqueta="Retiro y despacho" valor={precio.traslado ? pesos(precio.traslado) : "Sin costo"} />
          <Fila etiqueta="Servicio Lavander" valor={pesos(precio.servicio)} />
          <Fila etiqueta={p.final ? "Total final" : "Total estimado"} valor={pesos(precio.total)} fuerte />
        </dl>
        {p.notas && <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">Tus indicaciones: {p.notas}</p>}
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
                <>Recibimos tu reclamo ({reclamo.motivo.toLowerCase()}). Te escribimos por WhatsApp para resolverlo con {nombreL}.</>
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
              <p className="mt-1 leading-snug">{nombreL} responde por tu ropa si algo se daña o se pierde.</p>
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
