import type { Prenda } from "@/lib/tipos";

/**
 * Símbolos de cuidado de las etiquetas de la ropa (norma ISO 3758), dibujados con el mismo trazo
 * que el resto de los íconos. Son el idioma propio de Lavander: todos los reconocen de su ropa.
 */
type Tipo = "tina30" | "tina40" | "tina60" | "mano" | "sinSecadora" | "plancha" | "tender";

const TINA = "M3 8.5l2.2 10.5h13.6L21 8.5";
const OLA = "M3 8.5c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0";

export function SimboloLavado({ tipo, className = "h-6 w-6" }: { tipo: Tipo; className?: string }) {
  const grados = { tina30: "30", tina40: "40", tina60: "60" } as Record<string, string>;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {grados[tipo] && (
        <>
          <path d={TINA} />
          <path d={OLA} />
          <text x="12" y="16.6" textAnchor="middle" fontSize="6.4" fontWeight="800" fill="currentColor" stroke="none" fontFamily="inherit">
            {grados[tipo]}
          </text>
        </>
      )}
      {tipo === "mano" && (
        <>
          <path d={TINA} />
          <path d={OLA} />
          <path d="M9 16.5l-1.6-2.4a.8.8 0 0 1 1.3-.9l.8.9v-3.3a.8.8 0 0 1 1.6 0v2.4-3a.8.8 0 0 1 1.6 0v3-2.4a.8.8 0 0 1 1.6 0v2.4-1.6a.8.8 0 0 1 1.6 0v2.6c0 1.6-1.1 2.8-2.7 2.8h-1.6c-.9 0-1.6-.4-2.2-1.1" />
        </>
      )}
      {tipo === "sinSecadora" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <circle cx="12" cy="12" r="5" />
          <path d="M4.5 4.5l15 15M19.5 4.5l-15 15" />
        </>
      )}
      {tipo === "plancha" && (
        <>
          <path d="M3.5 17.5h17c0-4.5-2.5-8-6.5-8H8.5L7 6.5H5" />
          <circle cx="12" cy="14" r="0.9" fill="currentColor" />
        </>
      )}
      {tipo === "tender" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <path d="M6.5 6.5c2.5 3 8.5 3 11 0" />
        </>
      )}
    </svg>
  );
}

/** Símbolo principal para cada tipo de ropa del pedido. */
export const SIMBOLO_PRENDA: Record<Prenda, Tipo> = {
  diaria: "tina40",
  sabanas_toallas: "tina60",
  abrigos_delicadas: "mano",
};
