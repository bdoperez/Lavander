import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaPedidos } from "./pantalla";

export const metadata: Metadata = { title: "Mis pedidos · Lavander" };

export default function Pagina() {
  return (
    <SoloNavegador>
      <PantallaPedidos />
    </SoloNavegador>
  );
}
