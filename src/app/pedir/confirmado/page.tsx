import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaConfirmado } from "./pantalla";

export const metadata: Metadata = { title: "Pedido confirmado · Lavander" };

export default function Pagina() {
  return (
    <SoloNavegador>
      <PantallaConfirmado />
    </SoloNavegador>
  );
}
