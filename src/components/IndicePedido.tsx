import { Check } from "./Check";
import { PASOS, detalleEstado, horaCorta, nombreEstado } from "@/lib/estados";
import type { Pedido } from "@/lib/tipos";

// Seguimiento del pedido: línea de tiempo con el paso actual marcado en lavanda.
export function IndicePedido({ pedido, plano }: { pedido: Pedido; plano?: boolean }) {
  if (pedido.estado === "rechazado" || pedido.estado === "cancelado") {
    return (
      <div className="tarjeta px-4 py-4">
        <p className="font-display text-[1.25rem] leading-tight">{nombreEstado(pedido.estado, pedido.entrega)}</p>
        <p className="mt-1 leading-snug text-tinta-2">{detalleEstado(pedido.estado, pedido.entrega)}</p>
      </div>
    );
  }
  const actual = pedido.estado === "calificado" ? PASOS.length - 1 : PASOS.indexOf(pedido.estado);
  return (
    <ol className={plano ? "-mx-0 pb-2" : "tarjeta px-4 py-2"}>
      {PASOS.map((paso, i) => {
        const hecho = i < actual || (i === actual && paso === "entregado");
        const ahora = i === actual && !hecho;
        const cuando = pedido.historial.find((h) => h.estado === paso)?.en;
        const ultimo = i === PASOS.length - 1;
        return (
          <li key={paso} aria-current={ahora ? "step" : undefined} className="relative flex items-start gap-3 py-2.5">
            {!ultimo && (
              <span
                aria-hidden="true"
                className={`absolute top-10 bottom-[-0.375rem] left-[0.9375rem] w-0.5 rounded-full ${i < actual ? "bg-lavanda" : "bg-tinta/10"}`}
              />
            )}
            <span
              className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full text-[0.875rem] font-bold tabular-nums ${
                hecho ? "bg-lavanda text-white" : ahora ? "bg-sol text-noche ring-4 ring-sol-50" : "bg-superficie text-tinta-3"
              }`}
            >
              {hecho ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={`min-w-0 flex-1 pt-1 ${i > actual ? "text-tinta-3" : ""}`}>
              <span className="flex items-baseline justify-between gap-2">
                <span className={ahora ? "font-bold" : "font-semibold"}>{nombreEstado(paso, pedido.entrega)}</span>
                {cuando && <span className="shrink-0 text-[0.8125rem] text-tinta-3">{horaCorta(cuando)}</span>}
              </span>
              {ahora && <span className="mt-0.5 block text-[0.9375rem] leading-snug text-tinta-2">{detalleEstado(paso, pedido.entrega)}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
