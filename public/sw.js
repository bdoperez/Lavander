// Service worker de Lavander: permite instalar la app y abrirla sin conexión.
// Páginas: primero la red y, si no hay conexión, la última copia guardada.
// Archivos estáticos con nombre único (/_next/static, íconos): primero la copia guardada.
const VERSION = "lavander-v1";
const PAGINAS = ["/", "/pedir", "/pedidos", "/lavandero", "/ingresar", "/admin"];

// Guarda cada página principal y los archivos que necesita para abrirse sin conexión.
async function guardarPaginas() {
  const cache = await caches.open(VERSION);
  const archivos = new Set(["/manifest.webmanifest", "/iconos/icono-192.png"]);
  for (const pagina of PAGINAS) {
    try {
      const respuesta = await fetch(pagina, { cache: "no-cache" });
      if (!respuesta.ok) continue;
      const html = await respuesta.clone().text();
      await cache.put(pagina, respuesta);
      for (const [, ruta] of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) archivos.add(ruta);
    } catch {
      // Sin conexión durante la instalación: se guardará en la próxima visita.
    }
  }
  await Promise.all([...archivos].map((a) => cache.add(a).catch(() => undefined)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(guardarPaginas().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((c) => c !== VERSION).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const estatico = url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/iconos/");
  if (estatico) {
    event.respondWith(
      caches.match(request).then(
        (guardada) =>
          guardada ||
          fetch(request).then((respuesta) => {
            if (respuesta.ok) {
              const copia = respuesta.clone();
              caches.open(VERSION).then((cache) => cache.put(request, copia));
            }
            return respuesta;
          }),
      ),
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((respuesta) => {
          if (respuesta.ok) {
            const copia = respuesta.clone();
            caches.open(VERSION).then((cache) => cache.put(url.pathname, copia));
          }
          return respuesta;
        })
        .catch(() => caches.match(url.pathname).then((guardada) => guardada || caches.match("/"))),
    );
  }
});
