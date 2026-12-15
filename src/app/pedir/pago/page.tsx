import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaPago } from "./pantalla";

export const metadata: Metadata = { title: "Confirmar y pagar · Lavander" };

export default function Pagina() {
  return (
    <SoloNavegador>
      <PantallaPago />
    </SoloNavegador>
  );
}
