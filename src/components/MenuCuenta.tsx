import Link from "next/link";

// Acceso a la cuenta y a los otros roles desde cualquier página interior.
export function MenuCuenta({ texto = "Cuenta" }: { texto?: string }) {
  return (
    <Link href="/ingresar" className="presionable rounded-[6px] border-[3px] border-negro bg-blanco px-2.5 py-1 text-[0.9375rem] font-semibold">
      {texto}
    </Link>
  );
}
