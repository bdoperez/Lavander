import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaPedidoLavandero } from "./pantalla";

export const metadata: Metadata = { title: "Pedido · Lavander" };

export default function PedidoLavandero() {
  return (
    <SoloNavegador>
      <PantallaPedidoLavandero />
    </SoloNavegador>
  );
}
