import Link from "next/link";
import { Check } from "@/components/Check";
import { Destello } from "@/components/Destello";
import { Estallido } from "@/components/Estallido";
import { Pasillo } from "@/components/Pasillo";
import { Retrato } from "@/components/Retrato";

const CONTROLES = [
  { titulo: "Cédula y selfie", texto: "Comparamos su cara con la foto de su cédula." },
  { titulo: "Antecedentes al día", texto: "Nos entrega su certificado de antecedentes vigente." },
  { titulo: "Aprobación uno a uno", texto: "Revisamos cada registro antes de que reciba pedidos." },
  { titulo: "Reseñas de clientes", texto: "Solo opinan quienes ya le dejaron su ropa." },
];

export default function Bienvenida() {
  return (
    <div className="flex-1 overflow-x-clip bg-aguamarina text-negro">
      <div className="grano">
        <main className="mx-auto flex max-w-md flex-col pb-8">
          <section aria-labelledby="titular" className="relative h-[29rem] overflow-hidden">
            <Pasillo className="absolute inset-0 h-full w-full" />

            <div className="relative z-10 flex flex-col items-center pt-24 -skew-y-[8deg]">
              <p className="logo-letrero font-retro text-[4.6rem] leading-[0.9] text-rojo">
                Lavander
              </p>
              <p className="etiqueta mt-1 ml-14 bg-negro px-2 pt-1 pb-0.5 font-display text-[1.5rem] uppercase leading-none tracking-wide text-blanco">
                Lavado, secado y doblado
              </p>
            </div>
            <Destello className="absolute top-6 right-10 z-10 h-7 w-7 text-amarillo" />
            <Destello className="absolute top-16 right-4 z-10 h-4 w-4 text-blanco" />
            <Destello className="absolute top-60 right-6 z-10 h-8 w-8 text-amarillo" />
            <Destello className="absolute top-72 right-14 z-10 h-4 w-4 text-blanco" />

            <p className="etiqueta absolute top-3 left-3 z-20 -rotate-[7deg] rounded-[10px] bg-fucsia p-1.5">
              <span className="block rounded-[6px] border-2 border-blanco px-2.5 py-1.5 text-center font-display text-[1.25rem] uppercase leading-[0.95] text-blanco">
                Lavanderos
                <br />
                verificados
              </span>
            </p>

            <Estallido className="sticker absolute top-[12.5rem] right-2 z-20 h-24 w-24">
              <span className="block font-retro text-[1.25rem] leading-[0.95] text-negro">
                Por
                <br />
                kilo
              </span>
            </Estallido>

            <p className="linea-lateral absolute top-[13rem] left-4 z-20 font-display text-[1.375rem] uppercase leading-[1.02] text-blanco">
              Cédula
              <br />
              Antecedentes
              <br />
              Reseñas
            </p>

            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-48 bg-linear-to-b from-transparent to-negro/90" />

            <h1
              id="titular"
              className="titular absolute right-0 bottom-3 left-0 z-20 px-4 font-display uppercase leading-[0.84] text-blanco"
            >
              <span className="block text-[4.6rem]">Ropa lista</span>
              <span className="block text-[3.5rem]">para guardar</span>
            </h1>
          </section>
          <div aria-hidden="true" className="franjas-cassette" />

          <div className="px-5">
            <p className="mt-4 max-w-[36ch] text-[1.0625rem] leading-snug">
              Un lavandero verificado lava, seca y dobla tu ropa. Ves el precio total antes de confirmar.
            </p>

            <nav aria-label="¿Qué quieres hacer?" className="mt-4 flex flex-col gap-4">
              <Link
                href="/pedir"
                className="presionable linea-principal etiqueta -rotate-1 border-[3px] border-negro bg-rojo px-4 pt-2 pb-2.5 text-blanco"
              >
                <span className="block font-display text-[2.75rem] uppercase leading-none">Pedir lavado</span>
                <span className="block text-[0.9375rem] font-semibold">Quiero que laven mi ropa</span>
              </Link>
              <Link
                href="/lavandero"
                className="presionable linea-secundaria border-t-[3px] border-negro px-1 pt-2 pb-1"
              >
                <span className="block font-display text-[2.75rem] uppercase leading-none">Ganar lavando</span>
                <span className="block text-[0.9375rem] font-medium">Lava desde tu casa y fija tu tarifa por kilo</span>
              </Link>
            </nav>

            <p className="mt-4 text-center text-[0.9375rem]">
              ¿Ya tienes cuenta?{" "}
              <Link href="/ingresar" className="font-semibold underline decoration-2 underline-offset-4">
                Ingresa
              </Link>
            </p>
          </div>
        </main>
      </div>

      <div aria-hidden="true" className="damero" />
      <section aria-labelledby="confianza" className="grano grano-suave bg-negro text-blanco">
        <div className="mx-auto max-w-md px-5 pt-12 pb-14">
          <h2 id="confianza" className="font-display text-[4rem] uppercase leading-[0.86] text-aguamarina">
            Le dejas tu ropa a alguien verificado
          </h2>
          <p className="mt-4 max-w-[36ch] text-[1.0625rem] leading-snug">
            Antes de recibir su primer pedido, cada lavandero pasa por estos controles.
          </p>

          <figure className="etiqueta relative mt-8 -rotate-2 rounded-[8px] border-[3px] border-blanco bg-blanco px-5 pt-5 text-negro">
            <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-3 bg-amarillo/85" />
            <figcaption className="flex items-end justify-between gap-3 border-b-[3px] border-negro pb-2">
              <span className="font-display text-[1.75rem] uppercase leading-none">Ficha de lavandero</span>
              <span className="mb-0.5 rounded-[4px] bg-amarillo px-1.5 py-0.5 text-[0.8125rem] font-semibold uppercase text-negro">
                Ejemplo
              </span>
            </figcaption>
            <div className="relative mt-4 flex items-center gap-4">
              <span className="grid h-24 w-20 shrink-0 place-items-end overflow-hidden rounded-[4px] border-2 border-negro bg-aguamarina">
                <Retrato className="h-20 w-20 text-aguamarina-oscura" />
              </span>
              <span>
                <span className="block font-display text-[2rem] uppercase leading-none">Carmen R.</span>
                <span className="block text-[0.9375rem]">Lava en Vitacura</span>
                <span className="block text-[0.8125rem] text-negro/70">Persona y foto de ejemplo</span>
              </span>
              <span
                aria-hidden="true"
                className="absolute top-14 -left-2 -rotate-12 rounded-[6px] border-[3px] border-fucsia px-1.5 py-0.5 font-display text-[1.25rem] uppercase leading-none text-fucsia mix-blend-multiply"
              >
                Verificado
              </span>
            </div>
            <ul className="mt-4 flex flex-col">
              {CONTROLES.map((c) => (
                <li key={c.titulo} className="flex gap-3 border-t-2 border-negro/15 py-3">
                  <Check className="mt-0.5 h-6 w-6 shrink-0 text-aguamarina-oscura" />
                  <span>
                    <span className="block font-semibold">{c.titulo}</span>
                    <span className="block text-[0.9375rem] leading-snug">{c.texto}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="franjas-cassette -mx-5 mt-2 rounded-b-[5px]" />
          </figure>

          <p className="mt-8 flex items-start gap-3 text-[1.0625rem] leading-snug">
            <Check className="mt-0.5 h-6 w-6 shrink-0 text-amarillo" />
            <span>
              <strong className="font-semibold">El lavandero responde por tu ropa.</strong> La pesa y fotografía al
              recibirla, y se hace cargo si algo se daña o se pierde.
            </span>
          </p>
        </div>
      </section>

      <div aria-hidden="true" className="damero" />
      <section aria-labelledby="como-funciona" className="grano grano-suave bg-blanco text-negro">
        <div className="mx-auto max-w-md px-5 pt-10 pb-14">
          <h2 id="como-funciona" className="font-display text-[2.75rem] uppercase leading-none text-rojo">
            <span className="destacador">En este número</span>
          </h2>
          <ol className="mt-6 flex flex-col">
            <li className="flex gap-4 border-t-2 border-negro py-4">
              <span className="w-6 shrink-0 font-display text-[2rem] leading-none text-rojo tabular-nums">1</span>
              <p className="text-[1.0625rem] leading-snug">
                <strong className="font-semibold">Pides y ves el precio.</strong> Eliges un lavandero cerca de ti y sabes
                cuánto pagas antes de confirmar.
              </p>
            </li>
            <li className="flex gap-4 border-t-2 border-negro py-4">
              <span className="w-6 shrink-0 font-display text-[2rem] leading-none text-rojo tabular-nums">2</span>
              <p className="text-[1.0625rem] leading-snug">
                <strong className="font-semibold">Un lavandero lava tu ropa.</strong> La pesa al recibirla, con foto de la
                balanza, y te avisa en cada paso.
              </p>
            </li>
            <li className="flex gap-4 border-y-2 border-negro py-4">
              <span className="w-6 shrink-0 font-display text-[2rem] leading-none text-rojo tabular-nums">3</span>
              <p className="text-[1.0625rem] leading-snug">
                <strong className="font-semibold">Vuelve lista para guardar.</strong> Lavada, seca y doblada, en
                el día y hora que acordaron.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
