"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { registrarCliente } from "@/lib/datos";
import { correoValido, telefonoValido } from "@/lib/rut";
import { SECTORES } from "@/lib/sectores";
import { BotonPrincipal, Campo } from "./ui";

export function FormCliente({ alListo }: { alListo?: () => void }) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [sectorId, setSectorId] = useState("");
  const [direccion, setDireccion] = useState("");
  const [intento, setIntento] = useState(false);

  const errores = {
    nombre: nombre.trim().length < 2 ? "Escribe tu nombre." : null,
    telefono: !telefonoValido(telefono) ? "Escribe un celular chileno, por ejemplo 9 1234 5678." : null,
    correo: !correoValido(correo) ? "Revisa tu correo: falta la @ o el dominio." : null,
    sectorId: !sectorId ? "Elige tu sector para calcular el retiro y despacho." : null,
    direccion: direccion.trim().length < 5 ? "Escribe calle y número para el retiro." : null,
  };
  const ver = (k: keyof typeof errores) => (intento ? errores[k] : null);

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        // flushSync: los errores tienen que estar en pantalla antes de mover el foco.
        flushSync(() => setIntento(true));
        if (Object.values(errores).some(Boolean)) {
          const primero = e.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']");
          primero?.focus();
          return;
        }
        registrarCliente({
          nombre: nombre.trim(),
          telefono: telefono.trim(),
          correo: correo.trim(),
          sectorId,
          direccion: direccion.trim(),
        });
        alListo?.();
      }}
    >
      <Campo etiqueta="Tu nombre" error={ver("nombre")}>
        {(p) => <input {...p} autoComplete="given-name" value={nombre} onChange={(e) => setNombre(e.target.value)} />}
      </Campo>
      <Campo etiqueta="Celular" ayuda="Tu lavandero lo ve al aceptar tu pedido, para coordinar. Cómo va tu pedido lo ves en Mis pedidos." error={ver("telefono")}>
        {(p) => (
          <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder="+56 9 1234 5678" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
        )}
      </Campo>
      <Campo etiqueta="Correo" error={ver("correo")}>
        {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />}
      </Campo>
      <Campo etiqueta="Sector de Vitacura" error={ver("sectorId")}>
        {(p) => (
          <select {...p} value={sectorId} onChange={(e) => setSectorId(e.target.value)}>
            <option value="" disabled>
              Elige tu sector
            </option>
            {SECTORES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nombre}
              </option>
            ))}
          </select>
        )}
      </Campo>
      <Campo etiqueta="Dirección" ayuda="Solo la ve el lavandero que acepte tu pedido." error={ver("direccion")}>
        {(p) => (
          <input {...p} autoComplete="street-address" placeholder="Calle, número y depto." value={direccion} onChange={(e) => setDireccion(e.target.value)} />
        )}
      </Campo>
      <BotonPrincipal type="submit" bajada="Después eliges a tu lavandero">
        Seguir
      </BotonPrincipal>
    </form>
  );
}
