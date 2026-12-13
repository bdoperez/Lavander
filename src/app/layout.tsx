import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { RegistrarApp } from "@/components/RegistrarApp";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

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
  themeColor: "#6a3ff0",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CL"
      className={`${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <RegistrarApp />
      </body>
    </html>
  );
}
