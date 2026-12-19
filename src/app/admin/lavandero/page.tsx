import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaRevision } from "./pantalla";

export const metadata: Metadata = { title: "Revisar lavandero · Lavander" };

export default function Revision() {
  return (
    <SoloNavegador>
      <PantallaRevision />
    </SoloNavegador>
  );
}
