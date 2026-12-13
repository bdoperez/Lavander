import type { Dia, Entrega, EstadoPedido, Lavandero, Pedido, Prenda } from "./tipos";

export const PASOS: EstadoPedido[] = ["solicitado", "aceptado", "retirado", "lavando", "listo", "entregado"];

export function nombreEstado(e: EstadoPedido, entrega: Entrega) {
  const enCasa = entrega === "en_casa_del_lavandero";
  return {
    solicitado: "Pedido enviado",
    aceptado: "Aceptado",
    retirado: enCasa ? "Ropa recibida y pesada" : "Retirada y pesada",
    lavando: "Lavando",
    listo: enCasa ? "Lista para retirar" : "Lista para despacho",
    entregado: "Entregada",
    calificado: "Calificada",
    rechazado: "Rechazado por el lavandero",
    cancelado: "Cancelado",
  }[e];
}

export function detalleEstado(e: EstadoPedido, entrega: Entrega) {
  const enCasa = entrega === "en_casa_del_lavandero";
  return {
    solicitado: "Esperando que el lavandero lo acepte.",
    aceptado: enCasa ? "Lleva tu ropa el día y la hora acordados." : "El lavandero pasará a buscar tu ropa en la franja elegida.",
    retirado: "Pesó tu ropa y te dejó la foto de la balanza.",
    lavando: "Tu ropa se está lavando, secando y doblando.",
    listo: enCasa ? "Puedes pasar a buscarla." : "Va camino a tu casa.",
    entregado: "Cuéntanos cómo te fue.",
    calificado: "Gracias por calificar.",
    rechazado: "No pudo tomarlo. No se te cobró nada.",
    cancelado: "No se te cobró nada.",
  }[e];
}

// Lo que el lavandero hace a continuación.
export function siguientePaso(p: Pedido): { estado: EstadoPedido; accion: string } | null {
  const enCasa = p.entrega === "en_casa_del_lavandero";
  switch (p.estado) {
    case "aceptado":
      return { estado: "retirado", accion: enCasa ? "Recibí la ropa: pesarla" : "Retiré la ropa: pesarla" };
    case "retirado":
      return { estado: "lavando", accion: "Empecé a lavar" };
    case "lavando":
      return { estado: "listo", accion: enCasa ? "Está lista para retirar" : "Está lista para despacho" };
    case "listo":
      return { estado: "entregado", accion: "La entregué" };
    default:
      return null;
  }
}

export const PRENDAS: { valor: Prenda; titulo: string; detalle: string }[] = [
  { valor: "diaria", titulo: "Ropa de uso diario", detalle: "Poleras, pantalones, ropa interior, calcetines." },
  { valor: "sabanas_toallas", titulo: "Sábanas y toallas", detalle: "Ropa de cama, toallas y manteles." },
  { valor: "abrigos_delicadas", titulo: "Abrigos y prendas delicadas", detalle: "Lana, chalecos y lo que pide programa suave." },
];

export function nombrePrenda(p: Prenda) {
  return PRENDAS.find((x) => x.valor === p)?.titulo ?? p;
}

export const DIAS: { valor: Dia; corto: string; largo: string }[] = [
  { valor: "lun", corto: "Lun", largo: "lunes" },
  { valor: "mar", corto: "Mar", largo: "martes" },
  { valor: "mie", corto: "Mié", largo: "miércoles" },
  { valor: "jue", corto: "Jue", largo: "jueves" },
  { valor: "vie", corto: "Vie", largo: "viernes" },
  { valor: "sab", corto: "Sáb", largo: "sábado" },
  { valor: "dom", corto: "Dom", largo: "domingo" },
];

const DIA_JS: Dia[] = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];

function fechaLocal(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

// Próximos días en que el lavandero trabaja (desde mañana, hasta 10 días).
export function proximosDias(l: Lavandero, cantidad = 5) {
  const dias: { valor: string; titulo: string }[] = [];
  const hoy = new Date();
  for (let i = 1; i <= 10 && dias.length < cantidad; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i);
    if (!l.dias.includes(DIA_JS[d.getDay()])) continue;
    const titulo = d.toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
    dias.push({ valor: fechaLocal(d), titulo: titulo.charAt(0).toUpperCase() + titulo.slice(1) });
  }
  return dias;
}

// Franjas de 3 horas dentro del horario del lavandero.
/** Minutos entre dos horas "HH:MM" del mismo día. */
export function minutosEntre(desde: string, hasta: string) {
  const aMin = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5));
  return aMin(hasta) - aMin(desde);
}

export function franjas(l: Lavandero) {
  const aMin = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5));
  const aHora = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const resultado: string[] = [];
  const fin = aMin(l.horaHasta);
  for (let m = aMin(l.horaDesde); m + 60 <= fin; m += 180) {
    resultado.push(`${aHora(m)} a ${aHora(Math.min(m + 180, fin))}`);
  }
  return resultado;
}

export function fechaLarga(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  const t = new Date(y, m - 1, d).toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export function horaCorta(iso: string) {
  return new Date(iso).toLocaleString("es-CL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
