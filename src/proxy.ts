import { NextResponse, type NextRequest } from "next/server";
import { adminAbiertoSinClave, claveAdmin, COOKIE_ADMIN, firmaAdmin, iguales } from "@/lib/accesoAdmin";

// Administración pide inicio de sesión antes de mostrarse.
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/admin/ingresar") return NextResponse.next();

  const clave = claveAdmin();
  if (!clave) {
    if (adminAbiertoSinClave()) return NextResponse.next();
  } else {
    const cookie = request.cookies.get(COOKIE_ADMIN)?.value ?? "";
    if (cookie && iguales(cookie, await firmaAdmin(clave))) return NextResponse.next();
  }

  const destino = new URL("/admin/ingresar", request.url);
  destino.searchParams.set("siguiente", pathname + search);
  return NextResponse.redirect(destino);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
