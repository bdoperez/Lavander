import { Check } from "./Check";
import type { Lavandero } from "@/lib/tipos";

/** Sello que se gana al pasar los controles de identidad. Los lavanderos de ejemplo no lo llevan. */
export function SelloVerificado({ lavandero: l, claro }: { lavandero: Lavandero; claro?: boolean }) {
  if (l.ejemplo || l.estado !== "aprobado") return null;
  return (
    <span
      className={`pildora inline-flex items-center gap-1 ${claro ? "bg-white/15 text-white" : "bg-menta-50 text-menta-oscura"}`}
      title="Identidad y antecedentes revisados por Lavander"
    >
      <Check className="h-3 w-3" />
      Verificado
    </span>
  );
}
