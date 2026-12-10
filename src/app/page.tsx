import Link from "next/link";
import { Estallido } from "@/components/Estallido";
import { Lavadoras } from "@/components/Lavadoras";

export default function Bienvenida() {
  return (
    <div className="flex-1 overflow-x-clip bg-rojo">
      <div className="grano">
      <main className="mx-auto flex max-w-md flex-col px-5 pt-5 pb-8">
        <header>
          <p className="font-retro text-[3.75rem] leading-none text-crema -rotate-3 -ml-1 [text-shadow:0_3px_0_var(--rojo-oscuro)]">
            Lavander
          </p>
          <p className="mt-3 flex justify-between border-y-2 border-crema/80 py-1 text-[0.8125rem] font-semibold uppercase tracking-wide text-crema">
            <span>Vitacura</span>
            <span>Edición N°1</span>
            <span>Lavado por kilo</span>
          </p>
        </header>

        <section aria-labelledby="titular" className="relative mt-3">
          <h1
            id="titular"
            className="titular relative z-10 font-display uppercase leading-[0.84] text-amarillo"
          >
            <span className="block text-[5.15rem]">Ropa lista</span>
            <span className="block text-[3.9rem]">para guardar</span>
          </h1>
          <div className="relative -mt-12">
            <Lavadoras className="relative mx-auto block w-[92%] -rotate-1" />
            <Estallido className="sticker absolute bottom-6 -left-3 z-20 h-24 w-24">
              <span className="block font-retro text-[1.25rem] leading-[0.95] text-rojo-oscuro">
                Por
                <br />
                kilo
              </span>
            </Estallido>
            <p className="etiqueta absolute -right-1 bottom-24 z-20 rotate-6 rounded-[4px] border-[3px] border-crema bg-amarillo px-2.5 py-1 font-display text-[1.125rem] uppercase leading-none text-rojo-oscuro">
              Con garantía
            </p>
          </div>
        </section>

        <p className="mt-5 max-w-[36ch] text-[1rem] leading-snug text-crema">
          Un vecino de tu barrio lava, seca y dobla tu ropa. Ves el precio total antes de confirmar y las reseñas de
          cada lavandero.
        </p>

        <nav aria-label="¿Qué quieres hacer?" className="mt-5 flex flex-col gap-4">
          <Link href="/pedir" className="presionable linea-principal etiqueta -rotate-1 border-[3px] border-crema bg-amarillo px-4 pt-2 pb-2.5 text-rojo-oscuro">
            <span className="block font-display text-[2.75rem] uppercase leading-none">Pedir lavado</span>
            <span className="block text-[0.9375rem] font-semibold text-tinta">Quiero que laven mi ropa</span>
          </Link>
          <Link href="/lavandero" className="presionable linea-secundaria border-t-[3px] border-crema px-1 pt-2 pb-1 text-crema">
            <span className="block font-display text-[2.75rem] uppercase leading-none">Ganar lavando</span>
            <span className="block text-[0.9375rem] font-medium">Lava desde tu casa y fija tu tarifa por kilo</span>
          </Link>
        </nav>

        <p className="mt-4 text-center text-[0.9375rem] text-crema">
          ¿Ya tienes cuenta?{" "}
          <Link href="/ingresar" className="font-semibold underline decoration-2 underline-offset-4">
            Ingresa
          </Link>
        </p>
      </main>
      </div>

      <section aria-labelledby="como-funciona" className="grano grano-suave bg-crema text-tinta">
        <div className="mx-auto max-w-md px-5 pt-10 pb-14">
          <h2 id="como-funciona" className="font-display text-[2.75rem] uppercase leading-none text-rojo">
            En este número
          </h2>
          <ol className="mt-6 flex flex-col">
            <li className="flex gap-4 border-t-2 border-tinta py-4">
              <span className="w-6 shrink-0 font-display text-[2rem] leading-none text-rojo tabular-nums">1</span>
              <p className="text-[1.0625rem] leading-snug">
                <strong className="font-semibold">Pides y ves el precio.</strong> Eliges un lavandero cerca de ti y sabes
                cuánto pagas antes de confirmar.
              </p>
            </li>
            <li className="flex gap-4 border-t-2 border-tinta py-4">
              <span className="w-6 shrink-0 font-display text-[2rem] leading-none text-rojo tabular-nums">2</span>
              <p className="text-[1.0625rem] leading-snug">
                <strong className="font-semibold">Un vecino lava tu ropa.</strong> La pesa al recibirla, con foto de la
                balanza, y te avisa en cada paso.
              </p>
            </li>
            <li className="flex gap-4 border-y-2 border-tinta py-4">
              <span className="w-6 shrink-0 font-display text-[2rem] leading-none text-rojo tabular-nums">3</span>
              <p className="text-[1.0625rem] leading-snug">
                <strong className="font-semibold">Vuelve lista para guardar.</strong> Lavada, seca y doblada, con
                garantía ante daño o pérdida.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
