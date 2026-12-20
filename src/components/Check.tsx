/** `medir` normaliza el largo del trazo a 1, para poder dibujarlo con stroke-dashoffset. */
export function Check({ className, medir }: { className?: string; medir?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12.5l5 5L20 6.5" pathLength={medir ? 1 : undefined} />
    </svg>
  );
}
