import Link from "next/link";
import type { ReactNode } from "react";
import { Check } from "@/components/Check";
import { Abrigo, Bolsa, Canasto, Lavadora, Polera, Toallas } from "@/components/Ilustraciones";
import { Burbujas, Logo } from "@/components/Marca";
import { SimboloLavado } from "@/components/SimbolosLavado";
import { PrecioDesde } from "@/components/PrecioDesde";
import { TiempoAhorrado } from "@/components/TiempoAhorrado";
import { MarcaPrueba } from "@/components/ui";

const PASOS: { titulo: string; texto: string; fondo: string; dibujo: ReactNode }[] = [
  { titulo: "Pides", texto: "Eliges lavandero y ves el total antes de pagar.", fondo: "bg-lavanda-50", dibujo: <Bolsa className="h-12 w-12" /> },
  { titulo: "Lo lava", texto: "Tu ropa sola, sin mezclar. Sigues cada paso.", fondo: "bg-cielo-50", dibujo: <Lavadora className="h-12 w-12" /> },
  { titulo: "Vuelve lista", texto: "Seca y doblada, lista para guardar.", fondo: "bg-sol-50", dibujo: <Canasto className="h-12 w-12" /> },
];

const ROPA: { titulo: string; fondo: string; dibujo: ReactNode; cuidado: ReactNode; cuidadoTexto: string }[] = [
  { titulo: "Uso diario", fondo: "bg-cielo-50", dibujo: <Polera className="h-12 w-12" />, cuidado: <SimboloLavado tipo="tina40" className="h-5 w-5" />, cuidadoTexto: "a 40°" },
  { titulo: "Sábanas y toallas", fondo: "bg-sol-50", dibujo: <Toallas className="h-12 w-12" />, cuidado: <SimboloLavado tipo="tina60" className="h-5 w-5" />, cuidadoTexto: "a 60°" },
  { titulo: "Abrigos y delicadas", fondo: "bg-durazno-50", dibujo: <Abrigo className="h-12 w-12" />, cuidado: <SimboloLavado tipo="mano" className="h-5 w-5" />, cuidadoTexto: "a mano" },
];

const CONTROLES = ["Identidad comprobada con su cédula", "Certificado de antecedentes vigente", "Registro aprobado uno a uno", "Reseñas solo de clientes reales"];

const GARANTIAS: { titulo: string; texto: string; fondo: string; icono: ReactNode }[] = [
  {
    titulo: "Pago protegido",
    texto: "El lavandero recibe tu pago cuando confirmas que llegó todo bien.",
    fondo: "bg-menta-50 text-menta-oscura",
    icono: (
      <>
        <rect x="4" y="10" width="16" height="10" rx="3" />
        <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
      </>
    ),
  },
  {
    titulo: "Responde por tu ropa",
    texto: "La pesa al recibirla y se hace cargo si algo se daña o se pierde.",
    fondo: "bg-cielo-50 text-[#1f6fb5]",
    icono: (
      <>
        <path d="M12 4v16M6 20h12" />
        <path d="M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0L5 8zM19 8l-2.5 6a3 3 0 0 0 5 0L19 8z" />
      </>
    ),
  },
  {
    titulo: "Ayuda si algo sale mal",
    texto: "Lo reportas en el pedido y tu pago queda retenido hasta resolverlo.",
    fondo: "bg-durazno-50 text-[#b4471f]",
    icono: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 16.5v.01" />
      </>
    ),
  },
];

export default function Bienvenida() {
  return (
    <div className="flex-1 overflow-x-clip bg-papel text-tinta">
      <header className="banda-lavanda relative overflow-hidden">
        {/* Las burbujas siguen a la columna del contenido, no al borde de la pantalla. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-md">
          <Burbujas className="absolute right-1 top-16 h-48 w-48 opacity-[0.16]" />
        </div>
        <div className="relative mx-auto max-w-md px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-8">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[1.625rem]">
              <Logo claro />
            </span>
            <div className="flex items-center gap-2">
              <MarcaPrueba claro />
              <Link href="/ingresar" className="presionable pildora min-h-8 bg-white px-3 text-[0.875rem] text-lavanda-oscura">
                Ingresar
              </Link>
            </div>
          </div>

          <div className="mt-9 flex items-end gap-2">
            <div className="min-w-0 flex-1">
              <h1 className="entra font-display text-[2.5rem] leading-[1.02] text-balance">Olvídate de lavar y doblar</h1>
              <p className="entra mt-3 max-w-[28ch] text-[1.0625rem] leading-snug text-white/95" style={{ "--retraso": "70ms" } as React.CSSProperties}>Un lavandero verificado cerca de ti lava, seca y dobla tu ropa.</p>
            </div>
            <Canasto className="entra -mr-2 h-24 w-24 shrink-0 min-[380px]:h-28 min-[380px]:w-28" />
          </div>

          <Link
            href="/pedir"
            style={{ "--retraso": "130ms" } as React.CSSProperties}
            className="entra presionable mt-6 flex min-h-14 w-full flex-col items-center justify-center rounded-2xl bg-sol px-4 text-noche shadow-[0_10px_24px_-12px_rgb(18_8_46/0.6)]"
          >
            <span className="text-[1.125rem] font-bold leading-tight">Pedir lavado</span>
          </Link>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <PrecioDesde />
            <Link href="/lavandero" className="presionable text-[0.9375rem] font-bold text-white underline decoration-white/50 decoration-2 underline-offset-4">
              ¿Tienes lavadora? Gana lavando
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md px-5 pt-8 pb-12">
        <section aria-labelledby="como-funciona">
          <h2 id="como-funciona" className="font-display text-[1.375rem] leading-tight">
            Así de simple
          </h2>
          {/* Una fila por paso, unidas por una línea: se lee de arriba abajo, como el seguimiento del pedido. */}
          <ol className="tarjeta mt-3 px-4 py-2">
            {PASOS.map((p, i) => (
              <li key={p.titulo} className="relative flex items-center gap-4 py-3">
                {i < PASOS.length - 1 && <span aria-hidden="true" className="absolute top-[4.25rem] bottom-[-0.75rem] left-8 w-0.5 rounded-full bg-lavanda-100" />}
                <span className={`relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${p.fondo}`}>
                  {p.dibujo}
                  <span className="absolute -top-1.5 -left-1.5 grid h-6 w-6 place-items-center rounded-full bg-lavanda text-[0.75rem] font-extrabold text-white tabular-nums ring-[3px] ring-white">
                    {i + 1}
                  </span>
                </span>
                <span className="min-w-0">
                  <strong className="block text-[1.0625rem] font-bold leading-tight">{p.titulo}</strong>
                  <span className="mt-0.5 block text-[0.9375rem] leading-snug text-tinta-2">{p.texto}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <nav aria-label="¿Qué lavamos?" className="mt-8">
          <h2 className="font-display text-[1.375rem] leading-tight">Qué lavamos</h2>
          <ul className="mt-3 grid grid-cols-3 gap-2.5">
            {ROPA.map((r) => (
              <li key={r.titulo}>
                <Link href="/pedir" className="presionable tarjeta flex h-full flex-col items-center gap-1.5 px-2 pt-2.5 pb-3 text-center">
                  <span className={`grid w-full place-items-center rounded-2xl py-1 ${r.fondo}`}>{r.dibujo}</span>
                  <span className="text-[0.8125rem] font-bold leading-tight">{r.titulo}</span>
                  <span className="mt-auto inline-flex items-center gap-1 text-[0.75rem] font-semibold text-tinta-2">
                    {r.cuidado}
                    {r.cuidadoTexto}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <TiempoAhorrado />

        <section aria-labelledby="confianza" className="mt-10">
          <h2 id="confianza" className="font-display text-[1.375rem] leading-tight text-balance">
            Le dejas tu ropa a alguien verificado
          </h2>
          <ul className="tarjeta mt-3 grid grid-cols-1 gap-2.5 px-4 py-4 min-[380px]:grid-cols-2">
            {CONTROLES.map((c) => (
              <li key={c} className="flex items-start gap-2 text-[0.9375rem] leading-snug">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-menta-50 text-menta">
                  <Check className="h-3 w-3" />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <ul className="tarjeta mt-3 px-4 py-1">
            {GARANTIAS.map((g) => (
              <li key={g.titulo} className="flex items-start gap-3.5 border-b border-tinta/6 py-3.5 leading-snug last:border-b-0">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${g.fondo}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {g.icono}
                  </svg>
                </span>
                <span>
                  <strong className="block font-bold">{g.titulo}</strong>
                  <span className="text-[0.9375rem] text-tinta-2">{g.texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ganar" className="relative mt-10 overflow-hidden rounded-[24px] bg-noche px-5 pt-5 pb-5 text-white">
          <Burbujas className="absolute right-1 bottom-1 h-32 w-32 opacity-[0.12]" />
          <div className="relative flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <h2 id="ganar" className="font-display text-[1.5rem] leading-tight text-balance">
                Gana lavando desde tu casa
              </h2>
              <p className="mt-1.5 text-[0.9375rem] leading-snug text-white/80">Tú pones la tarifa y los horarios. Te pagamos cada lavado.</p>
            </div>
            <Lavadora className="-mt-2 -mr-3 h-24 w-24 shrink-0" />
          </div>
          <Link
            href="/lavandero"
            className="presionable relative mt-4 flex min-h-12 items-center justify-center rounded-2xl bg-sol px-4 font-bold text-noche"
          >
            Ver cuánto puedo ganar
          </Link>
        </section>

        <Link href="/pedir" className="presionable boton-principal mt-10 w-full">
          <span className="block text-[1.125rem] font-bold leading-tight">Pedir lavado</span>
          <span className="mt-0.5 block text-[0.8125rem] font-medium opacity-90">Ves el total antes de pagar</span>
        </Link>
        <p className="mt-5 text-center text-[0.9375rem] text-tinta-2">
          ¿Ya tienes cuenta?{" "}
          <Link href="/ingresar" className="font-bold text-lavanda underline decoration-2 underline-offset-4">
            Ingresa
          </Link>
        </p>
      </main>
    </div>
  );
}
