import type { Metadata } from "next";
import { SoloNavegador } from "@/components/ui";
import { PantallaCuenta } from "./pantalla";

export const metadata: Metadata = { title: "Cuenta · Lavander" };

export default function Ingresar() {
  return (
    <SoloNavegador>
      <PantallaCuenta />
    </SoloNavegador>
  );
}
