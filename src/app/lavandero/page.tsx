import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaLavanderoInicio } from "./pantalla";

export const metadata: Metadata = { title: "Ganar lavando · Lavander" };

export default function Lavandero() {
  return (
    <SoloNavegador>
      <PantallaLavanderoInicio />
    </SoloNavegador>
  );
}
