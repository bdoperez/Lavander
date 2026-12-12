import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaServicio } from "./pantalla";

export const metadata: Metadata = { title: "Mi servicio · Lavander" };

export default function Servicio() {
  return (
    <SoloNavegador>
      <PantallaServicio />
    </SoloNavegador>
  );
}
