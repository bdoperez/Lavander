import { NextResponse, type NextRequest } from "next/server";
import { claveAdmin, COOKIE_ADMIN, DURACION_SESION_ADMIN, firmaAdmin, iguales } from "@/lib/accesoAdmin";

// Solo se aceptan destinos dentro de administración.
function destinoSeguro(valor: FormDataEntryValue | null): string {
  const texto = typeof valor === "string" ? valor : "";
  return /^\/admin(\/|\?|$)/.test(texto) && !texto.startsWith("/admin/ingresar") ? texto : "/admin";
}

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const siguiente = destinoSeguro(form.get("siguiente"));
  const clave = claveAdmin();
  const escrita = String(form.get("clave") ?? "");

  if (!clave || !escrita || !iguales(await firmaAdmin(escrita), await firmaAdmin(clave))) {
    const vuelta = new URL("/admin/ingresar", request.url);
    vuelta.searchParams.set("siguiente", siguiente);
    vuelta.searchParams.set("error", clave ? "clave" : "sin-clave");
    return NextResponse.redirect(vuelta, 303);
  }

  const respuesta = NextResponse.redirect(new URL(siguiente, request.url), 303);
  respuesta.cookies.set(COOKIE_ADMIN, await firmaAdmin(clave), {
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge: DURACION_SESION_ADMIN,
  });
  return respuesta;
}
