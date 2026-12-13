"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { IndicePedido } from "@/components/IndicePedido";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Aviso, BotonContorno, BotonPrincipal, Campo, CampoFoto, EnlaceContorno, Fila, Pagina } from "@/components/ui";
import { cambiarEstado, diferenciaDe, faltaPagarDiferencia, registrarPeso, useDatos } from "@/lib/datos";
import { cuando, fechaLarga, listaEstimada, nombrePrenda, plazoAceptar, plazoVencido, siguientePaso } from "@/lib/estados";
import { gananciaLavandero, kilos, pesos } from "@/lib/precios";
import { sector } from "@/lib/sectores";

export function PantallaPedidoLavandero() {
  const d = useDatos();
  const id = useSearchParams().get("id");
  const p = d.pedidos.find((x) => x.id === id && x.lavanderoId === d.sesion.lavanderoId);
  const [kg, setKg] = useState("");
  const [foto, setFoto] = useState<string>();
  const [intento, setIntento] = useState(false);
  const [rechazando, setRechazando] = useState(false);

  if (!p) {
    return (
      <Pagina tono="noche" titulo="No encontramos ese pedido" volver={{ href: "/lavandero", texto: "Mi panel" }}>
        <EnlaceContorno href="/lavandero">Volver a mi panel</EnlaceContorno>
      </Pagina>
    );
  }

  const c = d.clientes.find((x) => x.id === p.clienteId);
  const lav = d.lavanderos.find((x) => x.id === p.lavanderoId);
  const precio = p.final ?? p.estimado;
  // La dirección y el celular del cliente solo se ven mientras el pedido está en curso o terminado,
  // nunca si el lavandero no lo aceptó, lo rechazó o el cliente lo canceló.
  const verContacto = !["solicitado", "rechazado", "cancelado"].includes(p.estado);
  const siguiente = siguientePaso(p);
  const pesando = p.estado === "aceptado";
  const kgN = Number(kg.replace(",", "."));
  const errorKg = intento && !(kgN > 0 && kgN <= 40) ? "Escribe el peso que marca la balanza, por ejemplo 6,4." : null;
  const errorFoto = intento && !foto ? "Falta la foto de la balanza: el cliente la ve junto al peso." : null;

  let accion: React.ReactNode = null;
  if (p.estado === "solicitado") {
    accion = rechazando ? (
      <div className="flex gap-3">
        <BotonContorno type="button" className="shrink-0" onClick={() => setRechazando(false)}>
          Volver
        </BotonContorno>
        <BotonPrincipal type="button" onClick={() => cambiarEstado(p.id, "rechazado")} bajada="Se le devuelve el pago al cliente">
          Sí, rechazar
        </BotonPrincipal>
      </div>
    ) : (
      <div className="flex gap-3">
        <BotonContorno type="button" className="shrink-0" onClick={() => setRechazando(true)}>
          Rechazar
        </BotonContorno>
        <BotonPrincipal type="button" onClick={() => cambiarEstado(p.id, "aceptado")} bajada={`Ganas ${pesos(gananciaLavandero(precio))}`}>
          Aceptar
        </BotonPrincipal>
      </div>
    );
  } else if (pesando) {
    accion = (
      <BotonPrincipal type="submit" form="form-peso">
        Guardar peso
      </BotonPrincipal>
    );
  } else if (siguiente) {
    accion = (
      <BotonPrincipal type="button" onClick={() => cambiarEstado(p.id, siguiente.estado)}>
        {siguiente.accion}
      </BotonPrincipal>
    );
  }

  return (
    <Pagina tono="noche"
      titulo={`Pedido N.º ${p.numero}`}
      bajada={c ? `${c.nombre}, ${sector(c.sectorId).nombre}` : "Cliente de ejemplo"}
      volver={{ href: "/lavandero", texto: "Mi panel" }}
      menu={<MenuCuenta />}
      accion={accion}
    >
      <IndicePedido pedido={p} />

      {p.estado === "solicitado" && (
        <div className="mt-4">
          {!plazoVencido(p) ? (
            <Aviso tono="alerta">
              <strong className="font-semibold">Responde antes de {cuando(plazoAceptar(p))}.</strong> Al cliente le dijimos que tendría tu respuesta a esa
              hora.
            </Aviso>
          ) : (
            <Aviso tono="alerta">Pasó el plazo para responder. Si aún puedes tomarlo, acéptalo; el cliente puede cancelarlo.</Aviso>
          )}
        </div>
      )}
      {["solicitado", "aceptado", "retirado", "lavando"].includes(p.estado) && lav && (
        <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">
          Al cliente le dijimos que la ropa estaría lista aprox. {cuando(listaEstimada(p, lav), false)} en la tarde.
        </p>
      )}

      {pesando && (
        <section aria-labelledby="pesar" className="mt-8">
          <h2 id="pesar" className="font-display text-[1.25rem] leading-tight">
            Pesa la ropa
          </h2>
          <p className="mt-2 leading-snug">
            El cliente pidió {kilos(p.kgEstimados)}. Con el peso real ajustamos el precio: si hay más ropa, el cliente ve la foto y paga la
            diferencia en la app; si hay menos, se la devolvemos.
          </p>
          <form
            id="form-peso"
            noValidate
            className="mt-4 flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              setIntento(true);
              if (!(kgN > 0 && kgN <= 40) || !foto) return;
              registrarPeso(p.id, Math.round(kgN * 10) / 10, foto);
              setIntento(false);
            }}
          >
            <Campo etiqueta="Peso real" error={errorKg}>
              {(pr) => (
                <div className="flex items-center gap-2">
                  <input {...pr} inputMode="decimal" placeholder="6,4" value={kg} onChange={(e) => setKg(e.target.value)} />
                  <span className="font-display text-[1.5rem]">kg</span>
                </div>
              )}
            </Campo>
            {kgN > 0 && kgN <= 40 && (
              <p className="-mt-2 text-[0.9375rem] text-tinta-2">Ganas {pesos(Math.round(kgN * p.estimado.tarifaKg) + p.estimado.traslado)} con ese peso.</p>
            )}
            <CampoFoto etiqueta="Foto de la balanza" ayuda="Que se lea el número." valor={foto} onChange={setFoto} error={errorFoto} />
          </form>
        </section>
      )}

      {p.final && diferenciaDe(p) > 0 && (
        <div className="mt-6">
          {faltaPagarDiferencia(p) ? (
            <Aviso tono="alerta">
              Le mostramos al cliente la foto de la balanza y la diferencia de {pesos(diferenciaDe(p))}. Aún no la paga.
            </Aviso>
          ) : (
            <Aviso tono="exito">El cliente pagó la diferencia de {pesos(diferenciaDe(p))}.</Aviso>
          )}
        </div>
      )}

      {p.estado === "rechazado" && (
        <div className="mt-6">
          <Aviso>Rechazaste este pedido. Al cliente se le devuelve el pago.</Aviso>
        </div>
      )}

      {p.calificacion && (
        <div className="mt-6">
          <Aviso tono="exito">
            Te dio {p.calificacion} de 5.{p.resena && <> “{p.resena}”</>}
          </Aviso>
        </div>
      )}

      <section aria-labelledby="detalle" className="mt-8">
        <h2 id="detalle" className="font-display text-[1.25rem] leading-tight">
          Detalle
        </h2>
        <dl className="tarjeta mt-3 px-4 py-3">
          <Fila etiqueta={p.entrega === "domicilio" ? "Retiro" : "Te la trae"} valor={`${fechaLarga(p.fecha)}, ${p.franja}`} />
          {p.entrega === "domicilio" && c && verContacto && <Fila etiqueta="Dirección" valor={c.direccion} />}
          {c && verContacto && <Fila etiqueta="Celular" valor={c.telefono} />}
          <Fila etiqueta="Ropa" valor={p.prendas.map(nombrePrenda).join(", ")} />
          <Fila etiqueta={`Lavado (${kilos(precio.kg)} × ${pesos(precio.tarifaKg)})`} valor={pesos(precio.lavado)} />
          <Fila etiqueta="Retiro y despacho" valor={precio.traslado ? pesos(precio.traslado) : "No aplica"} />
          <Fila etiqueta={p.final ? "Ganas" : "Ganas (estimado)"} valor={pesos(gananciaLavandero(precio))} fuerte />
        </dl>
        {p.estado === "solicitado" && p.entrega === "domicilio" && (
          <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">Ves la dirección y el celular cuando aceptes.</p>
        )}
        {p.notas && (
          <p className="mt-3 leading-snug">
            <strong className="font-semibold">Indicaciones:</strong> {p.notas}
          </p>
        )}
      </section>
    </Pagina>
  );
}
