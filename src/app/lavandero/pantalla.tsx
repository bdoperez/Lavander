"use client";

import { useDatos } from "@/lib/datos";
import { Panel } from "./panel";
import { Registro } from "./registro";

export function PantallaLavanderoInicio() {
  const d = useDatos();
  const lav = d.lavanderos.find((l) => l.id === d.sesion.lavanderoId);
  return lav ? <Panel lavandero={lav} /> : <Registro />;
}
