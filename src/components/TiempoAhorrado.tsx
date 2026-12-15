"use client";

import { useId, useState } from "react";

/** Horas de trabajo a la mano por persona a la semana: separar, cargar, colgar, doblar y guardar. Sin contar la espera de la máquina. */
const HORAS_POR_PERSONA = 1.5;
const PERSONAS = [1, 2, 3, 4, 5];

function horas(n: number) {
  const r = Math.round(n * 10) / 10;
  return `${r.toLocaleString("es-CL")} h`;
}

/** Mini calculadora de la portada: cuánto tiempo recupera la casa al dejar de lavar. */
export function TiempoAhorrado() {
  const [personas, setPersonas] = useState(2);
  const nombre = useId();
  const semana = personas * HORAS_POR_PERSONA;
  const mes = Math.round((semana * 52) / 12);
  const anio = Math.round(semana * 52);

  return (
    <section aria-labelledby="tiempo" className="mt-10 rounded-[24px] bg-lavanda-50 px-4 pt-4 pb-4">
      <h2 id="tiempo" className="font-display text-[1.375rem] leading-tight">
        Tu fin de semana no es para lavar
      </h2>
      <p className="mt-1 leading-snug text-tinta-2">Un lavandero verificado lava, seca y dobla tu ropa. Tú recuperas horas cada semana.</p>
      <h3 className="mt-5 font-display text-[1.125rem] leading-tight">¿Cuánto tiempo recuperas?</h3>
      <fieldset className="mt-3">
        <legend className="font-bold">¿Cuántas personas viven en tu casa?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {PERSONAS.map((n) => (
            <label key={n} className="cursor-pointer">
              <input type="radio" name={nombre} className="peer sr-only" checked={personas === n} onChange={() => setPersonas(n)} />
              <span
                className={`grid h-12 min-w-12 place-items-center rounded-full px-3 font-bold tabular-nums transition-colors peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lavanda ${personas === n ? "bg-noche text-white" : "bg-white text-tinta-2 shadow-[var(--sombra-tarjeta)]"}`}
              >
                {n === 5 ? "5 o más" : n}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 grid grid-cols-3 gap-2" aria-live="polite">
        {[
          ["A la semana", horas(semana)],
          ["Al mes", `${mes} h`],
          ["Al año", `${anio} h`],
        ].map(([t, v], i) => (
          <p key={t} className="tarjeta px-3 py-3">
            <span className="block text-[0.8125rem] font-semibold text-tinta-2">{t}</span>
            <span className={`mt-1 block font-display text-[1.375rem] leading-none tabular-nums ${i === 2 ? "text-lavanda-oscura" : ""}`}>{v}</span>
          </p>
        ))}
      </div>
      <p className="mt-3 text-[0.875rem] leading-snug text-tinta-2">
        Estimado con 1,5 horas de trabajo por persona a la semana para separar, colgar, doblar y guardar, sin contar la espera de la lavadora. En un año
        son unas {Math.round(anio / 8)} jornadas de 8 horas.
      </p>
    </section>
  );
}
