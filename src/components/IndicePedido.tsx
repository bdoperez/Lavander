import { Check } from "./Check";
import { PASOS, detalleEstado, horaCorta, nombreEstado } from "@/lib/estados";
import type { Pedido } from "@/lib/tipos";

// Seguimiento como el índice de una revista: pasos numerados con reglas.
export function IndicePedido({ pedido }: { pedido: Pedido }) {
  if (pedido.estado === "rechazado" || pedido.estado === "cancelado") {
    return (
      <div className="border-y-[3px] border-negro py-4">
        <p className="font-display text-[1.75rem] uppercase leading-none">{nombreEstado(pedido.estado, pedido.entrega)}</p>
        <p className="mt-1 leading-snug">{detalleEstado(pedido.estado, pedido.entrega)}</p>
      </div>
    );
  }
  const actual = pedido.estado === "calificado" ? PASOS.length - 1 : PASOS.indexOf(pedido.estado);
  return (
    <ol className="border-t-[3px] border-negro">
      {PASOS.map((paso, i) => {
        const hecho = i < actual || (i === actual && paso === "entregado");
        const ahora = i === actual && !hecho;
        const cuando = pedido.historial.find((h) => h.estado === paso)?.en;
        return (
          <li
            key={paso}
            aria-current={ahora ? "step" : undefined}
            className={`flex items-start gap-4 border-b-2 py-3 ${ahora ? "border-negro" : "border-negro/15"} ${i > actual ? "text-negro/65" : ""}`}
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] font-display text-[1.25rem] leading-none tabular-nums ${
                hecho ? "border-negro bg-negro text-aguamarina" : ahora ? "border-negro bg-rojo text-blanco" : "border-negro/30"
              }`}
            >
              {hecho ? <Check className="h-5 w-5" /> : i + 1}
            </span>
            <span className="min-w-0 flex-1 pt-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className={`font-semibold ${ahora ? "text-[1.0625rem]" : ""}`}>{nombreEstado(paso, pedido.entrega)}</span>
                {cuando && <span className="shrink-0 text-[0.8125rem] text-negro/75">{horaCorta(cuando)}</span>}
              </span>
              {ahora && <span className="mt-0.5 block leading-snug">{detalleEstado(paso, pedido.entrega)}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
