"use client";

import { useSearchParams } from "next/navigation";
import { useDatos } from "@/lib/datos";
import { Panel } from "./panel";
import { PresentacionLavandero } from "./presentacion";
import { Registro } from "./registro";

export function PantallaLavanderoInicio() {
  const d = useDatos();
  const registrando = useSearchParams().get("registro") === "1";
  const lav = d.lavanderos.find((l) => l.id === d.sesion.lavanderoId);
  if (lav) return <Panel lavandero={lav} />;
  // Primero cuánto se gana y cómo funciona; el formulario, cuando decide registrarse.
  return registrando ? <Registro /> : <PresentacionLavandero />;
}
