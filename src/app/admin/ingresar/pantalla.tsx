"use client";

import { useSearchParams } from "next/navigation";
import { Aviso, BotonPrincipal, Campo, EnlaceContorno, Pagina } from "@/components/ui";

export function PantallaIngresoAdmin({ configurada }: { configurada: boolean }) {
  const params = useSearchParams();
  const siguiente = params.get("siguiente") ?? "/admin";
  const error = params.get("error");

  if (!configurada) {
    return (
      <Pagina titulo="Administración" bajada="Solo para el equipo de Lavander." volver={{ href: "/", texto: "Portada" }}>
        <Aviso tono="alerta">
          Administración está cerrada porque todavía no tiene clave. Se activa cuando se configura la clave de administración en el servidor.
        </Aviso>
        <div className="mt-6">
          <EnlaceContorno href="/">Volver a la portada</EnlaceContorno>
        </div>
      </Pagina>
    );
  }

  return (
    <Pagina
      titulo="Administración"
      bajada="Solo para el equipo de Lavander. Escribe la clave para entrar."
      volver={{ href: "/", texto: "Portada" }}
      accion={
        <BotonPrincipal type="submit" form="form-admin">
          Entrar
        </BotonPrincipal>
      }
    >
      <form id="form-admin" method="post" action="/api/admin/entrar" className="flex flex-col gap-4">
        <input type="hidden" name="siguiente" value={siguiente} />
        <Campo etiqueta="Clave de administración" error={error === "clave" ? "La clave no es correcta. Revísala y vuelve a intentar." : null}>
          {(pr) => <input {...pr} name="clave" type="password" autoComplete="current-password" required autoFocus />}
        </Campo>
      </form>
      <p className="mt-4 text-[0.9375rem] leading-snug text-tinta-2">La sesión dura 12 horas en este dispositivo.</p>
    </Pagina>
  );
}
