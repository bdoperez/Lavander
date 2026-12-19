import Link from "next/link";
import type { ReactNode } from "react";
import { Check } from "@/components/Check";
import { Abrigo, Bolsa, Canasto, Lavadora, Polera, Toallas } from "@/components/Ilustraciones";
import { Burbujas, Logo } from "@/components/Marca";
import { PrecioDesde } from "@/components/PrecioDesde";
import { TiempoAhorrado } from "@/components/TiempoAhorrado";
import { MarcaPrueba } from "@/components/ui";

const PASOS: { titulo: string; texto: string; fondo: string; dibujo: ReactNode }[] = [
  { titulo: "Pides", texto: "Eliges lavandero y ves el total antes de pagar.", fondo: "bg-lavanda-50", dibujo: <Bolsa className="h-14 w-14" /> },
  { titulo: "Lo lava", texto: "Tu ropa sola, sin mezclar. Sigues cada paso.", fondo: "bg-cielo-50", dibujo: <Lavadora className="h-14 w-14" /> },
  { titulo: "Vuelve lista", texto: "Seca y doblada, lista para guardar.", fondo: "bg-sol-50", dibujo: <Canasto className="h-14 w-14" /> },
];

const ROPA: { titulo: string; fondo: string; dibujo: ReactNode }[] = [
  { titulo: "Uso diario", fondo: "bg-cielo-50", dibujo: <Polera className="h-12 w-12" /> },
  { titulo: "Sábanas y toallas", fondo: "bg-sol-50", dibujo: <Toallas className="h-12 w-12" /> },
  { titulo: "Abrigos y delicadas", fondo: "bg-durazno-50", dibujo: <Abrigo className="h-12 w-12" /> },
];

const CONTROLES = ["Identidad comprobada con su cédula", "Certificado de antecedentes vigente", "Registro aprobado uno a uno", "Reseñas solo de clientes reales"];

const GARANTIAS = [
  { titulo: "Pago protegido", texto: "El lavandero recibe tu pago cuando confirmas que llegó todo bien." },
  { titulo: "Responde por tu ropa", texto: "La pesa al recibirla y se hace cargo si algo se daña o se pierde." },
  { titulo: "Ayuda si algo sale mal", texto: "Lo reportas en el pedido y tu pago queda retenido hasta resolverlo." },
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
              <h1 className="font-display text-[2.5rem] leading-[1.02] text-balance">Olvídate de lavar y doblar</h1>
              <p className="mt-3 max-w-[28ch] text-[1.0625rem] leading-snug text-white/85">Un lavandero verificado cerca de ti lava, seca y dobla tu ropa.</p>
            </div>
            <Canasto className="-mr-2 h-24 w-24 shrink-0 min-[380px]:h-28 min-[380px]:w-28" />
          </div>

          <Link
            href="/pedir"
            className="presionable mt-6 flex min-h-14 w-full flex-col items-center justify-center rounded-2xl bg-sol px-4 text-noche shadow-[0_10px_24px_-12px_rgb(18_8_46/0.6)]"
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
          <ol className="mt-3 grid grid-cols-3 gap-2.5">
            {PASOS.map((p, i) => (
              <li key={p.titulo} className="tarjeta flex flex-col items-center px-2 pt-2.5 pb-3 text-center">
                <span className={`relative grid w-full place-items-center rounded-2xl py-1.5 ${p.fondo}`}>
                  <span className="absolute top-1.5 left-1.5 grid h-6 w-6 place-items-center rounded-full bg-white text-[0.75rem] font-extrabold text-lavanda tabular-nums">
                    {i + 1}
                  </span>
                  {p.dibujo}
                </span>
                <strong className="mt-2 block font-bold leading-tight">{p.titulo}</strong>
                <span className="mt-1 block text-[0.8125rem] leading-snug text-tinta-2">{p.texto}</span>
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
          <ul className="mt-3 flex flex-col gap-2.5">
            {GARANTIAS.map((g) => (
              <li key={g.titulo} className="rounded-2xl bg-lavanda-50 px-4 py-3 leading-snug">
                <strong className="block font-bold">{g.titulo}</strong>
                <span className="text-[0.9375rem] text-tinta-2">{g.texto}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ganar" className="relative mt-10 overflow-hidden rounded-[24px] bg-noche px-5 pt-5 pb-5 text-white">
          <Burbujas className="absolute right-1 bottom-1 h-32 w-32 opacity-[0.12]" />
          <div className="relative flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <h2 id="ganar" className="font-display text-[1.5rem] leading-tight">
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
          <span className="mt-0.5 block text-[0.8125rem] font-medium opacity-80">Ves el total antes de pagar</span>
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
