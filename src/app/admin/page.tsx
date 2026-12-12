import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaAdmin } from "./pantalla";

export const metadata: Metadata = { title: "Administración · Lavander" };

export default function Admin() {
  return (
    <SoloNavegador>
      <PantallaAdmin />
    </SoloNavegador>
  );
}
