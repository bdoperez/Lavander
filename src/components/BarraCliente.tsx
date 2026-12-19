"use client";

import Link from "next/link";
import { faltaPagarDiferencia, tieneNovedad, useDatos } from "@/lib/datos";

// Barra inferior del cliente: siempre se llega a "Pedir" y a "Mis pedidos" con un toque.
export function BarraCliente({ actual }: { actual: "pedir" | "pedidos" }) {
  const d = useDatos();
  const id = d.sesion.clienteId;
  const novedades = id ? d.pedidos.filter((p) => p.clienteId === id && (tieneNovedad(p) || faltaPagarDiferencia(p))).length : 0;

  return (
    <nav aria-label="Secciones" className="barra-accion sticky bottom-0 z-30">
      <ul className="mx-auto grid max-w-md grid-cols-2 px-3 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
        <Pestana href="/pedir" activa={actual === "pedir"} texto="Pedir">
          <path d="M12 5v14M5 12h14" />
        </Pestana>
        <Pestana href="/pedidos" activa={actual === "pedidos"} texto="Mis pedidos" aviso={novedades}>
          <rect x="5" y="3" width="14" height="18" rx="3" />
          <circle cx="12" cy="13" r="4" />
          <path d="M8 6.5h.01M11 6.5h2" />
        </Pestana>
      </ul>
    </nav>
  );
}

function Pestana({ href, activa, texto, aviso = 0, children }: { href: string; activa: boolean; texto: string; aviso?: number; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        aria-current={activa ? "page" : undefined}
        className={`presionable flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.8125rem] font-bold ${
          activa ? "text-lavanda-oscura" : "text-tinta-2"
        }`}
      >
        <span className={`relative grid h-8 w-14 place-items-center rounded-full ${activa ? "bg-lavanda-100" : ""}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.375rem] w-[1.375rem]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {children}
          </svg>
          {aviso > 0 && <span aria-hidden="true" className="absolute top-0 right-2.5 h-3 w-3 rounded-full border-2 border-white bg-durazno" />}
        </span>
        <span>
          {texto}
          {aviso > 0 && <span className="sr-only">{aviso === 1 ? ", hay una novedad" : `, hay novedades en ${aviso} pedidos`}</span>}
        </span>
      </Link>
    </li>
  );
}
