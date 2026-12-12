"use client";

import { useEffect } from "react";

// Registra el service worker para que Lavander se pueda instalar en el teléfono.
export function RegistrarApp() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => undefined);
  }, []);
  return null;
}
