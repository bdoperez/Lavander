import { Avatar } from "./Marca";
import { Estrellas } from "./ui";
import { SelloVerificado } from "./Verificado";
import { cuando, detalleEstado, listaEstimada, nombreEstado, plazoAceptar } from "@/lib/estados";
import type { Lavandero, Pedido } from "@/lib/tipos";

/** Celular chileno en formato internacional, solo dígitos (para llamar y para WhatsApp). */
function soloDigitos(telefono: string) {
  const d = telefono.replace(/\D/g, "");
  return d.length === 9 ? `56${d}` : d;
}

/**
 * Lo primero que ve el cliente en su pedido, como en una app de viajes: quién tiene su ropa, en qué va,
 * cuándo estaría lista y cómo hablarle.
 */
export function SeguimientoPedido({ pedido: p, lavandero: l, nota }: { pedido: Pedido; lavandero: Lavandero; nota: number | null }) {
  if (["rechazado", "cancelado"].includes(p.estado)) return null;
  const nombre = l.nombre.split(" ")[0];
  const enCasa = p.entrega === "en_casa_del_lavandero";
  const cuandoTexto =
    p.estado === "solicitado"
      ? `Responde antes de ${cuando(plazoAceptar(p))}`
      : ["aceptado", "retirado", "lavando"].includes(p.estado)
        ? `Lista aprox. ${cuando(listaEstimada(p, l), false)} en la tarde`
        : p.estado === "listo"
          ? enCasa
            ? "Lista para que la retires"
            : "Va camino a tu casa"
          : null;
  const puedeHablar = ["aceptado", "retirado", "lavando", "listo"].includes(p.estado) && Boolean(l.telefono);
  const numero = l.telefono ? soloDigitos(l.telefono) : "";

  return (
    <section aria-labelledby="seguimiento" className="relative -mt-1 mb-4 overflow-hidden rounded-[24px] bg-noche px-4 pt-4 pb-4 text-white">
      <div className="flex items-center gap-3.5">
        <Avatar nombre={l.nombre} foto={l.fotoPerfil} className="h-16 w-16 text-[1.5rem] ring-4 ring-white/15" />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[1.25rem] leading-tight">{l.nombre}</span>
            <SelloVerificado lavandero={l} claro />
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[0.875rem] text-white/75">
            {nota ? (
              <>
                <Estrellas valor={nota} tamano="h-3.5 w-3.5" />
                <span className="font-bold text-white">{nota.toLocaleString("es-CL", { maximumFractionDigits: 1 })}</span>
              </>
            ) : (
              "Nuevo en Lavander"
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-white/10 px-4 py-3">
        <h2 id="seguimiento" className="font-display text-[1.5rem] leading-tight">
          {nombreEstado(p.estado, p.entrega)}
        </h2>
        <p className="mt-0.5 leading-snug text-white/80">{detalleEstado(p.estado, p.entrega)}</p>
        {cuandoTexto && <p className="mt-2 font-bold text-sol">{cuandoTexto}</p>}
      </div>

      {puedeHablar && (
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <a href={`tel:+${numero}`} className="presionable flex min-h-12 items-center justify-center rounded-2xl bg-white font-bold text-noche">
            Llamar a {nombre}
          </a>
          <a
            href={`https://wa.me/${numero}`}
            target="_blank"
            rel="noopener noreferrer"
            className="presionable flex min-h-12 items-center justify-center rounded-2xl bg-white/15 font-bold text-white"
          >
            WhatsApp
          </a>
        </div>
      )}
    </section>
  );
}
