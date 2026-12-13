// Dibujos propios de Lavander (marca Burbuja): ropa, canasto, lavadora y balanza.
// Se dibujan en código para no depender de fotos inventadas.

export function Toallas({ className }: { className?: string }) {
  return (
<svg viewBox="0 0 120 120" aria-hidden="true" className={className}><ellipse cx="60" cy="104" rx="44" ry="6" fill="#22104F" opacity=".10"/>
<g><rect x="21" y="80" width="78" height="20" rx="7" fill="#FFC83D"/>
<path d="M77 80h15a7 7 0 0 1 7 7v6a7 7 0 0 1-7 7h-15z" fill="#F0A91A"/>
<rect x="27" y="83" width="44" height="3.2" rx="1.6" fill="#fff" opacity=".7"/>
<path d="M29 95h42" stroke="#F0A91A" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 4"/></g><g><rect x="23" y="58" width="76" height="20" rx="7" fill="#FFFFFF"/>
<path d="M77 58h15a7 7 0 0 1 7 7v6a7 7 0 0 1-7 7h-15z" fill="#E5E0F0"/>
<rect x="29" y="61" width="42" height="3.2" rx="1.6" fill="#fff" opacity=".7"/>
<path d="M31 73h40" stroke="#E5E0F0" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 4"/></g><g><rect x="25" y="36" width="72" height="20" rx="7" fill="#8E6BFF"/>
<path d="M75 36h15a7 7 0 0 1 7 7v6a7 7 0 0 1-7 7h-15z" fill="#6A3FF0"/>
<rect x="31" y="39" width="38" height="3.2" rx="1.6" fill="#fff" opacity=".7"/>
<path d="M33 51h36" stroke="#6A3FF0" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 4"/></g>
<circle cx="88" cy="24" r="7" fill="none" stroke="#C9B8FF" strokeWidth="2.4"/><circle cx="99" cy="34" r="3.6" fill="#C9B8FF"/></svg>
  );
}

export function Polera({ className }: { className?: string }) {
  return (
<svg viewBox="0 0 120 120" aria-hidden="true" className={className}><ellipse cx="60" cy="104" rx="40" ry="6" fill="#22104F" opacity=".10"/>
<path d="M22 44 40 26c4 7 12 10 20 10s16-3 20-10l18 18-12 12-6-5v47H40V51l-6 5z" fill="#3D9BE9"/>
<path d="M40 26c4 7 12 10 20 10s16-3 20-10l-6-3c-3 5-8 7-14 7s-11-2-14-7z" fill="#2A7FCC"/>
<path d="M40 51v47h40V51" fill="none"/><rect x="46" y="62" width="28" height="4" rx="2" fill="#fff" opacity=".35"/>
<path d="M80 51v47h-8V58z" fill="#2A7FCC" opacity=".55"/>
<circle cx="96" cy="26" r="6" fill="none" stroke="#9FD0F7" strokeWidth="2.4"/></svg>
  );
}

export function Abrigo({ className }: { className?: string }) {
  return (
<svg viewBox="0 0 120 120" aria-hidden="true" className={className}><ellipse cx="60" cy="106" rx="38" ry="5.5" fill="#22104F" opacity=".10"/>
<path d="M60 14a6 6 0 1 1 6 6c-3 0-6 2-6 5" stroke="#5E596A" strokeWidth="3" fill="none" strokeLinecap="round"/>
<path d="M60 25 26 42h68z" fill="none" stroke="#5E596A" strokeWidth="3" strokeLinejoin="round"/>
<path d="M36 40h48l8 10-4 50H32l-4-50z" fill="#F2774B"/>
<path d="M50 40 60 62 70 40" fill="#D85A2E"/><path d="M60 62v38" stroke="#D85A2E" strokeWidth="2.4"/>
<circle cx="64" cy="72" r="2.4" fill="#FFE9DF"/><circle cx="64" cy="84" r="2.4" fill="#FFE9DF"/>
<path d="M38 70h10" stroke="#D85A2E" strokeWidth="2.4" strokeLinecap="round"/><path d="M72 70h10" stroke="#D85A2E" strokeWidth="2.4" strokeLinecap="round"/>
<path d="M84 40l8 10-4 50h-6z" fill="#D85A2E" opacity=".5"/></svg>
  );
}

export function Canasto({ className }: { className?: string }) {
  return (
<svg viewBox="0 0 120 120" aria-hidden="true" className={className}><ellipse cx="60" cy="108" rx="44" ry="6" fill="#22104F" opacity=".14"/>
<path d="M30 46c4-10 14-16 24-14 6-8 20-8 26 2 10 0 16 6 16 14z" fill="#FFC83D"/>
<path d="M44 40c6-6 16-6 20 0" stroke="#F0A91A" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
<path d="M52 34c10-10 30-6 36 10" fill="#3D9BE9"/><path d="M26 44c2-8 10-12 18-10l6 12z" fill="#F2774B"/>
<path d="M20 46h80l-8 56a6 6 0 0 1-6 5H34a6 6 0 0 1-6-5z" fill="#fff"/>
<path d="M20 46h80l-1.2 8H21.2z" fill="#E4DBFF"/>
<rect x="36" y="62" width="8" height="12" rx="4" fill="#C9B8FF"/><rect x="50" y="62" width="8" height="12" rx="4" fill="#C9B8FF"/><rect x="64" y="62" width="8" height="12" rx="4" fill="#C9B8FF"/><rect x="78" y="62" width="8" height="12" rx="4" fill="#C9B8FF"/><rect x="36" y="82" width="8" height="12" rx="4" fill="#C9B8FF"/><rect x="50" y="82" width="8" height="12" rx="4" fill="#C9B8FF"/><rect x="64" y="82" width="8" height="12" rx="4" fill="#C9B8FF"/><rect x="78" y="82" width="8" height="12" rx="4" fill="#C9B8FF"/>
<path d="M92 54 86 102a6 6 0 0 1-6 5h6a6 6 0 0 0 6-5l8-56z" fill="#E4DBFF"/>
<circle cx="98" cy="22" r="7" fill="none" stroke="#fff" strokeWidth="2.6" opacity=".9"/><circle cx="108" cy="34" r="3.4" fill="#fff" opacity=".9"/><circle cx="16" cy="28" r="4" fill="none" stroke="#fff" strokeWidth="2" opacity=".7"/></svg>
  );
}

export function Lavadora({ className }: { className?: string }) {
  return (
<svg viewBox="0 0 160 160" aria-hidden="true" className={className}><ellipse cx="80" cy="148" rx="52" ry="7" fill="#12082E" opacity=".25"/>
<rect x="30" y="20" width="100" height="124" rx="16" fill="#fff"/>
<rect x="30" y="20" width="100" height="28" rx="16" fill="#F3EFFF"/><rect x="30" y="34" width="100" height="14" fill="#F3EFFF"/>
<circle cx="46" cy="34" r="5" fill="#C9B8FF"/><rect x="58" y="30" width="26" height="8" rx="4" fill="#E4DBFF"/>
<circle cx="112" cy="34" r="6.5" fill="#6A3FF0"/><circle cx="112" cy="34" r="2" fill="#fff"/>
<circle cx="80" cy="94" r="36" fill="#E4DBFF"/><circle cx="80" cy="94" r="29" fill="#22104F"/>
<clipPath id="lavadora-tambor"><circle cx="80" cy="94" r="29"/></clipPath>
<g clipPath="url(#lavadora-tambor)"><path d="M48 98c10-6 20 6 32 0s22-6 32 0v30H48z" fill="#8E6BFF"/>
<path d="M60 92c6-10 18-12 26-4-6 2-10 8-10 14-6-6-12-8-16-10z" fill="#FFC83D"/><path d="M84 100c8-6 16-2 18 6-6-2-12 0-18-6z" fill="#3D9BE9"/>
<circle cx="70" cy="84" r="4" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".8"/><circle cx="92" cy="80" r="2.4" fill="#fff" opacity=".7"/></g>
<path d="M62 76a26 26 0 0 1 14-7" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".5" fill="none"/>
<circle cx="80" cy="94" r="36" fill="none" stroke="#C9B8FF" strokeWidth="3"/>
<rect x="30" y="136" width="100" height="8" rx="4" fill="#E4DBFF" opacity=".6"/>
<circle cx="140" cy="30" r="9" fill="none" stroke="#fff" strokeWidth="3" opacity=".85"/><circle cx="148" cy="50" r="4.5" fill="#fff" opacity=".85"/>
<circle cx="18" cy="60" r="6" fill="none" stroke="#fff" strokeWidth="2.6" opacity=".6"/><circle cx="12" cy="44" r="3" fill="#fff" opacity=".6"/></svg>
  );
}

export function Bolsa({ className }: { className?: string }) {
  return (
<svg viewBox="0 0 120 120" aria-hidden="true" className={className}><ellipse cx="60" cy="106" rx="40" ry="6" fill="#22104F" opacity=".12"/>
<path d="M44 34a16 16 0 0 1 32 0" stroke="#22104F" strokeWidth="5" fill="none" strokeLinecap="round"/>
<rect x="24" y="32" width="72" height="72" rx="12" fill="#6A3FF0"/><path d="M80 32h4a12 12 0 0 1 12 12v48a12 12 0 0 1-12 12h-4z" fill="#5328E0"/>
<g transform="translate(40 50) scale(.78)">
<path d="M24 46V20" stroke="#fff" strokeWidth="3.4" strokeLinecap="round"/>
<path d="M24 40c-3.6 0-7.4-2-8.8-5.4 4-.6 7.4 1.4 8.8 3.8" fill="#fff"/>
<circle cx="18.6" cy="29" r="5.2" fill="#fff"/>
<circle cx="29.4" cy="25.6" r="4.8" fill="#fff"/>
<circle cx="19.8" cy="18.2" r="4.2" fill="#fff"/>
<circle cx="28.2" cy="14.4" r="3.4" fill="#fff"/>
<circle cx="22.6" cy="6.8" r="3.4" fill="none" stroke="#FFC83D" strokeWidth="2.3"/>
<circle cx="30.4" cy="4.4" r="1.8" fill="#FFC83D"/>
</g></svg>
  );
}

export function Balanza({ className }: { className?: string }) {
  return (
<svg viewBox="0 0 120 120" aria-hidden="true" className={className}><ellipse cx="60" cy="104" rx="40" ry="6" fill="#22104F" opacity=".10"/>
<rect x="18" y="38" width="84" height="62" rx="14" fill="#fff"/><path d="M18 52a14 14 0 0 1 14-14h56a14 14 0 0 1 14 14v4H18z" fill="#E4DBFF"/>
<rect x="34" y="60" width="52" height="24" rx="7" fill="#22104F"/>
<text x="60" y="77.5" textAnchor="middle" style={{ fontFamily: "var(--font-sans)" }} fontWeight="800" fontSize="14" fill="#8EF0C4">kg</text>
<rect x="30" y="20" width="60" height="14" rx="7" fill="#FFC83D"/><rect x="34" y="23" width="26" height="3" rx="1.5" fill="#fff" opacity=".7"/></svg>
  );
}
