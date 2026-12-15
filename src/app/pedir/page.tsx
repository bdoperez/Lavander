import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaPedir } from "./pantalla";

export const metadata: Metadata = { title: "Pedir lavado · Lavander" };

export default function Pedir() {
  return (
    <SoloNavegador>
      <PantallaPedir />
    </SoloNavegador>
  );
}
