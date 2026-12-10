// Ilustración de portada: rincón de lavandería retro (pared menta, piso de damero,
// una lavadora y una secadora) con una pila de ropa doblada adelante. Recortada como
// un solo sticker: el borde crema sigue la silueta completa. Acabado de serigrafía:
// tinta plana, trama de puntos y línea de contorno desfasada. Ilustración propia.

const W = 340;
const H = 286;
const PISO = 196;

function Lavadora({ x }: { x: number }) {
  const cx = x + 66;
  const cy = 132;
  return (
    <g>
      <rect x={x} y="44" width="132" height="182" rx="10" fill="var(--naranja)" />
      <rect x={x - 4} y="40" width="140" height="12" rx="4" fill="#d95413" />
      <rect x={x + 10} y="58" width="112" height="28" rx="4" fill="#d95413" />
      <circle cx={x + 26} cy="72" r="8" fill="var(--crema)" />
      <rect x={x + 42} y="65" width="28" height="14" rx="2" fill="var(--tinta)" />
      <text x={x + 56} y="76" textAnchor="middle" fontSize="11" fontFamily="var(--font-anton)" fill="var(--amarillo)">
        19
      </text>
      <rect x={x + 86} y="64" width="26" height="16" rx="3" fill="var(--crema)" />
      <circle cx={cx} cy={cy + 12} r="48" fill="#e7dcc4" />
      <circle cx={cx} cy={cy + 12} r="37" fill="#0e2e28" />
      <clipPath id="vidrio-lavadora">
        <circle cx={cx} cy={cy + 12} r="35" />
      </clipPath>
      <g clipPath="url(#vidrio-lavadora)">
        <path d={`M${cx - 40} ${cy + 18} q 20 -24 40 -6 t 40 -4 v 50 h -80 z`} fill="var(--amarillo)" />
        <path d={`M${cx - 40} ${cy + 32} q 26 -16 48 2 t 32 0 v 40 h -80 z`} fill="var(--crema)" />
        <path d={`M${cx - 26} ${cy - 6} q 12 -10 26 0 q -10 9 -26 0 z`} fill="var(--rojo)" />
      </g>
      <rect x={x + 6} y="226" width="16" height="8" rx="2" fill="var(--tinta)" />
      <rect x={x + 110} y="226" width="16" height="8" rx="2" fill="var(--tinta)" />
    </g>
  );
}

function Secadora({ x }: { x: number }) {
  const cx = x + 64;
  const cy = 150;
  return (
    <g>
      <rect x={x} y="28" width="128" height="198" rx="12" fill="var(--amarillo)" />
      <rect x={x + 10} y="38" width="108" height="40" rx="6" fill="#efc92e" />
      <rect x={x + 20} y="48" width="40" height="20" rx="3" fill="var(--tinta)" />
      <text x={x + 40} y="63" textAnchor="middle" fontSize="12" fontFamily="var(--font-anton)" fill="var(--naranja)">
        20
      </text>
      <circle cx={x + 92} cy="58" r="10" fill="var(--naranja)" />
      <rect x={x + 18} y="92" width="92" height="96" rx="46" fill="#e7dcc4" />
      <rect x={x + 28} y="102" width="72" height="76" rx="36" fill="#0e2e28" />
      <path d={`M${cx - 22} ${cy - 6} q 22 -14 44 0 q -22 14 -44 0 z`} fill="var(--menta)" />
      <rect x={x + 8} y="226" width="16" height="8" rx="2" fill="var(--tinta)" />
      <rect x={x + 104} y="226" width="16" height="8" rx="2" fill="var(--tinta)" />
    </g>
  );
}

function Ropa() {
  // Pila de ropa doblada: el resultado que se vende, lista para guardar.
  const prendas: [number, string][] = [
    [254, "var(--menta)"],
    [238, "var(--crema)"],
    [222, "var(--rojo)"],
    [206, "var(--amarillo)"],
  ];
  return (
    <g>
      {prendas.map(([y, color]) => (
        <rect key={y} x="122" y={y} width="96" height="18" rx="6" fill={color} />
      ))}
    </g>
  );
}

function ContornoRopa() {
  return (
    <g>
      {[
        [254, 140],
        [238, 196],
        [222, 152],
        [206, 184],
      ].map(([y, pliegue]) => (
        <g key={y}>
          <rect x="122" y={y} width="96" height="18" rx="6" />
          <line x1={pliegue} y1={y + 4} x2={pliegue} y2={y + 14} strokeWidth="1.5" />
        </g>
      ))}
    </g>
  );
}

function Silueta() {
  // Todo lo que forma el recorte: el rincón y lo que sobresale de él.
  return (
    <g fill="#000">
      <rect x="14" y="36" width={W - 28} height={H - 50} rx="18" />
      <rect x="22" y="40" width="140" height="196" rx="8" />
      <rect x="186" y="28" width="128" height="206" rx="12" />
      <rect x="122" y="204" width="96" height="70" rx="6" />
    </g>
  );
}

export function Lavadoras({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Una lavadora naranja y una secadora amarilla de lavandería retro, con una pila de ropa doblada adelante">
      <defs>
        <pattern id="trama" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <circle cx="2.5" cy="2.5" r="1.25" fill="#1e1a17" />
        </pattern>
        <pattern id="damero" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="translate(0 196) scale(1 0.42) rotate(45)">
          <rect width="28" height="28" fill="var(--crema)" />
          <rect width="14" height="14" fill="var(--verde)" />
          <rect x="14" y="14" width="14" height="14" fill="var(--verde)" />
        </pattern>
        <clipPath id="rincon">
          <rect x="14" y="36" width={W - 28} height={H - 50} rx="18" />
        </clipPath>
        <filter id="borde-recorte" x="-10%" y="-10%" width="120%" height="125%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="grueso" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="ruido" />
          <feDisplacementMap in="grueso" in2="ruido" scale="5" result="borde" />
          <feFlood floodColor="#f6ebd3" />
          <feComposite in2="borde" operator="in" result="crema" />
          <feGaussianBlur in="borde" stdDeviation="5" result="difuso" />
          <feOffset in="difuso" dy="6" result="caida" />
          <feFlood floodColor="#1e1a17" floodOpacity="0.45" />
          <feComposite in2="caida" operator="in" result="sombra" />
          <feMerge>
            <feMergeNode in="sombra" />
            <feMergeNode in="crema" />
          </feMerge>
        </filter>
        <filter id="tinta" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>

      <g filter="url(#borde-recorte)">
        <Silueta />
      </g>

      <g filter="url(#tinta)">
        <g clipPath="url(#rincon)">
          <rect x="0" y="0" width={W} height={PISO} fill="var(--menta)" />
          <rect x="0" y={PISO - 14} width={W} height="14" fill="#6fb4a5" />
          <rect x="0" y={PISO} width={W} height={H - PISO} fill="url(#damero)" />
          <rect x="0" y="0" width={W} height={PISO} fill="url(#trama)" opacity="0.1" />
        </g>
        <ellipse cx="88" cy="236" rx="74" ry="7" fill="var(--tinta)" opacity="0.3" />
        <ellipse cx="250" cy="236" rx="70" ry="7" fill="var(--tinta)" opacity="0.3" />
        <Lavadora x={22} />
        <Secadora x={186} />
        <rect x="22" y="86" width="132" height="140" fill="url(#trama)" opacity="0.18" />
        <g transform="translate(1.6 1.2)" fill="none" stroke="var(--tinta)" strokeWidth="2.5">
          <rect x="22" y="44" width="132" height="182" rx="10" />
          <rect x="18" y="40" width="140" height="12" rx="4" />
          <rect x="32" y="58" width="112" height="28" rx="4" strokeWidth="2" />
          <circle cx="48" cy="72" r="8" strokeWidth="2" />
          <line x1="48" y1="72" x2="52" y2="67" strokeWidth="2" />
          <rect x="108" y="64" width="26" height="16" rx="3" strokeWidth="2" />
          <circle cx="88" cy="144" r="48" />
          <circle cx="88" cy="144" r="37" strokeWidth="2" />
          <path d="M66 124 a 30 30 0 0 1 20 -10" stroke="var(--crema)" strokeWidth="5" strokeLinecap="round" />
          <rect x="186" y="28" width="128" height="198" rx="12" />
          <rect x="196" y="38" width="108" height="40" rx="6" strokeWidth="2" />
          <circle cx="278" cy="58" r="10" strokeWidth="2" />
          <rect x="204" y="92" width="92" height="96" rx="46" />
          <rect x="214" y="102" width="72" height="76" rx="36" strokeWidth="2" />
          <path d="M226 116 a 26 26 0 0 1 18 -8" stroke="var(--crema)" strokeWidth="5" strokeLinecap="round" />
        </g>
        <ellipse cx="170" cy="274" rx="56" ry="5" fill="var(--tinta)" opacity="0.3" />
        <Ropa />
        <g transform="translate(1.6 1.2)" fill="none" stroke="var(--tinta)" strokeWidth="2.5">
          <ContornoRopa />
        </g>
      </g>
    </svg>
  );
}
