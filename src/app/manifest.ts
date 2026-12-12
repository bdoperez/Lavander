import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Lavander",
    short_name: "Lavander",
    description: "Tu ropa lavada, seca y doblada por lavanderos verificados de Vitacura.",
    lang: "es-CL",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#4fb8ad",
    theme_color: "#4fb8ad",
    categories: ["lifestyle", "shopping"],
    icons: [
      { src: "/iconos/icono-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/iconos/icono-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/iconos/icono-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Pedir lavado", url: "/pedir", icons: [{ src: "/iconos/icono-192.png", sizes: "192x192" }] },
      { name: "Mis pedidos", url: "/pedidos", icons: [{ src: "/iconos/icono-192.png", sizes: "192x192" }] },
    ],
  };
}
