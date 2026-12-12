import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Shrikhand } from "next/font/google";
import { RegistrarApp } from "@/components/RegistrarApp";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const shrikhand = Shrikhand({ weight: "400", subsets: ["latin"], variable: "--font-shrikhand" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "Lavander",
  description: "Tu ropa lavada, seca y doblada por lavanderos verificados.",
  applicationName: "Lavander",
  appleWebApp: { capable: true, title: "Lavander", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4fb8ad",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CL"
      className={`${anton.variable} ${shrikhand.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <RegistrarApp />
      </body>
    </html>
  );
}
