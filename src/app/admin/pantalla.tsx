"use client";

import Link from "next/link";
import { useState } from "react";
import { MenuCuenta } from "@/components/MenuCuenta";
import { BotonContorno, BotonPrincipal, Campo, Pagina } from "@/components/ui";
import { cambiarSesion, estadoPago, guardarAjustes, resolverReclamo, useDatos } from "@/lib/datos";
import { nombreEstado } from "@/lib/estados";
import { gananciaLavandero, pesos } from "@/lib/precios";
import { sector } from "@/lib/sectores";
import type { Ajustes, Reclamo } from "@/lib/tipos";

export function PantallaAdmin() {
  const d = useDatos();

  if (!d.sesion.admin) {
    return (
      <Pagina titulo="Administración" bajada="Solo para el equipo de Lavander." volver={{ href: "/", texto: "Portada" }}>
        <BotonContorno type="button" onClick={() => cambiarSesion({ ...d.sesion, admin: true })}>
          Entrar en modo prueba
        </BotonContorno>
      </Pagina>
    );
  }

  const porAprobar = d.lavanderos.filter((l) => l.estado === "en_revision");
  const abiertos = d.reclamos.filter((r) => !r.resuelto);
  const pagados = d.pedidos.filter((p) => p.pagado && !["rechazado", "cancelado"].includes(p.estado));
  const total = pagados.reduce((s, p) => s + (p.final ?? p.estimado).total, 0);
  const servicio = pagados.reduce((s, p) => s + (p.final ?? p.estimado).servicio, 0);
  // Lo que corresponde a los lavanderos: retenido hasta que el cliente confirma, o liberado.
  const aLavanderos = pagados.map((p) => ({ monto: gananciaLavandero(p.final ?? p.estimado), estado: estadoPago(d, p) }));
  const retenido = aLavanderos.filter((x) => x.estado !== "liberado").reduce((s, x) => s + x.monto, 0);
  const liberado = aLavanderos.filter((x) => x.estado === "liberado").reduce((s, x) => s + x.monto, 0);
  const recientes = d.pedidos
    .filter((p) => p.pagado)
    .sort((a, b) => b.creadoEn.localeCompare(a.creadoEn))
    .slice(0, 15);

  return (
    <Pagina titulo="Administración" menu={<MenuCuenta />}>
      <div className="grid grid-cols-3 gap-2.5">
        <Cifra valor={String(pagados.length)} etiqueta="Pedidos" />
        <Cifra valor={pesos(total)} etiqueta="Pagado por clientes" borde chico />
        <Cifra valor={pesos(servicio)} etiqueta="Servicio Lavander" borde chico />
      </div>
      <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">
        Pagos a lavanderos: <strong className="font-semibold text-tinta">{pesos(retenido)}</strong> retenidos hasta que el cliente confirme
        y <strong className="font-semibold text-tinta">{pesos(liberado)}</strong> liberados.
      </p>

      <section aria-labelledby="por-aprobar" className="mt-8">
        <h2 id="por-aprobar" className="font-display text-[1.25rem] leading-tight">
          Por aprobar {porAprobar.length > 0 && <span className="tabular-nums">({porAprobar.length})</span>}
        </h2>
        {porAprobar.length === 0 ? (
          <p className="mt-3 rounded-2xl bg-superficie px-4 py-4 text-tinta-2 leading-snug">No hay registros esperando revisión.</p>
        ) : (
          <ul className="tarjeta mt-3 px-4 py-1">
            {porAprobar.map((l) => (
              <li key={l.id} className="border-b border-tinta/6 last:border-b-0">
                <Link href={`/admin/lavandero?id=${l.id}`} className="fila-lavandero flex items-center justify-between gap-3 py-3">
                  <span>
                    <span className="block font-semibold">{l.nombre}</span>
                    <span className="block text-[0.9375rem] text-tinta-2">
                      {l.rut} · {sector(l.sectorId).nombre}
                    </span>
                  </span>
                  <span className="font-semibold">Revisar</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="reclamos" className="mt-8">
        <h2 id="reclamos" className="font-display text-[1.25rem] leading-tight">
          Reclamos {abiertos.length > 0 && <span className="tabular-nums">({abiertos.length})</span>}
        </h2>
        {abiertos.length === 0 ? (
          <p className="mt-3 rounded-2xl bg-superficie px-4 py-4 text-tinta-2 leading-snug">No hay reclamos abiertos.</p>
        ) : (
          <ul className="tarjeta mt-3 px-4 py-1">
            {abiertos.map((r) => (
              <ReclamoAbierto key={r.id} reclamo={r} />
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="pedidos" className="mt-8">
        <h2 id="pedidos" className="font-display text-[1.25rem] leading-tight">
          Últimos pedidos
        </h2>
        {recientes.length === 0 ? (
          <p className="mt-3 rounded-2xl bg-superficie px-4 py-4 text-tinta-2 leading-snug">Aún no hay pedidos pagados.</p>
        ) : (
          <ul className="tarjeta mt-3 px-4 py-1">
            {recientes.map((p) => {
              const l = d.lavanderos.find((x) => x.id === p.lavanderoId);
              const c = d.clientes.find((x) => x.id === p.clienteId);
              return (
                <li key={p.id} className="flex items-center justify-between gap-3 border-b border-tinta/6 last:border-b-0 py-3">
                  <span className="min-w-0">
                    <span className="block font-semibold">
                      N.º {p.numero} · {c?.nombre ?? "Ejemplo"} con {l?.nombre}
                    </span>
                    <span className="block text-[0.9375rem] text-tinta-2">{nombreEstado(p.estado, p.entrega)}</span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums">{pesos((p.final ?? p.estimado).total)}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <FormAjustes ajustes={d.ajustes} />

      <form method="post" action="/api/admin/salir" className="mt-10" onSubmit={() => cambiarSesion({ ...d.sesion, admin: false })}>
        <BotonContorno type="submit">Salir de administración</BotonContorno>
      </form>
    </Pagina>
  );
}

function Cifra({ valor, etiqueta, borde, chico }: { valor: string; etiqueta: string; borde?: boolean; chico?: boolean }) {
  return (
    <div className={`tarjeta px-3 py-3 ${borde ? "" : "bg-sol-50! shadow-none!"}`}>
      <span className={`block font-display leading-none tabular-nums ${chico ? "text-[1.375rem]" : "text-[2.5rem]"}`}>{valor}</span>
      <span className="mt-1 block text-[0.8125rem] font-semibold leading-tight">{etiqueta}</span>
    </div>
  );
}

function ReclamoAbierto({ reclamo: r }: { reclamo: Reclamo }) {
  const d = useDatos();
  const [respuesta, setRespuesta] = useState("");
  const [error, setError] = useState<string | null>(null);
  const p = d.pedidos.find((x) => x.id === r.pedidoId);
  const c = d.clientes.find((x) => x.id === p?.clienteId);
  const l = d.lavanderos.find((x) => x.id === p?.lavanderoId);
  return (
    <li className="border-b border-tinta/6 last:border-b-0 py-4">
      <p className="font-semibold">
        {r.motivo} · Pedido N.º {p?.numero}
      </p>
      <p className="text-[0.9375rem] text-tinta-2">
        {c?.nombre} ({c?.telefono}) con {l?.nombre}
      </p>
      {r.detalle && <p className="mt-2 leading-snug">“{r.detalle}”</p>}
      {(p?.fotoRopa || p?.fotoBalanza) && (
        <div className="mt-3 flex gap-2.5">
          {/* Las fotos de la recepción, para revisar el reclamo con la misma prueba que ven ambas partes. */}
          {p.fotoRopa && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.fotoRopa} alt="Ropa al recibirla" className="h-24 w-20 rounded-2xl object-cover" />
          )}
          {p.fotoBalanza && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.fotoBalanza} alt={`Balanza: ${p.kgReales ?? ""} kg`} className="h-24 w-20 rounded-2xl object-cover" />
          )}
        </div>
      )}
      {p?.danosPrevios && <p className="mt-2 text-[0.9375rem] leading-snug text-tinta-2">Al recibirla anotó: “{p.danosPrevios}”</p>}
      <form
        className="mt-3 flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (respuesta.trim().length < 5) return setError("Escribe qué se hizo, por ejemplo: “Se devolvieron $3.000”.");
          resolverReclamo(r.id, respuesta.trim());
        }}
      >
        <Campo etiqueta="Cómo se resolvió" error={error}>
          {(pr) => <textarea {...pr} rows={2} value={respuesta} onChange={(e) => setRespuesta(e.target.value)} />}
        </Campo>
        <p className="text-[0.875rem] leading-snug text-tinta-2">Mientras esté abierto, el pago al lavandero queda retenido. Al marcarlo resuelto, se libera.</p>
        <BotonContorno type="submit" className="self-start">
          Marcar resuelto
        </BotonContorno>
      </form>
    </li>
  );
}

function FormAjustes({ ajustes }: { ajustes: Ajustes }) {
  const [v, setV] = useState({
    comisionPct: String(ajustes.comisionPct),
    trasladoCerca: String(ajustes.trasladoCerca),
    trasladoMedio: String(ajustes.trasladoMedio),
    kmCerca: String(ajustes.kmCerca),
    kmMaximo: String(ajustes.kmMaximo),
  });
  const [guardado, setGuardado] = useState(false);
  const n = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, Number(x.replace(",", "."))])) as Ajustes;
  const error =
    !(n.comisionPct >= 0 && n.comisionPct <= 30)
      ? "La comisión va entre 0 % y 30 %."
      : !(n.kmCerca > 0 && n.kmMaximo > n.kmCerca)
        ? "El tramo máximo tiene que ser mayor que el tramo cercano."
        : !(n.trasladoCerca >= 0 && n.trasladoMedio >= n.trasladoCerca)
          ? "El traslado lejano no puede costar menos que el cercano."
          : null;

  const campo = (k: keyof typeof v, etiqueta: string, sufijo: string) => (
    <Campo etiqueta={etiqueta}>
      {(pr) => (
        <div className="flex items-center gap-2">
          <input
            {...pr}
            inputMode="decimal"
            value={v[k]}
            onChange={(e) => {
              setV({ ...v, [k]: e.target.value });
              setGuardado(false);
            }}
          />
          <span className="shrink-0 font-semibold">{sufijo}</span>
        </div>
      )}
    </Campo>
  );

  return (
    <section aria-labelledby="ajustes" className="tarjeta mt-8 px-4 py-4">
      <h2 id="ajustes" className="font-display text-[1.25rem] leading-tight">
        Precios de la plataforma
      </h2>
      <p className="mt-2 leading-snug text-tinta-2">Valen para los pedidos nuevos.</p>
      <form
        className="mt-4 flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (error) return;
          guardarAjustes(n);
          setGuardado(true);
        }}
      >
        {campo("comisionPct", "Servicio Lavander", "% del lavado")}
        <div className="grid grid-cols-2 gap-3">
          {campo("kmCerca", "Tramo cercano", "km")}
          {campo("trasladoCerca", "Cuesta", "$")}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {campo("kmMaximo", "Tramo máximo", "km")}
          {campo("trasladoMedio", "Cuesta", "$")}
        </div>
        {error && <p className="font-semibold text-error">{error}</p>}
        <BotonPrincipal type="submit" disabled={Boolean(error)} bajada={guardado ? "Guardado" : undefined}>
          Guardar precios
        </BotonPrincipal>
      </form>
    </section>
  );
}
