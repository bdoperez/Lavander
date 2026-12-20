"use client";

import { DIAS } from "@/lib/estados";
import type { Dia } from "@/lib/tipos";

export function SelectorDias({ valor, onChange, error, leyenda = "¿Qué días lavas?" }: { valor: Dia[]; onChange: (d: Dia[]) => void; error?: string | null; leyenda?: string }) {
  return (
    <fieldset>
      <legend className="font-bold">{leyenda}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {DIAS.map((x) => {
          const on = valor.includes(x.valor);
          return (
            <label key={x.valor} className="cursor-pointer">
              <input type="checkbox" className="peer sr-only" checked={on} onChange={() => onChange(on ? valor.filter((y) => y !== x.valor) : [...valor, x.valor])} />
              <span className="ficha" data-on={on} data-tono="lavanda">
                <span className="sr-only">{x.largo}</span>
                <span aria-hidden="true">{x.corto}</span>
              </span>
            </label>
          );
        })}
      </div>
      {error && <p className="mt-1.5 font-semibold text-error">{error}</p>}
    </fieldset>
  );
}
