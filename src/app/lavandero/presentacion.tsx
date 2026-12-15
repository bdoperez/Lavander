"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Check } from "@/components/Check";
import { Lavadora } from "@/components/Ilustraciones";
import { MenuCuenta } from "@/components/MenuCuenta";
import { Pagina } from "@/components/ui";
import { leerRegistroGuardado, useDatos } from "@/lib/datos";
import { pesos, TARIFA_REFERENCIA } from "@/lib/precios";

const KILOS = [20, 30, 40, 50];
const DIAS_SEMANA = [1, 2, 3, 4, 5, 6];

const DECIDES = [
  ["Tu tarifa por kilo", "y la cambias cuando quieras."],
  ["Tus días y horarios,", "y pausas cuando lo necesites."],
  ["Qué ropa recibes", "y qué pedidos aceptas."],
];

const NECESITAS = ["Lavadora", "Un lugar para secar la ropa", "Una balanza para pesarla", "Un celular con cámara"];

const PAGO = [
  ["Te pagamos cada lavado,", "no a fin de mes."],
  ["El cliente paga al pedir.", "Ese pago queda guardado y no depende de que te pague a ti."],
  ["Se libera cuando el cliente confirma", "que recibió todo bien, o solo a las 48 horas de la entrega si no responde ni reporta un problema."],
];

const PROTECCION = [
  ["Fotos al recibir la ropa.", "Pesas y fotografías la ropa, y anotas las manchas o daños que ya traía. Así nadie te culpa por eso."],
  ["Eliges qué ropa no recibes,", "como cuero o prendas que solo se lavan en seco."],
  ["Lavander revisa cada reclamo", "con las fotos y escuchando a ambas partes antes de resolver."],
];

/** "Gana lavando": lo que gana y cómo funciona, antes de pedirle datos o documentos. */
export function PresentacionLavandero() {
  const d = useDatos();
  const [kg, setKg] = useState(20);
  const [dias, setDias] = useState(4);
  // Si dejó el registro a medias, el botón lo invita a seguir donde iba.
  const [aMedias] = useState(() => Boolean(leerRegistroGuardado()));
  const porSemana = kg * dias * TARIFA_REFERENCIA;
  const porMes = porSemana * 4;

  return (
    <Pagina
      tono="noche"
      titulo="Gana lavando desde tu casa"
      bajada="Un ingreso desde tu casa, en tus horarios: lavas, secas y doblas ropa de personas de Vitacura."
      volver={{ href: "/", texto: "Portada" }}
      menu={<MenuCuenta />}
      ilustracion={<Lavadora className="h-24 w-24" />}
      accion={
        <Link href="/lavandero?registro=1" className="presionable boton-principal w-full">
          <span className="block text-[1.125rem] font-bold leading-tight">{aMedias ? "Seguir mi registro" : "Quiero registrarme"}</span>
          <span className="mt-0.5 block text-[0.8125rem] font-medium opacity-80">
            {aMedias ? "Tu avance quedó guardado" : "4 pasos, y tu avance queda guardado"}
          </span>
        </Link>
      }
    >
      <section aria-labelledby="calculo" className="rounded-[24px] bg-sol-50 px-4 pt-4 pb-4">
        <h2 id="calculo" className="font-display text-[1.375rem] leading-tight">
          ¿Cuánto podrías ganar?
        </h2>
        <Chips leyenda="Kilos que lavas al día" valores={KILOS} valor={kg} onChange={setKg} texto={(n) => `${n} kg`} />
        <Chips leyenda="Días a la semana" valores={DIAS_SEMANA} valor={dias} onChange={setDias} texto={String} />
        <div className="mt-4 grid grid-cols-2 gap-2.5" aria-live="polite">
          <p className="tarjeta px-3.5 py-3">
            <span className="block text-[0.8125rem] font-semibold text-tinta-2">A la semana</span>
            <span className="mt-1 block font-display text-[1.375rem] leading-none tabular-nums">{pesos(porSemana)}</span>
          </p>
          <p className="tarjeta px-3.5 py-3">
            <span className="block text-[0.8125rem] font-semibold text-tinta-2">Al mes</span>
            <span className="mt-1 block font-display text-[1.375rem] leading-none text-menta-oscura tabular-nums">{pesos(porMes)}</span>
          </p>
        </div>
        <p className="mt-3 text-[0.875rem] leading-snug text-tinta-2">
          Calculado con {pesos(TARIFA_REFERENCIA)} por kilo y pedidos todos esos días, en 4 semanas. Si haces retiro y despacho, sumas{" "}
          {pesos(d.ajustes.trasladoCerca)} o {pesos(d.ajustes.trasladoMedio)} por pedido. Lo que ganes depende de tu tarifa y de los pedidos que
          lleguen.
        </p>
      </section>

      <p className="mt-6 rounded-2xl bg-menta-50 px-4 py-3.5 leading-snug">
        <strong className="font-bold">Te quedas con todo lo que cobras por kilo y por el retiro.</strong> La parte de Lavander (
        {d.ajustes.comisionPct}%) la paga el cliente, aparte.
      </p>

      <Lista titulo="Cómo y cuándo te pagamos" items={PAGO} />
      <Lista titulo="Tú decides" items={DECIDES} />
      <Lista titulo="Cómo te proteges" items={PROTECCION} />

      <section aria-labelledby="necesitas" className="mt-8">
        <h2 id="necesitas" className="font-display text-[1.25rem] leading-tight">
          Qué necesitas
        </h2>
        <ul className="mt-3 grid grid-cols-2 gap-2.5">
          {NECESITAS.map((n) => (
            <li key={n} className="tarjeta flex items-center gap-2.5 px-3.5 py-3 leading-tight font-semibold">
              <Check className="h-4 w-4 shrink-0 text-menta" />
              {n}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[0.9375rem] leading-snug text-tinta-2">
          Para registrarte te pedimos tu cédula, una selfie, tu certificado de antecedentes y una foto de perfil. Los documentos los ve
          solo administración; tus clientes ven tu nombre y tu foto. Revisamos cada registro antes de que recibas pedidos.
        </p>
      </section>

      <p className="mt-8 leading-snug text-tinta-2">
        Lavander es para quien quiere sumar un ingreso sin salir de casa: si cuidas a tus hijos, estás en postnatal, te jubilaste o
        quieres usar mejor tu tiempo. Tú pones el cuidado; nosotros te traemos los clientes y el pago.
      </p>
    </Pagina>
  );
}

function Lista({ titulo, items }: { titulo: string; items: string[][] }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-[1.25rem] leading-tight">{titulo}</h2>
      <ul className="tarjeta mt-3 px-4 py-1">
        {items.map(([a, b]) => (
          <li key={a} className="flex gap-3 border-b border-tinta/6 py-3 leading-snug last:border-b-0">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-menta" />
            <span>
              <strong className="font-semibold">{a}</strong> {b}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Chips({
  leyenda,
  valores,
  valor,
  onChange,
  texto,
}: {
  leyenda: string;
  valores: number[];
  valor: number;
  onChange: (n: number) => void;
  texto: (n: number) => string;
}) {
  const nombre = useId();
  return (
    <fieldset className="mt-4">
      <legend className="font-bold">{leyenda}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {valores.map((n) => (
          <label key={n} className="cursor-pointer">
            <input type="radio" name={nombre} className="peer sr-only" checked={valor === n} onChange={() => onChange(n)} />
            <span
              className={`grid h-12 min-w-12 place-items-center rounded-full px-3 font-bold tabular-nums transition-colors peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavanda ${valor === n ? "bg-noche text-white" : "bg-white text-tinta-2 shadow-[var(--sombra-tarjeta)]"}`}
            >
              {texto(n)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
