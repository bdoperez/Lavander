"use client";

import Link from "next/link";
import { Suspense, use, useId, useState, type ReactNode } from "react";
import { browser } from "react-dom";
import { Check } from "./Check";

// Los datos viven en el navegador (modo prueba): estas pantallas se pintan solo ahí.
function Navegador({ children }: { children: ReactNode }) {
  use(browser("Los datos del modo prueba están en este navegador."));
  return <>{children}</>;
}

export function SoloNavegador({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<Cargando />}>
      <Navegador>{children}</Navegador>
    </Suspense>
  );
}

export function Cargando() {
  return (
    <div className="px-5 pt-8" aria-busy="true" aria-live="polite">
      <span className="sr-only">Cargando…</span>
      <div className="h-10 w-3/4 animate-pulse rounded-[4px] bg-negro/10" />
      <div className="mt-4 h-4 w-full animate-pulse rounded-[4px] bg-negro/10" />
      <div className="mt-2 h-4 w-2/3 animate-pulse rounded-[4px] bg-negro/10" />
    </div>
  );
}

export function MarcaPrueba() {
  return (
    <span className="whitespace-nowrap rounded-[4px] bg-amarillo px-1.5 py-0.5 text-[0.8125rem] font-semibold uppercase text-negro">
      Modo prueba
    </span>
  );
}

// Página interior: banda aguamarina con masthead y papel blanco para el trabajo.
export function Pagina({
  titulo,
  bajada,
  volver,
  menu,
  children,
  accion,
}: {
  titulo: string;
  bajada?: ReactNode;
  volver?: { href: string; texto: string };
  menu?: ReactNode;
  children: ReactNode;
  accion?: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col bg-blanco text-negro">
      <header className="grano bg-aguamarina">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-5 pt-4 pb-3">
          <Link href="/" aria-label="Lavander, volver a la portada" className="logo-letrero logo-chico font-retro text-[2rem] leading-none text-rojo -rotate-3">
            Lavander
          </Link>
          <div className="flex items-center gap-2">
            <MarcaPrueba />
            {menu}
          </div>
        </div>
      </header>
      <div aria-hidden="true" className="damero damero-fino" />
      <main className="mx-auto w-full max-w-md flex-1 px-5 pt-6 pb-10">
        {volver && (
          <Link href={volver.href} className="enlace-volver mb-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
            {volver.texto}
          </Link>
        )}
        <h1 className="font-display text-[2.75rem] uppercase leading-[0.95] text-balance">{titulo}</h1>
        {bajada && <div className="mt-3 max-w-[38ch] text-[1.0625rem] leading-snug">{bajada}</div>}
        <div className="mt-6">{children}</div>
      </main>
      {accion && (
        <div className="barra-accion sticky bottom-0 z-30 border-t-[3px] border-negro bg-blanco">
          <div className="mx-auto max-w-md px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">{accion}</div>
        </div>
      )}
    </div>
  );
}

export function BotonPrincipal({
  children,
  bajada,
  ...props
}: { children: ReactNode; bajada?: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props} className={`presionable boton-principal etiqueta w-full ${props.className ?? ""}`}>
      <span className="block font-display text-[1.75rem] uppercase leading-none">{children}</span>
      {bajada && <span className="mt-0.5 block text-[0.9375rem] font-semibold">{bajada}</span>}
    </button>
  );
}

export function EnlacePrincipal({ href, children, bajada }: { href: string; children: ReactNode; bajada?: ReactNode }) {
  return (
    <Link href={href} className="presionable boton-principal etiqueta block w-full">
      <span className="block font-display text-[1.75rem] uppercase leading-none">{children}</span>
      {bajada && <span className="mt-0.5 block text-[0.9375rem] font-semibold">{bajada}</span>}
    </Link>
  );
}

export function BotonContorno({
  children,
  ...props
}: { children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props} className={`presionable boton-contorno ${props.className ?? ""}`}>
      {children}
    </button>
  );
}

export function EnlaceContorno({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`presionable boton-contorno ${className ?? ""}`}>
      {children}
    </Link>
  );
}

export function Campo({
  etiqueta,
  ayuda,
  error,
  children,
}: {
  etiqueta: string;
  ayuda?: ReactNode;
  error?: string | null;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const idAyuda = `${id}-ayuda`;
  const idError = `${id}-error`;
  const describedby = [ayuda ? idAyuda : null, error ? idError : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className="campo">
      <label htmlFor={id} className="block font-semibold">
        {etiqueta}
      </label>
      {ayuda && (
        <p id={idAyuda} className="mt-0.5 text-[0.9375rem] leading-snug text-negro/75">
          {ayuda}
        </p>
      )}
      <div className="mt-2">{children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedby })}</div>
      {error && (
        <p id={idError} className="mt-1.5 flex items-start gap-1.5 text-[0.9375rem] font-semibold text-rojo">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M12 7v6M12 17v.5" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

// Opciones como filas con regla, no como tarjetas.
export function Opciones<T extends string>({
  leyenda,
  valor,
  opciones,
  onChange,
  multiple,
}: {
  leyenda: string;
  valor: T | T[];
  opciones: { valor: T; titulo: string; detalle?: ReactNode; deshabilitada?: boolean }[];
  onChange: (v: T) => void;
  multiple?: boolean;
}) {
  const nombre = useId();
  const marcado = (v: T) => (Array.isArray(valor) ? valor.includes(v) : valor === v);
  return (
    <fieldset>
      <legend className="font-semibold">{leyenda}</legend>
      <div className="mt-2 border-t-2 border-negro">
        {opciones.map((o) => (
          <label
            key={o.valor}
            className={`opcion flex cursor-pointer items-start gap-3 border-b-2 border-negro/15 py-3 ${o.deshabilitada ? "cursor-not-allowed opacity-50" : ""}`}
          >
            <input
              type={multiple ? "checkbox" : "radio"}
              name={nombre}
              className="sr-only peer"
              checked={marcado(o.valor)}
              disabled={o.deshabilitada}
              onChange={() => onChange(o.valor)}
            />
            <span
              aria-hidden="true"
              className={`marca-opcion mt-0.5 grid h-6 w-6 shrink-0 place-items-center border-[3px] border-negro ${multiple ? "rounded-[4px]" : "rounded-full"} ${marcado(o.valor) ? "bg-negro text-aguamarina" : "bg-blanco"}`}
            >
              {marcado(o.valor) && <Check className="h-4 w-4" />}
            </span>
            <span>
              <span className="block font-semibold leading-snug">{o.titulo}</span>
              {o.detalle && <span className="block text-[0.9375rem] leading-snug text-negro/75">{o.detalle}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Reduce la foto en el navegador para que quepa en el modo prueba.
async function reducirFoto(archivo: File, lado = 640): Promise<string> {
  const bitmap = await createImageBitmap(archivo);
  const escala = Math.min(1, lado / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * escala);
  canvas.height = Math.round(bitmap.height * escala);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.72);
}

export function CampoFoto({
  etiqueta,
  ayuda,
  valor,
  onChange,
  error,
  camara = "environment",
}: {
  etiqueta: string;
  ayuda?: ReactNode;
  valor?: string;
  onChange: (dataUrl: string) => void;
  error?: string | null;
  camara?: "user" | "environment";
}) {
  const [procesando, setProcesando] = useState(false);
  const [fallo, setFallo] = useState<string | null>(null);
  return (
    <Campo etiqueta={etiqueta} ayuda={ayuda} error={fallo ?? error}>
      {(p) => (
        <div className="flex items-center gap-4">
          <span className="grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-[4px] border-2 border-negro bg-aguamarina/40">
            {valor ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={valor} alt="" className="h-full w-full object-cover" />
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 text-aguamarina-oscura" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
            )}
          </span>
          <span className="relative">
            <input
              {...p}
              type="file"
              accept="image/*"
              capture={camara}
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
              onChange={async (e) => {
                const archivo = e.target.files?.[0];
                if (!archivo) return;
                setProcesando(true);
                setFallo(null);
                try {
                  onChange(await reducirFoto(archivo));
                } catch {
                  setFallo("No pudimos leer esa foto. Prueba con otra o toma una nueva.");
                } finally {
                  setProcesando(false);
                }
              }}
            />
            <span className="boton-contorno pointer-events-none peer-focus-visible:outline-[3px] peer-focus-visible:outline-negro peer-focus-visible:outline-offset-2">
              {procesando ? "Procesando…" : valor ? "Cambiar foto" : "Tomar o subir foto"}
            </span>
          </span>
        </div>
      )}
    </Campo>
  );
}

export function Estrellas({ valor, tamano = "h-5 w-5" }: { valor: number; tamano?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${valor.toLocaleString("es-CL", { maximumFractionDigits: 1 })} de 5`} role="img">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 24 24" aria-hidden="true" className={`${tamano} ${n <= Math.round(valor) ? "text-negro" : "text-negro/20"}`}>
          <path fill="currentColor" d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" />
        </svg>
      ))}
    </span>
  );
}

export function Aviso({ children, tono = "info" }: { children: ReactNode; tono?: "info" | "exito" | "alerta" }) {
  const estilos = {
    info: "border-negro bg-blanco",
    exito: "border-negro bg-aguamarina",
    alerta: "border-negro bg-amarillo",
  }[tono];
  return <div className={`rounded-[6px] border-[3px] px-4 py-3 text-[1rem] leading-snug ${estilos}`}>{children}</div>;
}

export function Fila({ etiqueta, valor, fuerte }: { etiqueta: ReactNode; valor: ReactNode; fuerte?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-2 ${fuerte ? "border-t-[3px] border-negro pt-3" : "border-t-2 border-negro/15"}`}>
      <dt className={fuerte ? "font-semibold" : ""}>{etiqueta}</dt>
      <dd className={`tabular-nums ${fuerte ? "font-display text-[1.75rem] leading-none" : "font-semibold"}`}>{valor}</dd>
    </div>
  );
}
