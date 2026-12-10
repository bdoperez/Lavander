// Silueta para el espacio de la foto de carnet, hasta tener fotos reales.
export function Retrato({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="30" r="15" fill="currentColor" />
      <path d="M10 80 C12 58 26 50 40 50 C54 50 68 58 70 80 Z" fill="currentColor" />
    </svg>
  );
}
