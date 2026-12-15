import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { claveAdmin } from "@/lib/accesoAdmin";
import { PantallaIngresoAdmin } from "./pantalla";

export const metadata: Metadata = { title: "Administración · Lavander" };

export default function IngresoAdmin() {
  return (
    <SoloNavegador>
      <PantallaIngresoAdmin configurada={Boolean(claveAdmin())} />
    </SoloNavegador>
  );
}
