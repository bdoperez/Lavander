import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaLavandero } from "./pantalla";

export const metadata: Metadata = { title: "Tu pedido · Lavander" };

export default function Pagina() {
  return (
    <SoloNavegador>
      <PantallaLavandero />
    </SoloNavegador>
  );
}
