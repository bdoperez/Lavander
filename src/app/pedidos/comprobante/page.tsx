import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaComprobante } from "./pantalla";

export const metadata: Metadata = { title: "Comprobante · Lavander" };

export default function Pagina() {
  return (
    <SoloNavegador>
      <PantallaComprobante />
    </SoloNavegador>
  );
}
