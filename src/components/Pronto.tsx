import Link from "next/link";

export function Pronto({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <main className="grano flex flex-1 flex-col bg-rojo">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 pt-6 pb-8">
        <Link href="/" className="font-retro text-[2.5rem] leading-none text-crema -rotate-3 self-start">
          Lavander
        </Link>
        <h1 className="mt-10 font-display text-[3.5rem] uppercase leading-[0.9] text-amarillo">{titulo}</h1>
        <p className="mt-4 max-w-[34ch] text-[1.0625rem] leading-snug text-crema">{texto}</p>
        <Link
          href="/"
          className="presionable mt-8 self-start rounded-[6px] border-[3px] border-crema px-5 py-3 font-semibold text-crema"
        >
          Volver a la portada
        </Link>
      </div>
    </main>
  );
}
