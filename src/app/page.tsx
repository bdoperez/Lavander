import Link from "next/link";
import type { ReactNode } from "react";
import { Check } from "@/components/Check";
import { Abrigo, Canasto, Lavadora, Polera, Toallas } from "@/components/Ilustraciones";
import { Burbujas, Logo } from "@/components/Marca";
import { PrecioDesde } from "@/components/PrecioDesde";
import { TiempoAhorrado } from "@/components/TiempoAhorrado";
import { MarcaPrueba } from "@/components/ui";

const ROPA: { titulo: string; fondo: string; dibujo: ReactNode }[] = [
  { titulo: "Ropa de uso diario", fondo: "bg-cielo-50", dibujo: <Polera className="h-16 w-16" /> },
  { titulo: "Sábanas y toallas", fondo: "bg-sol-50", dibujo: <Toallas className="h-16 w-16" /> },
  { titulo: "Abrigos y delicadas", fondo: "bg-durazno-50", dibujo: <Abrigo className="h-16 w-16" /> },
];

const PASOS = [
  { titulo: "Pides y ves el precio", texto: "Eliges un lavandero cerca de ti y sabes cuánto pagas antes de confirmar." },
  { titulo: "Un lavandero lava tu ropa", texto: "La pesa y fotografía al recibirla, la lava sola, y ves cada paso en la app." },
  { titulo: "Vuelve lista para guardar", texto: "Lavada, seca y doblada. Confirmas que llegó bien y recién ahí le pagamos al lavandero." },
];

const SI_ALGO_SALE_MAL = [
  "Lo reportas desde el pedido, en la app.",
  "Revisamos las fotos que el lavandero tomó al recibir tu ropa y lo vemos con él o ella.",
  "Mientras lo resolvemos, tu pago queda retenido.",
  "Si una prenda se dañó o se perdió en el lavado, el lavandero responde por ella.",
];

const CONTROLES = [
  { titulo: "Identidad comprobada", texto: "Comparamos su selfie y su foto de perfil con su cédula." },
  { titulo: "Antecedentes al día", texto: "Nos entrega su certificado de antecedentes vigente." },
  { titulo: "Aprobación uno a uno", texto: "Revisamos cada registro antes de que reciba pedidos." },
  { titulo: "Reseñas de clientes", texto: "Solo opinan quienes ya le dejaron su ropa." },
];

export default function Bienvenida() {
  return (
    <div className="flex-1 overflow-x-clip bg-papel text-tinta">
      <header className="banda-lavanda relative overflow-hidden">
        {/* Las burbujas siguen a la columna del contenido, no al borde de la pantalla. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-md">
          <Burbujas className="absolute right-1 top-16 h-48 w-48 opacity-[0.16]" />
        </div>
        <div className="relative mx-auto max-w-md px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-20">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[1.625rem]">
              <Logo claro />
            </span>
            <div className="flex items-center gap-2">
              <MarcaPrueba claro />
              <Link href="/lavandero" className="presionable pildora min-h-8 bg-white/15 px-3 text-[0.875rem] text-white ring-1 ring-white/40">
                Gana lavando
              </Link>
              <Link href="/ingresar" className="presionable pildora min-h-8 bg-white px-3 text-[0.875rem] text-lavanda-oscura">
                Ingresar
              </Link>
            </div>
          </div>

          <div className="mt-8 flex items-end gap-2">
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-[2.375rem] leading-[1.02] text-balance">Olvídate de lavar y doblar</h1>
              <p className="mt-3 max-w-[30ch] text-[1.0625rem] leading-snug text-white/85">
                Un lavandero verificado de Vitacura lava, seca y dobla tu ropa en su casa, y te la devuelve lista para guardar.
              </p>
              <PrecioDesde />
            </div>
            <Canasto className="-mr-2 h-24 w-24 shrink-0 min-[380px]:h-32 min-[380px]:w-32" />
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto -mt-12 max-w-md px-5 pb-12">
        <nav aria-label="¿Qué lavamos?" className="grid grid-cols-3 gap-2.5">
          {ROPA.map((r) => (
            <Link key={r.titulo} href="/pedir" className="presionable tarjeta flex flex-col items-center gap-2 px-2 pt-2.5 pb-3 text-center">
              <span className={`grid w-full place-items-center rounded-2xl py-1.5 ${r.fondo}`}>{r.dibujo}</span>
              <span className="text-[0.8125rem] font-bold leading-tight">{r.titulo}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-5">
          <Link href="/pedir" className="presionable boton-principal w-full">
            <span className="block text-[1.125rem] font-bold leading-tight">Pedir lavado</span>
            <span className="mt-0.5 block text-[0.8125rem] font-medium opacity-80">Eliges lavandero y ves el total antes de pagar</span>
          </Link>
        </div>

        <Link href="/lavandero" className="presionable tarjeta mt-3 flex items-center gap-3 px-3.5 py-3">
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sol-50">
            <Lavadora className="h-11 w-11" />
          </span>
          <span className="min-w-0 flex-1 leading-snug">
            <strong className="block font-bold">¿Tienes lavadora? Gana lavando</strong>
            <span className="block text-[0.875rem] text-tinta-2">Un ingreso desde tu casa, en tus horarios. Mira cuánto podrías ganar.</span>
          </span>
          <span aria-hidden="true" className="text-[1.5rem] leading-none text-lavanda">›</span>
        </Link>

        <TiempoAhorrado />

        <section aria-labelledby="como-funciona" className="mt-10">
          <h2 id="como-funciona" className="font-display text-[1.375rem] leading-tight">
            Cómo funciona
          </h2>
          <ol className="tarjeta mt-3 px-4 py-1">
            {PASOS.map((p, i) => (
              <li key={p.titulo} className="flex gap-3 border-b border-tinta/6 py-3.5 last:border-b-0">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lavanda-50 text-[0.9375rem] font-extrabold text-lavanda tabular-nums">
                  {i + 1}
                </span>
                <p className="pt-0.5 leading-snug">
                  <strong className="block font-bold">{p.titulo}</strong>
                  <span className="text-[0.9375rem] text-tinta-2">{p.texto}</span>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="confianza" className="mt-10">
          <h2 id="confianza" className="font-display text-[1.375rem] leading-tight text-balance">
            Le dejas tu ropa a alguien verificado
          </h2>
          <p className="mt-1.5 text-[0.9375rem] leading-snug text-tinta-2">
            Antes de recibir su primer pedido, cada lavandero pasa por estos controles.
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2.5">
            {CONTROLES.map((c) => (
              <li key={c.titulo} className="tarjeta px-3.5 py-3.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-menta-50 text-menta">
                  <Check className="h-4 w-4" />
                </span>
                <span className="mt-2 block font-bold leading-tight">{c.titulo}</span>
                <span className="mt-1 block text-[0.875rem] leading-snug text-tinta-2">{c.texto}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2.5 rounded-2xl bg-lavanda-50 px-4 py-3 text-[0.9375rem] leading-snug">
            <p>
              <strong className="font-bold">Tu pago queda protegido.</strong> Se lo entregamos al lavandero solo cuando confirmas que
              recibiste tu ropa y está todo bien.
            </p>
            <p>
              <strong className="font-bold">Tu ropa se lava sola.</strong> Nunca se mezcla con la de otros clientes.
            </p>
            <p>
              <strong className="font-bold">El lavandero responde por tu ropa.</strong> La pesa y fotografía al recibirla, anota cualquier mancha o
              daño que ya traía, y se hace cargo si algo se daña o se pierde.
            </p>
          </div>
        </section>

        <section aria-labelledby="si-algo-sale-mal" className="mt-10">
          <h2 id="si-algo-sale-mal" className="font-display text-[1.375rem] leading-tight">
            Si algo sale mal
          </h2>
          <ol className="tarjeta mt-3 px-4 py-1">
            {SI_ALGO_SALE_MAL.map((t, i) => (
              <li key={t} className="flex gap-3 border-b border-tinta/6 py-3 leading-snug last:border-b-0">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-durazno-50 text-[0.875rem] font-extrabold tabular-nums">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-[0.9375rem]">{t}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="ganar" className="relative mt-10 overflow-hidden rounded-[24px] bg-noche px-5 pt-5 pb-5 text-white">
          <Burbujas className="absolute right-1 bottom-1 h-32 w-32 opacity-[0.12]" />
          <div className="relative flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <h2 id="ganar" className="font-display text-[1.5rem] leading-tight">
                ¿Quieres ganar lavando?
              </h2>
              <p className="mt-1.5 text-[0.9375rem] leading-snug text-white/80">
                Un ingreso desde tu casa, en tus horarios. Fijas tu tarifa, te quedas con todo lo que cobras por kilo y te pagamos cada lavado.
              </p>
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

        <p className="mt-8 text-center text-[0.9375rem] text-tinta-2">
          ¿Ya tienes cuenta?{" "}
          <Link href="/ingresar" className="font-bold text-lavanda underline decoration-2 underline-offset-4">
            Ingresa
          </Link>
        </p>
      </main>
    </div>
  );
}
