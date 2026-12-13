"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BotonContorno, BotonPrincipal, Campo, EnlaceContorno, Fila, Pagina } from "@/components/ui";
import { revisarLavandero, useDatos } from "@/lib/datos";
import { DIAS } from "@/lib/estados";
import { kilos, pesos } from "@/lib/precios";
import { sector } from "@/lib/sectores";

const MOTIVOS = [
  "La foto de la cédula no se lee.",
  "La selfie no coincide con la foto de la cédula.",
  "El certificado de antecedentes no está vigente.",
];

export function PantallaRevision() {
  const d = useDatos();
  const router = useRouter();
  const id = useSearchParams().get("id");
  const l = d.lavanderos.find((x) => x.id === id);
  const [rechazando, setRechazando] = useState(false);
  const [motivo, setMotivo] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!d.sesion.admin || !l) {
    return (
      <Pagina titulo="No encontramos ese registro" volver={{ href: "/admin", texto: "Administración" }}>
        <EnlaceContorno href="/admin">Volver</EnlaceContorno>
      </Pagina>
    );
  }

  const fotos = [
    { src: l.fotoCedula, alt: `Cédula de ${l.nombre}`, titulo: "Cédula" },
    { src: l.selfie, alt: `Selfie de ${l.nombre}`, titulo: "Selfie" },
    { src: l.antecedentes, alt: `Certificado de antecedentes de ${l.nombre}`, titulo: "Antecedentes" },
  ];

  return (
    <Pagina
      titulo={l.nombre}
      bajada={`${l.rut || "Sin RUT"} · ${sector(l.sectorId).nombre}`}
      volver={{ href: "/admin", texto: "Administración" }}
      accion={
        l.estado === "en_revision" &&
        (rechazando ? (
          <div className="flex gap-3">
            <BotonContorno type="button" className="shrink-0" onClick={() => setRechazando(false)}>
              Volver
            </BotonContorno>
            <BotonPrincipal type="submit" form="form-rechazo">
              Rechazar
            </BotonPrincipal>
          </div>
        ) : (
          <div className="flex gap-3">
            <BotonContorno type="button" className="shrink-0" onClick={() => setRechazando(true)}>
              Rechazar
            </BotonContorno>
            <BotonPrincipal
              type="button"
              onClick={() => {
                revisarLavandero(l.id, true);
                router.push("/admin");
              }}
            >
              Aprobar
            </BotonPrincipal>
          </div>
        ))
      }
    >
      <p className="leading-snug">Compara la selfie con la foto de la cédula y revisa que el nombre y el RUT coincidan con el certificado.</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {fotos.map((f) => (
          <figure key={f.titulo}>
            {f.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={f.src} alt={f.alt} className="aspect-[3/4] w-full rounded-lg border border-tinta/10 object-cover" />
            ) : (
              <div className="grid aspect-[3/4] place-items-center rounded-lg border-2 border-dashed border-tinta/10/40 text-[0.8125rem] text-tinta-2">
                Sin foto
              </div>
            )}
            <figcaption className="mt-1 text-[0.9375rem] font-semibold">{f.titulo}</figcaption>
          </figure>
        ))}
      </div>

      <dl className="mt-6">
        <Fila etiqueta="Celular" valor={l.telefono || "—"} />
        <Fila etiqueta="Correo" valor={l.correo || "—"} />
        <Fila etiqueta="Dirección" valor={l.direccion || "—"} />
        <Fila etiqueta="Tarifa" valor={`${pesos(l.tarifaKg)} por kilo`} />
        <Fila etiqueta="Capacidad" valor={`${kilos(l.kgPorDia)} al día`} />
        <Fila etiqueta="Retiro y despacho" valor={l.haceRetiro ? "Sí" : "No"} />
        <Fila etiqueta="Días" valor={DIAS.filter((x) => l.dias.includes(x.valor)).map((x) => x.corto).join(", ")} />
        <Fila etiqueta="Horario" valor={`${l.horaDesde} a ${l.horaHasta}`} />
      </dl>
      {l.presentacion && <p className="mt-3 leading-snug">“{l.presentacion}”</p>}

      {l.estado !== "en_revision" && (
        <p className="mt-6 rounded-2xl bg-superficie px-4 py-3 text-tinta-2 font-semibold">
          {l.estado === "aprobado" ? "Aprobado." : `Rechazado: ${l.motivoRechazo}`}
        </p>
      )}

      {rechazando && (
        <form
          id="form-rechazo"
          className="mt-8 flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (motivo.trim().length < 5) return setError("Escribe el motivo: el lavandero lo verá para corregirlo.");
            revisarLavandero(l.id, false, motivo.trim());
            router.push("/admin");
          }}
        >
          <h2 className="font-display text-[1.25rem] leading-tight">Motivo del rechazo</h2>
          <div className="flex flex-wrap gap-2">
            {MOTIVOS.map((m) => (
              <button key={m} type="button" className="presionable rounded-2xl border border-tinta/10 px-2.5 py-1.5 text-left text-[0.9375rem]" onClick={() => setMotivo(m)}>
                {m}
              </button>
            ))}
          </div>
          <Campo etiqueta="Motivo" error={error}>
            {(pr) => <textarea {...pr} rows={3} value={motivo} onChange={(e) => setMotivo(e.target.value)} />}
          </Campo>
        </form>
      )}
    </Pagina>
  );
}
