"use client";

import Link from "next/link";
import { Suspense, use, useId, useState, type ReactNode } from "react";
import { browser } from "react-dom";
import { Check } from "./Check";
import { BarraCliente } from "./BarraCliente";
import { Burbujas, Logo } from "./Marca";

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
      <div className="h-9 w-3/4 animate-pulse rounded-xl bg-lavanda-100" />
      <div className="mt-4 h-4 w-full animate-pulse rounded-lg bg-superficie" />
      <div className="mt-2 h-4 w-2/3 animate-pulse rounded-lg bg-superficie" />
    </div>
  );
}

export function MarcaPrueba({ claro }: { claro?: boolean }) {
  return (
    <span className={`pildora ${claro ? "bg-noche/35 text-white" : "bg-sol-50 text-noche"}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sol" />
      Modo prueba
    </span>
  );
}

// Página interior: banda de color con el logo y el título, y una hoja clara
// que sube sobre ella con el contenido. Tono "noche" para el lado del lavandero.
export function Pagina({
  titulo,
  bajada,
  volver,
  menu,
  children,
  accion,
  tono = "lavanda",
  ilustracion,
  cabecera,
  navegacion,
}: {
  titulo: string;
  bajada?: ReactNode;
  volver?: { href: string; texto: string };
  menu?: ReactNode;
  children: ReactNode;
  accion?: ReactNode;
  tono?: "lavanda" | "noche";
  ilustracion?: ReactNode;
  cabecera?: ReactNode;
  /** Muestra la barra inferior del cliente cuando la pantalla no tiene un botón principal. */
  navegacion?: "pedir" | "pedidos";
}) {
  return (
    <div className="flex flex-1 flex-col bg-papel text-tinta">
      <header className={`relative overflow-hidden text-white ${tono === "noche" ? "bg-noche" : "banda-lavanda"}`}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-md">
          <Burbujas className="absolute right-1 bottom-2 h-28 w-28 opacity-[0.12]" />
        </div>
        <div className="relative mx-auto max-w-md px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-12">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" aria-label="Lavander, volver al inicio" className="text-[1.375rem]">
              <Logo claro />
            </Link>
            <div className="flex items-center gap-2">
              <MarcaPrueba claro />
              {menu}
            </div>
          </div>
          {volver && (
            <Link
              href={volver.href}
              className="enlace-volver mt-5 -ml-1 inline-flex items-center gap-1 rounded-full py-1 pr-2 pl-1 text-[0.9375rem] font-semibold text-white/95"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              {volver.texto}
            </Link>
          )}
          <div className={`flex items-end justify-between gap-3 ${volver ? "mt-2" : "mt-6"}`}>
            <div className="min-w-0">
              <h1 className="font-display text-[2rem] leading-[1.05] text-balance">{titulo}</h1>
              {bajada && <div className="mt-2 max-w-[34ch] text-[1rem] leading-snug text-white/95">{bajada}</div>}
            </div>
            {ilustracion && <div className="ilustracion-cabecera -mb-6 shrink-0">{ilustracion}</div>}
          </div>
          {cabecera}
        </div>
      </header>
      <main className="hoja sube relative z-10 -mt-6 w-full flex-1">
        <div className="mx-auto max-w-md px-5 pt-6 pb-10">{children}</div>
      </main>
      {accion ? (
        <div className="barra-accion sticky bottom-0 z-30">
          <div className="mx-auto max-w-md px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">{accion}</div>
        </div>
      ) : (
        navegacion && <BarraCliente actual={navegacion} />
      )}
    </div>
  );
}

// "Paso 2 de 3" del pedido: qué lavas, cuándo, revisar y pagar.
const NOMBRES_PASOS = ["Qué lavas", "Cuándo", "Revisar y pagar"];
export function IndicadorPasos({ paso }: { paso: 1 | 2 | 3 }) {
  return (
    <div>
      <p className="text-[0.875rem] font-bold text-lavanda-oscura">
        Paso {paso} de 3 <span className="font-semibold text-tinta-2">· {NOMBRES_PASOS[paso - 1]}</span>
      </p>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-1.5 rounded-full ${n <= paso ? "bg-lavanda" : "bg-lavanda-100"}`} />
        ))}
      </div>
    </div>
  );
}

// Título de sección dentro de la hoja
export function Seccion({ titulo, id, children, className, extra }: { titulo: ReactNode; id?: string; children: ReactNode; className?: string; extra?: ReactNode }) {
  return (
    <section aria-labelledby={id} className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 id={id} className="font-display text-[1.25rem] leading-tight">
          {titulo}
        </h2>
        {extra}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function BotonPrincipal({
  children,
  bajada,
  ...props
}: { children: ReactNode; bajada?: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props} className={`presionable boton-principal w-full ${props.className ?? ""}`}>
      <span className="block text-[1.0625rem] font-bold leading-tight">{children}</span>
      {bajada && <span className="mt-0.5 block text-[0.8125rem] font-medium opacity-90">{bajada}</span>}
    </button>
  );
}

export function EnlacePrincipal({ href, children, bajada }: { href: string; children: ReactNode; bajada?: ReactNode }) {
  return (
    <Link href={href} className="presionable boton-principal w-full">
      <span className="block text-[1.0625rem] font-bold leading-tight">{children}</span>
      {bajada && <span className="mt-0.5 block text-[0.8125rem] font-medium opacity-90">{bajada}</span>}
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
      <label htmlFor={id} className="block font-bold">
        {etiqueta}
      </label>
      {ayuda && (
        <p id={idAyuda} className="mt-0.5 text-[0.9375rem] leading-snug text-tinta-2">
          {ayuda}
        </p>
      )}
      <div className="mt-2">{children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedby })}</div>
      {error && (
        <p id={idError} className="mt-1.5 flex items-start gap-1.5 text-[0.9375rem] font-semibold text-error">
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
  opciones: { valor: T; titulo: string; detalle?: ReactNode; deshabilitada?: boolean; icono?: ReactNode }[];
  onChange: (v: T) => void;
  multiple?: boolean;
}) {
  const nombre = useId();
  const marcado = (v: T) => (Array.isArray(valor) ? valor.includes(v) : valor === v);
  return (
    <fieldset>
      <legend className="font-bold">{leyenda}</legend>
      <div className="tarjeta mt-2.5 overflow-hidden">
        {opciones.map((o) => (
          <label
            key={o.valor}
            className={`opcion flex cursor-pointer items-start gap-3 border-b border-tinta/6 px-4 py-3.5 last:border-b-0 ${marcado(o.valor) ? "bg-lavanda-50" : ""} ${o.deshabilitada ? "cursor-not-allowed opacity-50" : ""}`}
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
              className={`marca-opcion mt-0.5 grid h-6 w-6 shrink-0 place-items-center border-2 transition-colors ${multiple ? "rounded-[7px]" : "rounded-full"} ${marcado(o.valor) ? "border-lavanda bg-lavanda text-white" : "border-tinta/20 bg-white"}`}
            >
              {marcado(o.valor) && <Check className="h-3.5 w-3.5" />}
            </span>
            {o.icono && (
              <span aria-hidden="true" className={`-my-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${marcado(o.valor) ? "bg-white text-lavanda-oscura" : "bg-superficie text-tinta-2"}`}>
                {o.icono}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block font-semibold leading-snug">{o.titulo}</span>
              {o.detalle && <span className="mt-0.5 block text-[0.875rem] leading-snug text-tinta-2">{o.detalle}</span>}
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
          <span className="grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-lavanda-50">
            {valor ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={valor} alt="" className="h-full w-full object-cover" />
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 text-lavanda" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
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
            <span className="boton-contorno pointer-events-none peer-focus-visible:outline-[3px] peer-focus-visible:outline-lavanda peer-focus-visible:outline-offset-2">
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
        <svg key={n} viewBox="0 0 24 24" aria-hidden="true" className={`${tamano} ${n <= Math.round(valor) ? "text-sol" : "text-tinta/15"}`}>
          <path fill="currentColor" d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" />
        </svg>
      ))}
    </span>
  );
}

export function Aviso({ children, tono = "info" }: { children: ReactNode; tono?: "info" | "exito" | "alerta" }) {
  const estilos = {
    info: "bg-lavanda-50 text-tinta",
    exito: "bg-menta-50 text-tinta",
    alerta: "bg-sol-50 text-tinta",
  }[tono];
  return <div className={`rounded-2xl px-4 py-3 text-[0.9375rem] leading-snug ${estilos}`}>{children}</div>;
}

export function Fila({ etiqueta, valor, fuerte }: { etiqueta: ReactNode; valor: ReactNode; fuerte?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${fuerte ? "mt-1 border-t border-dashed border-tinta/15 pt-3" : "py-1.5"}`}>
      <dt className={fuerte ? "font-bold" : "text-tinta-2"}>{etiqueta}</dt>
      <dd className={`text-right tabular-nums ${fuerte ? "font-display text-[1.5rem] leading-none" : "font-semibold"}`}>{valor}</dd>
    </div>
  );
}
