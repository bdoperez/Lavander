import Link from "next/link";

// Acceso a la cuenta y a los otros roles desde cualquier página interior.
export function MenuCuenta({ texto = "Cuenta" }: { texto?: string }) {
  return (
    <Link href="/ingresar" className="presionable pildora min-h-8 bg-white px-3 text-[0.875rem] text-lavanda-oscura">
      {texto}
    </Link>
  );
}
