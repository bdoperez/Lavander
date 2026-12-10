// Pasillo retro en perspectiva de un punto: paredes de azulejo aguamarina,
// filas de lavadoras de acero a ambos lados, lámparas colgantes y piso de damero negro y blanco.
// Ilustración propia dibujada en código.

const ANCHO = 390;
const ALTO = 520;
const FX = ANCHO / 2; // punto de fuga
const FY = 236;
const ESCALA = 284; // px por unidad a profundidad 1
const OJO = 1; // altura de la cámara
const PARED = 0.72; // distancia de cada pared al centro

type P = [number, number];

function proy(x: number, y: number, z: number): P {
  return [FX + (x * ESCALA) / z, FY + ((OJO - y) * ESCALA) / z];
}

const pts = (lista: P[]) => lista.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

function Piso() {
  const casillas = [];
  const lado = 0.18;
  for (let fila = 0; fila < 60; fila++) {
    const z0 = 0.9 + fila * lado;
    const z1 = z0 + lado;
    for (let col = -4; col < 4; col++) {
      if ((fila + col) % 2 !== 0) continue;
      const x0 = col * lado;
      const x1 = x0 + lado;
      casillas.push(
        <polygon key={`${fila}:${col}`} points={pts([proy(x0, 0, z0), proy(x1, 0, z0), proy(x1, 0, z1), proy(x0, 0, z1)])} />,
      );
    }
  }
  return (
    <g>
      <polygon points={pts([proy(-PARED, 0, 0.9), proy(PARED, 0, 0.9), proy(PARED, 0, 40), proy(-PARED, 0, 40)])} fill="#f3f1ea" />
      <g fill="#141414">{casillas}</g>
    </g>
  );
}

function Fila({ lado }: { lado: -1 | 1 }) {
  const x = lado * PARED;
  const maquinas = [];
  const largo = 0.56;
  for (let i = 0; i < 14; i++) {
    const z0 = 0.8 + i * largo;
    const z1 = z0 + largo - 0.04;
    const frente = [proy(x, 0, z0), proy(x, 0.92, z0), proy(x, 0.92, z1), proy(x, 0, z1)];
    const tablero = [proy(x, 0.92, z0), proy(x, 1.02, z0), proy(x, 1.02, z1), proy(x, 0.92, z1)];
    const [cx, cy] = proy(x, 0.46, (z0 + z1) / 2);
    const ancho = Math.abs(proy(x, 0.46, z0)[0] - proy(x, 0.46, z1)[0]);
    const r = (0.3 * ESCALA) / ((z0 + z1) / 2);
    maquinas.push(
      <g key={i}>
        <polygon points={pts(frente)} fill="#cfd2ce" stroke="#6f7472" strokeWidth={Math.max(0.4, 2 / (i + 1))} />
        <polygon points={pts(tablero)} fill="#a9adaa" />
        <ellipse cx={cx} cy={cy} rx={ancho * 0.36} ry={r} fill="#eef0ee" />
        <ellipse cx={cx} cy={cy} rx={ancho * 0.27} ry={r * 0.76} fill="#2b3634" />
        <ellipse cx={cx - lado * ancho * 0.06} cy={cy - r * 0.3} rx={ancho * 0.07} ry={r * 0.22} fill="#e9f2ee" opacity="0.55" />
      </g>,
    );
  }
  // pared sobre las máquinas
  const pared = [proy(x, 1.02, 0.8), proy(x, 2.2, 0.8), proy(x, 2.2, 40), proy(x, 1.02, 40)];
  return (
    <g>
      <polygon points={pts(pared)} fill={lado < 0 ? "#55bdb2" : "#4cb2a7"} />
      <Azulejos x={x} />
      {maquinas.reverse()}
    </g>
  );
}

// Juntas de los azulejos sobre la pared, como en la foto de referencia
function Azulejos({ x }: { x: number }) {
  const lineas = [];
  for (let k = 0; k <= 10; k++) {
    const y = 1.02 + k * 0.118;
    const [x1, y1] = proy(x, y, 0.8);
    const [x2, y2] = proy(x, y, 40);
    lineas.push(<line key={`h${k}`} x1={x1} y1={y1} x2={x2} y2={y2} />);
  }
  for (let z = 0.8; z < 14; z += 0.118) {
    const [x1, y1] = proy(x, 1.02, z);
    const [x2, y2] = proy(x, 2.2, z);
    lineas.push(<line key={`v${z.toFixed(3)}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={Math.max(0.3, 1.6 / z)} />);
  }
  return (
    <g stroke="#dff2ee" strokeWidth="1" opacity="0.75">
      {lineas}
    </g>
  );
}

function Lamparas() {
  return (
    <g>
      {[1.6, 2.7, 4.2, 6.4, 9.6].map((z) => {
        const [cx, cy] = proy(0, 1.78, z);
        const [, techo] = proy(0, 2.2, z);
        const r = (0.34 * ESCALA) / z;
        return (
          <g key={z}>
            <line x1={cx} y1={techo} x2={cx} y2={cy} stroke="#2b3634" strokeWidth={Math.max(0.6, 3 / z)} />
            <ellipse cx={cx} cy={cy + r * 0.25} rx={r * 1.25} ry={r * 0.6} fill="#fff6d8" opacity="0.35" />
            <path d={`M${cx - r} ${cy} q ${r} ${-r * 0.7} ${2 * r} 0 z`} fill="#f4ead2" />
            <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.22} fill="#fffaf0" />
          </g>
        );
      })}
    </g>
  );
}

export function Pasillo({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <filter id="foto" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="grano" />
          <feColorMatrix in="grano" type="saturate" values="0" result="gris" />
          <feComponentTransfer in="gris" result="suave">
            <feFuncA type="linear" slope="0.35" />
          </feComponentTransfer>
          <feBlend in="SourceGraphic" in2="suave" mode="multiply" />
        </filter>
        <radialGradient id="vineta" cx="50%" cy="45%" r="75%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
        </radialGradient>
      </defs>
      <g filter="url(#foto)">
        {/* techo */}
        <rect width={ANCHO} height={ALTO} fill="#e6efec" />
        <polygon points={pts([proy(-PARED, 2.2, 0.8), proy(PARED, 2.2, 0.8), proy(PARED, 2.2, 40), proy(-PARED, 2.2, 40)])} fill="#eef4f1" />
        {/* fondo del pasillo */}
        <rect x={FX - 18} y={FY - 40} width="36" height="46" fill="#4fb8ad" />
        <rect x={FX - 6} y={FY - 26} width="12" height="32" fill="#1d6b63" />
        <Piso />
        <Fila lado={-1} />
        <Fila lado={1} />
        <Lamparas />
        <rect width={ANCHO} height={ALTO} fill="url(#vineta)" />
      </g>
    </svg>
  );
}
