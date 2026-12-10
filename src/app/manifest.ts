import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lavander",
    short_name: "Lavander",
    description: "Tu ropa lavada, seca y doblada por lavanderos verificados.",
    lang: "es-CL",
    start_url: "/",
    display: "standalone",
    background_color: "#4fb8ad",
    theme_color: "#4fb8ad",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
