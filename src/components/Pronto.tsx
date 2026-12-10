import Link from "next/link";

export function Pronto({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <main className="grano flex flex-1 flex-col bg-aguamarina text-negro">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-6 pb-8">
        <Link href="/" className="logo-letrero font-retro text-[2.5rem] leading-none text-rojo -rotate-3 self-start">
          Lavander
        </Link>
        <h1 className="mt-10 font-display text-[3.5rem] uppercase leading-[0.9]">{titulo}</h1>
        <p className="mt-4 max-w-[34ch] text-[1.0625rem] leading-snug">{texto}</p>
        <Link
          href="/"
          className="presionable mt-8 self-start rounded-[6px] border-[3px] border-negro px-5 py-3 font-semibold"
        >
          Volver a la portada
        </Link>
      </div>
    </main>
  );
}
