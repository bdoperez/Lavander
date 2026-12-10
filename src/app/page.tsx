// Pantalla provisoria. El diseño real se define con /impeccable una vez que
// PRODUCT.md esté aprobado (ver CLAUDE.md).
export default function Home() {
  return (
    <main className="flex flex-1 flex-col justify-center gap-3 px-6 py-16">
      <h1 className="text-3xl font-semibold">Lavander</h1>
      <p className="max-w-prose text-base">
        Tu ropa lavada, seca y doblada por lavanderos de tu barrio. Muy pronto en Vitacura.
      </p>
    </main>
  );
}
