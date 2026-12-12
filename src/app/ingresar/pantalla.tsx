"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Aviso, BotonContorno, Pagina } from "@/components/ui";
import { cambiarSesion, reiniciarPrueba, salir, useDatos } from "@/lib/datos";
import { sector } from "@/lib/sectores";

// En modo prueba las cuentas viven en este teléfono: aquí se cambia de rol
// para probar el flujo completo (cliente, lavandero y administración).
export function PantallaCuenta() {
  const d = useDatos();
  const router = useRouter();
  const [confirmar, setConfirmar] = useState(false);
  const cliente = d.clientes.find((c) => c.id === d.sesion.clienteId);
  const lavandero = d.lavanderos.find((l) => l.id === d.sesion.lavanderoId);

  function entrar(sesion: typeof d.sesion, destino: string) {
    cambiarSesion({ ...d.sesion, ...sesion });
    router.push(destino);
  }

  const reales = d.lavanderos.filter((l) => !l.ejemplo);
  const ejemplos = d.lavanderos.filter((l) => l.ejemplo);

  return (
    <Pagina titulo="Cuenta" volver={{ href: "/", texto: "Portada" }}>
      <Aviso tono="alerta">
        <strong className="font-semibold">Modo prueba.</strong> Las cuentas y pedidos quedan guardados solo en este teléfono y no se cobra nada.
        Aquí puedes cambiar de rol para probar todo el recorrido.
      </Aviso>

      <section aria-labelledby="como-cliente" className="mt-8">
        <h2 id="como-cliente" className="font-display text-[2rem] uppercase leading-none">
          Cliente
        </h2>
        <ul className="mt-3 border-t-[3px] border-negro">
          {d.clientes.map((c) => (
            <Fila
              key={c.id}
              titulo={c.nombre}
              detalle={`${sector(c.sectorId).nombre} · ${c.correo}`}
              activo={c.id === cliente?.id}
              onClick={() => entrar({ clienteId: c.id }, "/pedir")}
            />
          ))}
          <Fila titulo="Crear cuenta de cliente" detalle="Para pedir un lavado." onClick={() => entrar({ clienteId: undefined }, "/pedir")} />
        </ul>
      </section>

      <section aria-labelledby="como-lavandero" className="mt-8">
        <h2 id="como-lavandero" className="font-display text-[2rem] uppercase leading-none">
          Lavandero
        </h2>
        <ul className="mt-3 border-t-[3px] border-negro">
          {[...reales, ...ejemplos].map((l) => (
            <Fila
              key={l.id}
              titulo={l.nombre}
              detalle={`${l.ejemplo ? "Ejemplo · " : ""}${{ en_revision: "En revisión", aprobado: "Aprobado", rechazado: "Rechazado" }[l.estado]} · ${sector(l.sectorId).nombre}`}
              activo={l.id === lavandero?.id}
              onClick={() => entrar({ lavanderoId: l.id }, "/lavandero")}
            />
          ))}
          <Fila titulo="Registrarme como lavandero" detalle="Lavas desde tu casa." onClick={() => entrar({ lavanderoId: undefined }, "/lavandero")} />
        </ul>
      </section>

      <section aria-labelledby="como-admin" className="mt-8">
        <h2 id="como-admin" className="font-display text-[2rem] uppercase leading-none">
          Administración
        </h2>
        <ul className="mt-3 border-t-[3px] border-negro">
          <Fila titulo="Entrar a administración" detalle="Aprobar lavanderos, ver pedidos y reclamos." activo={d.sesion.admin} onClick={() => entrar({ admin: true }, "/admin")} />
        </ul>
      </section>

      <section aria-labelledby="datos-prueba" className="mt-10 border-t-[3px] border-negro pt-4">
        <h2 id="datos-prueba" className="font-semibold">
          Datos de prueba
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <BotonContorno type="button" onClick={() => salir()}>
            Cerrar sesión
          </BotonContorno>
          {confirmar ? (
            <BotonContorno
              type="button"
              className="border-rojo text-rojo"
              onClick={() => {
                reiniciarPrueba();
                setConfirmar(false);
              }}
            >
              Sí, borrar todo
            </BotonContorno>
          ) : (
            <BotonContorno type="button" onClick={() => setConfirmar(true)}>
              Empezar de cero
            </BotonContorno>
          )}
        </div>
        {confirmar && <p className="mt-2 text-[0.9375rem] leading-snug">Se borran las cuentas y pedidos que creaste en este teléfono.</p>}
      </section>
    </Pagina>
  );
}

function Fila({ titulo, detalle, activo, onClick }: { titulo: string; detalle: string; activo?: boolean; onClick: () => void }) {
  return (
    <li className="border-b-2 border-negro/15">
      <button type="button" onClick={onClick} className="fila-lavandero flex w-full items-center justify-between gap-3 py-3 text-left">
        <span className="min-w-0">
          <span className="block font-semibold">{titulo}</span>
          <span className="block truncate text-[0.9375rem] text-negro/75">{detalle}</span>
        </span>
        {activo ? (
          <span className="shrink-0 rounded-[4px] bg-negro px-1.5 py-0.5 text-[0.8125rem] font-semibold text-aguamarina">Activa</span>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        )}
      </button>
    </li>
  );
}
