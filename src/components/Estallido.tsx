// Sticker en forma de estallido, como los de los afiches de lavandería.
const PUNTAS = 18;

function puntos(radioExterior: number, radioInterior: number) {
  const pts: string[] = [];
  for (let i = 0; i < PUNTAS * 2; i++) {
    const r = i % 2 === 0 ? radioExterior : radioInterior;
    const a = (Math.PI * i) / PUNTAS - Math.PI / 2;
    pts.push(`${(60 + r * Math.cos(a)).toFixed(2)},${(60 + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

export function Estallido({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`grid place-items-center ${className ?? ""}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon points={puntos(58, 47)} fill="var(--rojo-oscuro)" transform="translate(2.5 3)" />
        <polygon points={puntos(58, 47)} fill="var(--amarillo)" stroke="var(--rojo-oscuro)" strokeWidth="2.5" />
      </svg>
      <span className="relative text-center">{children}</span>
    </div>
  );
}
