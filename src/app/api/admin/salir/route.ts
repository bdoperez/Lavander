import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_ADMIN } from "@/lib/accesoAdmin";

export async function POST(request: NextRequest) {
  const respuesta = NextResponse.redirect(new URL("/", request.url), 303);
  respuesta.cookies.delete(COOKIE_ADMIN);
  return respuesta;
}
