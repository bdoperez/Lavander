"use client";

// Capa de datos en modo prueba: todo se guarda en el navegador (localStorage).
// Las funciones de abajo son la única puerta a los datos, para poder
// reemplazarlas por Supabase sin tocar las pantallas.

import { useSyncExternalStore } from "react";
import { AJUSTES_INICIALES, calcularPrecio, distanciaKm } from "./precios";
import { sector } from "./sectores";
import type {
  Ajustes,
  Cliente,
  Datos,
  Documento,
  EstadoPedido,
  Lavandero,
  Pedido,
  Reclamo,
  Sesion,
} from "./tipos";

const CLAVE = "lavander:datos";
const VERSION = 1;

function ahora() {
  return new Date().toISOString();
}

export function nuevoId(prefijo: string) {
  return `${prefijo}_${Math.random().toString(36).slice(2, 10)}`;
}

function haceDias(n: number) {
  return new Date(Date.now() - n * 86_400_000).toISOString();
}

// Lavanderos de ejemplo para que el piloto se pueda probar sin registros reales.
// Se marcan como ejemplo en la interfaz: no son personas reales.
function lavanderosDeEjemplo(): Lavandero[] {
  const base = {
    rut: "",
    telefono: "",
    correo: "",
    direccion: "",
    estado: "aprobado" as const,
    disponible: true,
    ejemplo: true,
  };
  return [
    {
      ...base,
      id: "lav_carmen",
      equipo: ["lavadora", "secadora", "tendedero"],
      nombre: "Carmen R.",
      sectorId: "santa-maria",
      presentacion: "Lavo en casa con lavadora y secadora de carga frontal. Doblo todo por tipo de prenda.",
      tarifaKg: 1000,
      kgPorDia: 15,
      haceRetiro: true,
      dias: ["lun", "mar", "mie", "jue", "vie"],
      horaDesde: "09:00",
      horaHasta: "18:00",
      creadoEn: haceDias(40),
    },
    {
      ...base,
      id: "lav_jorge",
      equipo: ["lavadora", "tendedero", "plancha"],
      nombre: "Jorge M.",
      sectorId: "vitacura-centro",
      presentacion: "Jubilado, con tiempo y mucho cuidado. Especialista en sábanas y toallas.",
      tarifaKg: 900,
      kgPorDia: 10,
      haceRetiro: true,
      dias: ["lun", "mie", "vie", "sab"],
      horaDesde: "10:00",
      horaHasta: "17:00",
      creadoEn: haceDias(30),
    },
    {
      ...base,
      id: "lav_francisca",
      equipo: ["lavadora", "secadora"],
      nombre: "Francisca T.",
      sectorId: "lo-curro",
      presentacion: "Estoy en postnatal y lavo desde casa. Puedes dejar y retirar tu ropa aquí.",
      tarifaKg: 1100,
      kgPorDia: 8,
      haceRetiro: false,
      dias: ["mar", "jue", "sab"],
      horaDesde: "11:00",
      horaHasta: "19:00",
      creadoEn: haceDias(20),
    },
    {
      ...base,
      id: "lav_patricio",
      equipo: ["lavadora", "secadora", "plancha"],
      nombre: "Patricio A.",
      sectorId: "las-hualtatas",
      presentacion: "Abrigos y prendas delicadas con programa suave. Plancho camisas sin costo extra.",
      tarifaKg: 1200,
      kgPorDia: 12,
      haceRetiro: true,
      dias: ["lun", "mar", "mie", "jue", "vie", "sab"],
      horaDesde: "08:30",
      horaHasta: "20:00",
      creadoEn: haceDias(15),
    },
  ];
}

function pedidosDeEjemplo(lavanderos: Lavandero[]): Pedido[] {
  // Reseñas de ejemplo para que los perfiles no se vean vacíos.
  const resenas: [string, number, string][] = [
    ["lav_carmen", 5, "Todo doblado por tipo, y llegó el día que dijimos."],
    ["lav_carmen", 5, "Muy ordenada. Me avisó el peso con foto."],
    ["lav_jorge", 5, "Las sábanas quedaron impecables."],
    ["lav_jorge", 4, "Buen trabajo, se demoró un poco en responder."],
    ["lav_patricio", 5, "Cuidó mucho mi abrigo de lana."],
  ];
  return resenas.map(([lavanderoId, calificacion, resena], i) => {
    const lav = lavanderos.find((l) => l.id === lavanderoId)!;
    const precio = calcularPrecio({
      kg: 6,
      tarifaKg: lav.tarifaKg,
      entrega: "domicilio",
      km: 1,
      ajustes: AJUSTES_INICIALES,
    });
    return {
      id: `ped_ejemplo_${i}`,
      numero: i + 1,
      clienteId: "cli_ejemplo",
      lavanderoId,
      prendas: ["diaria"],
      kgEstimados: 6,
      entrega: "domicilio",
      fecha: haceDias(10 + i).slice(0, 10),
      franja: "10:00 a 13:00",
      notas: "",
      estimado: precio,
      final: precio,
      kgReales: 6,
      pagado: true,
      estado: "calificado",
      historial: [{ estado: "calificado", en: haceDias(8 + i) }],
      calificacion,
      resena,
      creadoEn: haceDias(10 + i),
    } satisfies Pedido;
  });
}

function datosIniciales(): Datos {
  const lavanderos = lavanderosDeEjemplo();
  const pedidos = pedidosDeEjemplo(lavanderos);
  return {
    version: VERSION,
    lavanderos,
    clientes: [],
    pedidos,
    reclamos: [],
    ajustes: AJUSTES_INICIALES,
    sesion: {},
    ultimoNumero: 100,
  };
}

/** Datos guardados antes de un cambio: los lavanderos de ejemplo reciben los campos nuevos (como su equipo). */
function completarEjemplos(d: Datos): Datos {
  const base = lavanderosDeEjemplo();
  return {
    ...d,
    lavanderos: d.lavanderos.map((l) => {
      const ejemplo = l.ejemplo ? base.find((b) => b.id === l.id) : undefined;
      return ejemplo && !l.equipo ? { ...l, equipo: ejemplo.equipo } : l;
    }),
  };
}

let cache: Datos | null = null;
const oyentes = new Set<() => void>();

function leer(): Datos {
  if (cache) return cache;
  try {
    const crudo = localStorage.getItem(CLAVE);
    const parsed = crudo ? (JSON.parse(crudo) as Datos) : null;
    cache = parsed && parsed.version === VERSION ? completarEjemplos(parsed) : datosIniciales();
  } catch {
    cache = datosIniciales();
  }
  return cache;
}

function escribir(siguiente: Datos) {
  cache = siguiente;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(siguiente));
  } catch {
    // Sin espacio (fotos muy grandes): los datos siguen en memoria en esta visita.
  }
  oyentes.forEach((o) => o());
}

function actualizar(fn: (d: Datos) => Datos) {
  escribir(fn(leer()));
}

function suscribir(oyente: () => void) {
  oyentes.add(oyente);
  const alCambiarOtraPestana = (e: StorageEvent) => {
    if (e.key === CLAVE) {
      cache = null;
      oyente();
    }
  };
  window.addEventListener("storage", alCambiarOtraPestana);
  return () => {
    oyentes.delete(oyente);
    window.removeEventListener("storage", alCambiarOtraPestana);
  };
}

export function useDatos(): Datos {
  return useSyncExternalStore(suscribir, leer, leer);
}

// ---------- Sesión ----------

export function cambiarSesion(sesion: Sesion) {
  actualizar((d) => ({ ...d, sesion }));
}

export function salir() {
  cambiarSesion({});
}

export function reiniciarPrueba() {
  borrarRegistroGuardado();
  escribir(datosIniciales());
}

// ---------- Clientes ----------

export function registrarCliente(datos: Omit<Cliente, "id" | "creadoEn">) {
  const existente = leer().clientes.find((c) => c.correo.toLowerCase() === datos.correo.trim().toLowerCase());
  const cliente: Cliente = existente
    ? { ...existente, ...datos }
    : { ...datos, id: nuevoId("cli"), creadoEn: ahora() };
  actualizar((d) => ({
    ...d,
    clientes: existente ? d.clientes.map((c) => (c.id === cliente.id ? cliente : c)) : [...d.clientes, cliente],
    sesion: { ...d.sesion, clienteId: cliente.id },
  }));
  return cliente;
}

// ---------- Lavanderos ----------

export function registrarLavandero(datos: Omit<Lavandero, "id" | "creadoEn" | "estado" | "disponible">) {
  const lavandero: Lavandero = {
    ...datos,
    id: nuevoId("lav"),
    estado: "en_revision",
    disponible: true,
    creadoEn: ahora(),
  };
  actualizar((d) => ({
    ...d,
    lavanderos: [...d.lavanderos, lavandero],
    sesion: { ...d.sesion, lavanderoId: lavandero.id },
  }));
  return lavandero;
}

export function editarLavandero(id: string, cambios: Partial<Lavandero>) {
  actualizar((d) => ({
    ...d,
    lavanderos: d.lavanderos.map((l) => (l.id === id ? { ...l, ...cambios } : l)),
  }));
}

export function revisarLavandero(id: string, aprobado: boolean, motivo?: string, documentos?: Documento[]) {
  editarLavandero(
    id,
    aprobado
      ? { estado: "aprobado", motivoRechazo: undefined, documentosRechazados: undefined, revisadoEn: ahora() }
      : { estado: "rechazado", motivoRechazo: motivo, documentosRechazados: documentos?.length ? documentos : undefined, revisadoEn: undefined },
  );
}

// ---------- Registro a medias ----------
// El registro del lavandero se guarda mientras avanza, para seguir después
// (conseguir el certificado de antecedentes puede tomar tiempo).

const CLAVE_REGISTRO = "lavander:registro";

export function leerRegistroGuardado<T>(): T | null {
  try {
    const crudo = localStorage.getItem(CLAVE_REGISTRO);
    return crudo ? (JSON.parse(crudo) as T) : null;
  } catch {
    return null;
  }
}

export function guardarRegistro(valor: unknown) {
  try {
    localStorage.setItem(CLAVE_REGISTRO, JSON.stringify(valor));
  } catch {
    // Sin espacio por las fotos: se intenta guardar sin ellas.
    try {
      const sinFotos = { ...(valor as Record<string, unknown>), fotoCedula: undefined, selfie: undefined, antecedentes: undefined, fotoPerfil: undefined };
      localStorage.setItem(CLAVE_REGISTRO, JSON.stringify(sinFotos));
    } catch {
      // Nada que hacer: el registro sigue en pantalla.
    }
  }
}

export function borrarRegistroGuardado() {
  try {
    localStorage.removeItem(CLAVE_REGISTRO);
  } catch {
    // Sin acceso al almacenamiento.
  }
}

/** El lavandero rechazado reemplaza solo los documentos que fallaron y vuelve a revisión. */
export function reenviarRegistro(id: string, nuevos: Partial<Pick<Lavandero, Documento>>) {
  editarLavandero(id, { ...nuevos, estado: "en_revision", motivoRechazo: undefined, documentosRechazados: undefined });
}

// ---------- Pedidos ----------

type DatosPedido = Pick<Pedido, "clienteId" | "lavanderoId" | "prendas" | "kgEstimados" | "entrega" | "fecha" | "franja" | "notas"> &
  Partial<Pick<Pedido, "preferencias">>;

function estimar(d: Datos, datos: DatosPedido) {
  const cliente = d.clientes.find((c) => c.id === datos.clienteId)!;
  const lav = d.lavanderos.find((l) => l.id === datos.lavanderoId)!;
  const km = distanciaKm(sector(cliente.sectorId), sector(lav.sectorId));
  return calcularPrecio({
    kg: datos.kgEstimados,
    tarifaKg: lav.tarifaKg,
    entrega: datos.entrega,
    km,
    ajustes: d.ajustes,
  });
}

/** Pedido que el cliente armó con este lavandero y todavía no paga (borrador). */
export function borradorDe(d: Datos, clienteId: string, lavanderoId: string) {
  return d.pedidos
    .filter((p) => p.clienteId === clienteId && p.lavanderoId === lavanderoId && !p.pagado && p.estado === "solicitado")
    .sort((a, b) => b.creadoEn.localeCompare(a.creadoEn))[0];
}

/**
 * Guarda el pedido sin pagar. Si ya hay un borrador, lo actualiza en vez de crear otro:
 * así, al volver desde el pago para cambiar algo, no quedan pedidos duplicados.
 */
export function guardarBorrador(datos: DatosPedido, borradorId?: string) {
  const d = leer();
  const estimado = estimar(d, datos);
  const existente = borradorId ? d.pedidos.find((p) => p.id === borradorId && !p.pagado && p.estado === "solicitado") : undefined;
  if (existente) {
    const pedido: Pedido = { ...existente, ...datos, estimado };
    actualizar((x) => ({ ...x, pedidos: x.pedidos.map((p) => (p.id === pedido.id ? pedido : p)) }));
    return pedido;
  }
  const numero = d.ultimoNumero + 1;
  const pedido: Pedido = {
    ...datos,
    id: nuevoId("ped"),
    numero,
    estimado,
    pagado: false,
    estado: "solicitado",
    historial: [],
    creadoEn: ahora(),
  };
  actualizar((x) => ({ ...x, pedidos: [...x.pedidos, pedido], ultimoNumero: numero }));
  return pedido;
}

function editarPedido(id: string, fn: (p: Pedido) => Pedido) {
  actualizar((d) => ({ ...d, pedidos: d.pedidos.map((p) => (p.id === id ? fn(p) : p)) }));
}

export function pagarPedido(id: string) {
  editarPedido(id, (p) => ({ ...p, pagado: true, historial: [{ estado: "solicitado", en: ahora() }] }));
}

export function cambiarEstado(id: string, estado: EstadoPedido) {
  editarPedido(id, (p) => ({ ...p, estado, historial: [...p.historial, { estado, en: ahora() }] }));
}

export function registrarPeso(id: string, kgReales: number, fotoBalanza: string, fotoRopa: string, danosPrevios: string) {
  const d = leer();
  editarPedido(id, (p) => {
    const cliente = d.clientes.find((c) => c.id === p.clienteId);
    const lav = d.lavanderos.find((l) => l.id === p.lavanderoId)!;
    const km = cliente ? distanciaKm(sector(cliente.sectorId), sector(lav.sectorId)) : 0;
    const final = calcularPrecio({
      kg: kgReales,
      tarifaKg: p.estimado.tarifaKg,
      entrega: p.entrega,
      km,
      ajustes: d.ajustes,
      // Se mantiene el % de servicio que vio el cliente al pagar.
      comisionPct: p.estimado.comisionPct,
    });
    // El traslado queda como se cobró al pedir.
    final.traslado = p.estimado.traslado;
    final.total = final.lavado + final.traslado + final.servicio;
    return {
      ...p,
      kgReales,
      fotoBalanza,
      fotoRopa,
      danosPrevios: danosPrevios || undefined,
      final,
      estado: "retirado",
      historial: [...p.historial, { estado: "retirado", en: ahora() }],
    };
  });
}

/** El cliente abrió el pedido: lo que había cambiado deja de ser novedad. */
export function marcarVisto(id: string) {
  editarPedido(id, (p) => ({ ...p, vistoCliente: ahora() }));
}

// Mercado Pago aún no está conectado: el pago de la diferencia es simulado, como el pago inicial.
export function pagarDiferencia(id: string) {
  editarPedido(id, (p) => ({ ...p, diferenciaPagada: ahora() }));
}

export function calificar(id: string, calificacion: number, resena: string) {
  editarPedido(id, (p) => ({
    ...p,
    calificacion,
    resena,
    estado: "calificado",
    // Cambiar la nota o agregar la reseña después no repite el paso en el historial.
    historial: p.estado === "calificado" ? p.historial : [...p.historial, { estado: "calificado", en: ahora() }],
  }));
}

/** Deja listo un pedido igual al anterior (mismo lavandero, kilos, ropa y entrega) para elegir el día y pagar. */
export function repetirPedido(id: string, fecha = "") {
  const p = leer().pedidos.find((x) => x.id === id);
  if (!p) return null;
  const borrador = borradorDe(leer(), p.clienteId, p.lavanderoId);
  return guardarBorrador({
    clienteId: p.clienteId,
    lavanderoId: p.lavanderoId,
    prendas: p.prendas,
    kgEstimados: p.kgReales ? Math.max(2, Math.round(p.kgReales)) : p.kgEstimados,
    entrega: p.entrega,
    fecha,
    franja: p.franja,
    notas: p.notas,
    preferencias: p.preferencias,
  }, borrador?.id);
}

// ---------- Pago al lavandero ----------

/** Horas que esperamos la confirmación del cliente antes de liberar el pago solo. */
export const HORAS_CONFIRMAR = 24;

/** El cliente confirma que recibió su ropa y está todo bien: el pago de ese lavado se libera al lavandero. */
export function confirmarRecepcion(id: string) {
  editarPedido(id, (p) => ({ ...p, recibidoConforme: p.recibidoConforme ?? ahora() }));
}

/** Cuándo se entregó la ropa (o el último cambio, en pedidos antiguos sin ese paso). */
export function entregadoEn(p: Pedido) {
  return p.historial.find((h) => h.estado === "entregado")?.en ?? p.historial[p.historial.length - 1]?.en ?? p.creadoEn;
}

export type EstadoPago = "retenido" | "en_reclamo" | "liberado";

/**
 * El pago queda retenido desde que el cliente paga. Se libera al lavandero, por cada lavado, cuando el cliente
 * confirma que recibió todo bien, o solo si pasan 24 horas desde la entrega sin confirmación ni reclamo.
 * Un reclamo abierto lo deja retenido hasta que administración lo cierra.
 */
export function estadoPago(d: Datos, p: Pedido, ahoraMs = Date.now()): EstadoPago {
  const reclamo = d.reclamos.find((r) => r.pedidoId === p.id);
  if (reclamo && !reclamo.resuelto) return "en_reclamo";
  if (!["entregado", "calificado"].includes(p.estado)) return "retenido";
  if (p.recibidoConforme || reclamo?.resuelto) return "liberado";
  return ahoraMs - new Date(entregadoEn(p)).getTime() >= HORAS_CONFIRMAR * 3_600_000 ? "liberado" : "retenido";
}

/** Hasta cuándo esperamos la confirmación del cliente antes de liberar el pago. */
export function liberacionAutomatica(p: Pedido) {
  return new Date(new Date(entregadoEn(p)).getTime() + HORAS_CONFIRMAR * 3_600_000);
}

// ---------- Reclamos ----------

export function crearReclamo(pedidoId: string, motivo: string, detalle: string) {
  const reclamo: Reclamo = { id: nuevoId("rec"), pedidoId, motivo, detalle, resuelto: false, creadoEn: ahora() };
  actualizar((d) => ({ ...d, reclamos: [...d.reclamos, reclamo] }));
}

export function resolverReclamo(id: string, respuesta: string) {
  actualizar((d) => ({
    ...d,
    reclamos: d.reclamos.map((r) => (r.id === id ? { ...r, resuelto: true, respuesta } : r)),
  }));
}

// ---------- Ajustes ----------

export function guardarAjustes(ajustes: Ajustes) {
  actualizar((d) => ({ ...d, ajustes }));
}

// ---------- Consultas ----------

/** Algo del pedido cambió desde la última vez que el cliente lo abrió. */
export function tieneNovedad(p: Pedido) {
  const ultimo = p.historial[p.historial.length - 1]?.en;
  return p.pagado && Boolean(ultimo) && (!p.vistoCliente || ultimo > p.vistoCliente);
}

/** Diferencia por peso real: positiva si el cliente paga más, negativa si se le devuelve. */
export function diferenciaDe(p: Pedido) {
  return p.final ? p.final.total - p.estimado.total : 0;
}

/** Hay una diferencia por pagar que el cliente todavía no paga. */
export function faltaPagarDiferencia(p: Pedido) {
  return diferenciaDe(p) > 0 && !p.diferenciaPagada && !["rechazado", "cancelado"].includes(p.estado);
}

/** Pedidos que el lavandero ya entregó. */
export function entregadosDe(d: Datos, lavanderoId: string) {
  return d.pedidos.filter((p) => p.lavanderoId === lavanderoId && ["entregado", "calificado"].includes(p.estado)).length;
}

export function resenasDe(d: Datos, lavanderoId: string) {
  return d.pedidos.filter((p) => p.lavanderoId === lavanderoId && p.calificacion);
}

export function promedio(d: Datos, lavanderoId: string) {
  const r = resenasDe(d, lavanderoId);
  if (!r.length) return null;
  return r.reduce((s, p) => s + (p.calificacion ?? 0), 0) / r.length;
}
