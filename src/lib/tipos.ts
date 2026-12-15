// Modelo de datos de Lavander. Refleja las tablas de supabase/migrations.

export type EstadoPedido =
  | "solicitado"
  | "aceptado"
  | "retirado"
  | "lavando"
  | "listo"
  | "entregado"
  | "calificado"
  | "rechazado"
  | "cancelado";

export type EstadoRegistro = "en_revision" | "aprobado" | "rechazado";

export type Entrega = "domicilio" | "en_casa_del_lavandero";

export type Prenda = "diaria" | "sabanas_toallas" | "abrigos_delicadas";

export type Documento = "fotoCedula" | "selfie" | "antecedentes" | "fotoPerfil";

/** Ropa que un lavandero puede decidir no recibir. */
export type NoAcepta = "cuero" | "seda_lana" | "lavado_en_seco" | "plumon";

/** Lo que el lavandero tiene para lavar en su casa. */
export type Equipo = "lavadora" | "secadora" | "plancha" | "tendedero";

/** Cuidados que el cliente puede pedir en cada pedido. */
export type Preferencia = "sin_perfume" | "sin_suavizante" | "sin_secadora_delicadas" | "doblado_por_persona";

export type Dia = "lun" | "mar" | "mie" | "jue" | "vie" | "sab" | "dom";

export type Sector = {
  id: string;
  nombre: string;
  lat: number;
  lng: number;
};

export type Lavandero = {
  id: string;
  nombre: string;
  rut: string;
  telefono: string;
  correo: string;
  sectorId: string;
  direccion: string;
  presentacion: string;
  tarifaKg: number;
  kgPorDia: number;
  haceRetiro: boolean;
  dias: Dia[];
  horaDesde: string;
  horaHasta: string;
  fotoCedula?: string;
  selfie?: string;
  antecedentes?: string;
  /** Foto que ven los clientes. La selfie de verificación la ve solo administración. */
  fotoPerfil?: string;
  /** Ropa que no recibe. */
  noAcepta?: NoAcepta[];
  /** Lo que tiene para lavar; se muestra en su perfil. */
  equipo?: Equipo[];
  /** Meta de ganancia semanal que eligió, para ver su avance en el panel. */
  metaSemanal?: number;
  estado: EstadoRegistro;
  motivoRechazo?: string;
  /** Documentos que tiene que volver a subir tras un rechazo. */
  documentosRechazados?: Documento[];
  /** Cuándo administración aprobó sus documentos. */
  revisadoEn?: string;
  disponible: boolean;
  creadoEn: string;
  ejemplo?: boolean;
};

export type Cliente = {
  id: string;
  nombre: string;
  telefono: string;
  correo: string;
  sectorId: string;
  direccion: string;
  creadoEn: string;
};

export type Precio = {
  kg: number;
  tarifaKg: number;
  lavado: number;
  traslado: number;
  servicio: number;
  total: number;
  /** % de servicio con que se calculó. Falta en pedidos guardados antes de que existiera. */
  comisionPct?: number;
};

export type CambioEstado = { estado: EstadoPedido; en: string };

export type Pedido = {
  id: string;
  numero: number;
  clienteId: string;
  lavanderoId: string;
  prendas: Prenda[];
  kgEstimados: number;
  entrega: Entrega;
  fecha: string;
  franja: string;
  notas: string;
  /** Cuidados que pidió el cliente. */
  preferencias?: Preferencia[];
  estimado: Precio;
  final?: Precio;
  kgReales?: number;
  fotoBalanza?: string;
  /** Foto de la ropa al recibirla, para que cliente y lavandero tengan la misma prueba. */
  fotoRopa?: string;
  /** Manchas o daños que la ropa ya traía, anotados por el lavandero al recibirla. */
  danosPrevios?: string;
  pagado: boolean;
  estado: EstadoPedido;
  historial: CambioEstado[];
  calificacion?: number;
  resena?: string;
  /** Última vez que el cliente abrió el pedido: lo que cambió después es una novedad. */
  vistoCliente?: string;
  /** Cuándo el cliente pagó la diferencia por peso (solo si pesó más). */
  diferenciaPagada?: string;
  /** Cuándo el cliente confirmó que recibió su ropa y está todo bien: libera el pago al lavandero. */
  recibidoConforme?: string;
  creadoEn: string;
};

export type Reclamo = {
  id: string;
  pedidoId: string;
  motivo: string;
  detalle: string;
  resuelto: boolean;
  respuesta?: string;
  creadoEn: string;
};

export type Ajustes = {
  comisionPct: number;
  trasladoCerca: number;
  trasladoMedio: number;
  kmCerca: number;
  kmMaximo: number;
};

export type Sesion = {
  clienteId?: string;
  lavanderoId?: string;
  admin?: boolean;
};

export type Datos = {
  version: number;
  lavanderos: Lavandero[];
  clientes: Cliente[];
  pedidos: Pedido[];
  reclamos: Reclamo[];
  ajustes: Ajustes;
  sesion: Sesion;
  ultimoNumero: number;
};
