// Acceso a administración (solo servidor: proxy y rutas de /api/admin).
// La clave vive en la variable de entorno ADMIN_CLAVE. La cookie guarda una firma de la clave,
// nunca la clave misma; si la clave cambia, las sesiones anteriores dejan de servir.

export const COOKIE_ADMIN = "lavander_admin";
export const DURACION_SESION_ADMIN = 60 * 60 * 12; // 12 horas, en segundos

export function claveAdmin(): string | undefined {
  const clave = process.env.ADMIN_CLAVE?.trim();
  return clave ? clave : undefined;
}

/** Sin clave configurada, administración queda abierta solo en la versión de prueba y en desarrollo; en producción, cerrada. */
export function adminAbiertoSinClave(): boolean {
  const entorno = process.env.VERCEL_ENV;
  if (entorno) return entorno !== "production";
  return process.env.NODE_ENV !== "production";
}

export async function firmaAdmin(clave: string): Promise<string> {
  const codificar = new TextEncoder();
  const llave = await crypto.subtle.importKey("raw", codificar.encode(clave), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const firma = await crypto.subtle.sign("HMAC", llave, codificar.encode("lavander-admin-v1"));
  return Array.from(new Uint8Array(firma), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Compara dos textos sin cortar en la primera diferencia. */
export function iguales(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let distinto = 0;
  for (let i = 0; i < a.length; i++) distinto |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return distinto === 0;
}
