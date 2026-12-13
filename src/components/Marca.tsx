// Marca Lavander (Burbuja): una ramita de lavanda cuyas flores son burbujas de jabón.

export function Simbolo({ className, color = "currentColor", acento }: { className?: string; color?: string; acento?: string }) {
  const a = acento ?? color;
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path d="M24 46V20" stroke={color} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M24 40c-3.6 0-7.4-2-8.8-5.4 4-.6 7.4 1.4 8.8 3.8" fill={color} />
      <circle cx="18.6" cy="29" r="5.2" fill={color} />
      <circle cx="29.4" cy="25.6" r="4.8" fill={color} />
      <circle cx="19.8" cy="18.2" r="4.2" fill={color} />
      <circle cx="28.2" cy="14.4" r="3.4" fill={color} />
      <circle cx="22.6" cy="6.8" r="3.4" fill="none" stroke={a} strokeWidth="2.3" />
      <circle cx="30.4" cy="4.4" r="1.8" fill={a} />
    </svg>
  );
}

// Logotipo completo: símbolo y nombre en minúsculas.
export function Logo({ claro, className }: { claro?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className ?? ""}`}>
      <Simbolo className="h-[1.15em] w-[1.15em]" color={claro ? "#fff" : "var(--lavanda)"} acento="var(--sol)" />
      <span className={`font-extrabold tracking-[-0.04em] leading-none ${claro ? "text-white" : "text-tinta"}`}>lavander</span>
    </span>
  );
}

// Burbujas de decoración, siempre detrás del contenido.
// Todas caben enteras en el cuadro de 100 × 100 (con su borde), así ninguna queda cortada.
const BURBUJAS: [number, number, number, boolean][] = [
  [20, 22, 13, false],
  [40, 74, 4, true],
  [47, 15, 3, true],
  [70, 72, 20, false],
  [79, 27, 6, true],
  [89, 47, 6, false],
  [92, 9, 3, true],
  [17, 80, 9, false],
  [62, 11, 7, false],
  [50, 46, 3, true],
];

export function Burbujas({ className, color = "#fff" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true" className={`pointer-events-none ${className ?? ""}`}>
      {BURBUJAS.map(([x, y, r, lleno], i) =>
        lleno ? (
          <ellipse key={i} cx={x} cy={y} rx={r * 0.6} ry={r * 0.6} fill={color} />
        ) : (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r} fill="none" stroke={color} strokeWidth={Math.max(0.8, r / 7)} />
        ),
      )}
    </svg>
  );
}

// Inicial del nombre en un círculo de color, mientras no haya foto real.
const TONOS = [
  ["var(--sol)", "var(--noche)"],
  // Letra noche sobre menta, cielo y durazno: en blanco no llegaba al contraste mínimo.
  ["var(--menta)", "var(--noche)"],
  ["var(--cielo)", "var(--noche)"],
  ["var(--durazno)", "var(--noche)"],
  ["var(--lavanda)", "#fff"],
];

export function Avatar({ nombre, foto, className }: { nombre: string; foto?: string; className?: string }) {
  const n = [...nombre].reduce((s, c, i) => s + c.charCodeAt(0) * (i + 2), 0);
  const [fondo, tinta] = TONOS[n % TONOS.length];
  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full font-extrabold ${className ?? ""}`}
      style={{ background: fondo, color: tinta }}
    >
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={foto} alt="" className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden="true">{nombre.trim().charAt(0).toUpperCase()}</span>
      )}
    </span>
  );
}
