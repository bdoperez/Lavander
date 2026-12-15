"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Check } from "@/components/Check";
import { MenuCuenta } from "@/components/MenuCuenta";
import { SelectorDias } from "@/components/SelectorDias";
import { BotonContorno, BotonPrincipal, Campo, CampoFoto, Opciones, Pagina } from "@/components/ui";
import { borrarRegistroGuardado, guardarRegistro, leerRegistroGuardado, registrarLavandero, useDatos } from "@/lib/datos";
import { calcularPrecio, gananciaLavandero, pesos, TARIFA_REFERENCIA } from "@/lib/precios";
import { correoValido, formatearRut, rutValido, telefonoValido } from "@/lib/rut";
import { EQUIPO, minutosEntre, NO_ACEPTA } from "@/lib/estados";
import { SECTORES } from "@/lib/sectores";
import type { Dia, Equipo, NoAcepta } from "@/lib/tipos";

// De menos a más esfuerzo: primero lo que gana, al final los documentos.
const PASOS = ["Tu servicio", "Tus datos", "Identidad", "Compromiso"];

type Guardado = Partial<{
  paso: number;
  nombre: string;
  rut: string;
  telefono: string;
  correo: string;
  sectorId: string;
  direccion: string;
  fotoCedula: string;
  selfie: string;
  antecedentes: string;
  fotoPerfil: string;
  tarifa: string;
  kgPorDia: string;
  haceRetiro: "si" | "no";
  dias: Dia[];
  desde: string;
  hasta: string;
  presentacion: string;
  noAcepta: NoAcepta[];
  equipo: Equipo[];
}>;

export function Registro() {
  const d = useDatos();
  // Lo que dejó a medias la vez anterior, si salió antes de enviar.
  const [g] = useState<Guardado>(() => leerRegistroGuardado<Guardado>() ?? {});
  const [paso, setPaso] = useState(() => Math.min(Math.max(g.paso ?? 0, 0), 3));
  const [intento, setIntento] = useState(false);

  const [nombre, setNombre] = useState(g.nombre ?? "");
  const [rut, setRut] = useState(g.rut ?? "");
  const [telefono, setTelefono] = useState(g.telefono ?? "");
  const [correo, setCorreo] = useState(g.correo ?? "");
  const [sectorId, setSectorId] = useState(g.sectorId ?? "");
  const [direccion, setDireccion] = useState(g.direccion ?? "");

  const [fotoCedula, setFotoCedula] = useState<string | undefined>(g.fotoCedula);
  const [selfie, setSelfie] = useState<string | undefined>(g.selfie);
  const [antecedentes, setAntecedentes] = useState<string | undefined>(g.antecedentes);
  const [fotoPerfil, setFotoPerfil] = useState<string | undefined>(g.fotoPerfil);

  const [tarifa, setTarifa] = useState(g.tarifa ?? String(TARIFA_REFERENCIA));
  const [kgPorDia, setKgPorDia] = useState(g.kgPorDia ?? "10");
  const [haceRetiro, setHaceRetiro] = useState<"si" | "no">(g.haceRetiro ?? "si");
  const [dias, setDias] = useState<Dia[]>(g.dias ?? ["lun", "mar", "mie", "jue", "vie"]);
  const [desde, setDesde] = useState(g.desde ?? "09:00");
  const [hasta, setHasta] = useState(g.hasta ?? "18:00");
  const [presentacion, setPresentacion] = useState(g.presentacion ?? "");
  const [noAcepta, setNoAcepta] = useState<NoAcepta[]>(g.noAcepta ?? []);
  const [equipo, setEquipo] = useState<Equipo[]>(g.equipo ?? ["lavadora"]);

  const [compromiso, setCompromiso] = useState(false);

  // Cada cambio queda guardado en este teléfono hasta que envíe el registro.
  useEffect(() => {
    guardarRegistro({
      paso, nombre, rut, telefono, correo, sectorId, direccion, fotoCedula, selfie, antecedentes, fotoPerfil,
      tarifa, kgPorDia, haceRetiro, dias, desde, hasta, presentacion, noAcepta, equipo,
    } satisfies Guardado);
  }, [paso, nombre, rut, telefono, correo, sectorId, direccion, fotoCedula, selfie, antecedentes, fotoPerfil, tarifa, kgPorDia, haceRetiro, dias, desde, hasta, presentacion, noAcepta, equipo]);

  const tarifaN = Number(tarifa);
  const kgN = Number(kgPorDia);
  const errores: Record<string, string | null>[] = [
    {
      tarifa: !(tarifaN >= 300 && tarifaN <= 5000) ? "Pon una tarifa entre $300 y $5.000 por kilo." : null,
      kgPorDia: !(kgN >= 2 && kgN <= 60) ? "Pon entre 2 y 60 kilos al día." : null,
      dias: dias.length === 0 ? "Elige al menos un día." : null,
      horario:
        desde >= hasta
          ? "La hora de término tiene que ser después de la de inicio."
          : minutosEntre(desde, hasta) < 60
            ? "Deja al menos una hora entre el inicio y el término, para que los clientes puedan elegir un horario."
            : null,
    },
    {
      nombre: nombre.trim().split(/\s+/).length < 2 ? "Escribe tu nombre y apellido, como en tu cédula." : null,
      rut: !rutValido(rut) ? "Ese RUT no es válido. Revisa los números y el dígito verificador." : null,
      telefono: !telefonoValido(telefono) ? "Escribe un celular chileno, por ejemplo 9 1234 5678." : null,
      correo: !correoValido(correo) ? "Revisa tu correo: falta la @ o el dominio." : null,
      sectorId: !sectorId ? "Elige tu sector." : null,
      direccion: direccion.trim().length < 5 ? "Escribe calle y número. Solo la ve quien te deje su ropa." : null,
    },
    {
      fotoCedula: !fotoCedula ? "Falta la foto del frente de tu cédula." : null,
      selfie: !selfie ? "Falta tu selfie." : null,
      antecedentes: !antecedentes ? "Falta tu certificado de antecedentes." : null,
      fotoPerfil: !fotoPerfil ? "Falta tu foto de perfil: los clientes quieren ver quién lava su ropa." : null,
    },
    { compromiso: !compromiso ? "Para recibir pedidos tienes que aceptar este compromiso." : null },
  ];
  const ver = (k: string) => (intento ? errores[paso][k] : null);
  const pasoValido = !Object.values(errores[paso]).some(Boolean);

  function avanzar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // flushSync: los errores tienen que estar en pantalla antes de mover el foco.
    flushSync(() => setIntento(true));
    if (!pasoValido) {
      e.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setIntento(false);
    if (paso < PASOS.length - 1) {
      setPaso(paso + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    registrarLavandero({
      nombre: nombre.trim(),
      rut: formatearRut(rut),
      telefono: telefono.trim(),
      correo: correo.trim(),
      sectorId,
      direccion: direccion.trim(),
      presentacion: presentacion.trim(),
      tarifaKg: Math.round(tarifaN),
      kgPorDia: Math.round(kgN),
      haceRetiro: haceRetiro === "si",
      dias,
      horaDesde: desde,
      horaHasta: hasta,
      fotoCedula,
      selfie,
      antecedentes,
      fotoPerfil,
      noAcepta,
      equipo,
    });
    borrarRegistroGuardado();
    window.scrollTo({ top: 0 });
  }

  return (
    <Pagina tono="noche"
      titulo="Ganar lavando"
      bajada={paso === 0 ? "Te registras en 4 pasos. Tu avance queda guardado en este teléfono: puedes salir y seguir después." : undefined}
      volver={{ href: "/lavandero", texto: "Cómo funciona" }}
      menu={<MenuCuenta />}
      accion={
        <div className="flex gap-3">
          {paso > 0 && (
            <BotonContorno type="button" className="shrink-0" onClick={() => { setPaso(paso - 1); setIntento(false); }}>
              Atrás
            </BotonContorno>
          )}
          <BotonPrincipal type="submit" form="form-registro">
            {paso < PASOS.length - 1 ? "Seguir" : "Enviar registro"}
          </BotonPrincipal>
        </div>
      }
    >
      <ol className="mb-6 grid grid-cols-4 gap-1.5" aria-label="Pasos del registro">
        {PASOS.map((p, i) => (
          <li key={p} aria-current={i === paso ? "step" : undefined} className="flex flex-col gap-1">
            <span className={`h-1.5 rounded-full ${i <= paso ? "bg-lavanda" : "bg-lavanda-100"}`} />
            <span className={`text-[0.8125rem] leading-tight ${i === paso ? "font-semibold" : "text-tinta-2"}`}>
              {i < paso && <Check className="mr-0.5 inline h-3 w-3" />}
              {p}
            </span>
          </li>
        ))}
      </ol>

      <form id="form-registro" noValidate onSubmit={avanzar} className="flex flex-col gap-5" key={paso}>
        <h2 className="aparece font-display text-[1.25rem] leading-tight">
          {paso + 1}. {PASOS[paso]}
        </h2>

        {paso === 0 && (
          <>
            <Campo
              etiqueta="Tu tarifa por kilo"
              ayuda="Incluye lavar, secar y doblar. La eliges tú y la puedes cambiar cuando quieras."
              error={ver("tarifa")}
            >
              {(p) => (
                <div className="flex items-center gap-2">
                  <span className="font-display text-[1.5rem]">$</span>
                  <input {...p} type="number" inputMode="numeric" min={300} max={5000} step={50} value={tarifa} onChange={(e) => setTarifa(e.target.value)} />
                </div>
              )}
            </Campo>
            {tarifaN >= 300 && tarifaN <= 5000 && <Ejemplo6kg tarifa={tarifaN} retiro={haceRetiro === "si"} ajustes={d.ajustes} />}
            <Campo etiqueta="¿Cuántos kilos puedes lavar al día?" error={ver("kgPorDia")}>
              {(p) => <input {...p} type="number" inputMode="numeric" min={2} max={60} value={kgPorDia} onChange={(e) => setKgPorDia(e.target.value)} />}
            </Campo>
            <Opciones<"si" | "no">
              leyenda="¿Retiras y devuelves la ropa?"
              valor={haceRetiro}
              onChange={setHaceRetiro}
              opciones={[
                { valor: "si", titulo: "Sí, retiro y despacho", detalle: "El retiro y despacho se cobra por distancia y es para ti." },
                { valor: "no", titulo: "No, la traen y la retiran", detalle: "El cliente va a tu casa." },
              ]}
            />
            <SelectorDias leyenda="¿Qué días lavas?" valor={dias} onChange={setDias} error={ver("dias")} />
            <div className="grid grid-cols-2 gap-3">
              <Campo etiqueta="Desde">{(p) => <input {...p} type="time" value={desde} onChange={(e) => setDesde(e.target.value)} />}</Campo>
              <Campo etiqueta="Hasta" error={ver("horario")}>
                {(p) => <input {...p} type="time" value={hasta} onChange={(e) => setHasta(e.target.value)} />}
              </Campo>
            </div>
            <Opciones<NoAcepta>
              multiple
              leyenda="¿Qué ropa no recibes? (opcional)"
              valor={noAcepta}
              onChange={(v) => setNoAcepta((n) => (n.includes(v) ? n.filter((x) => x !== v) : [...n, v]))}
              opciones={NO_ACEPTA.map((x) => ({ valor: x.valor, titulo: x.titulo }))}
            />
            <p className="-mt-3 text-[0.9375rem] leading-snug text-tinta-2">Los clientes lo ven en tu perfil antes de pedir.</p>
            <Opciones<Equipo>
              multiple
              leyenda="¿Con qué lavas?"
              valor={equipo}
              onChange={(v) => setEquipo((n) => (n.includes(v) ? n.filter((x) => x !== v) : [...n, v]))}
              opciones={EQUIPO}
            />
            <Campo etiqueta="Preséntate (opcional)" ayuda="Cómo lavas, qué cuidas y en qué eres buena o bueno.">
              {(p) => <textarea {...p} maxLength={200} value={presentacion} onChange={(e) => setPresentacion(e.target.value)} />}
            </Campo>
          </>
        )}

        {paso === 1 && (
          <>
            <Campo etiqueta="Nombre y apellido" error={ver("nombre")}>
              {(p) => <input {...p} autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)} />}
            </Campo>
            <Campo etiqueta="RUT" ayuda="Lo comparamos con tu cédula." error={ver("rut")}>
              {(p) => (
                <input {...p} inputMode="text" autoComplete="off" placeholder="12.345.678-9" value={rut} onChange={(e) => setRut(e.target.value)} onBlur={() => rutValido(rut) && setRut(formatearRut(rut))} />
              )}
            </Campo>
            <Campo etiqueta="Celular" ayuda="El cliente lo ve cuando aceptas su pedido, para coordinar. Los pedidos nuevos los ves en tu panel." error={ver("telefono")}>
              {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder="+56 9 1234 5678" value={telefono} onChange={(e) => setTelefono(e.target.value)} />}
            </Campo>
            <Campo etiqueta="Correo" error={ver("correo")}>
              {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />}
            </Campo>
            <Campo etiqueta="Sector de Vitacura" error={ver("sectorId")}>
              {(p) => (
                <select {...p} value={sectorId} onChange={(e) => setSectorId(e.target.value)}>
                  <option value="" disabled>
                    Elige tu sector
                  </option>
                  {SECTORES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nombre}
                    </option>
                  ))}
                </select>
              )}
            </Campo>
            <Campo etiqueta="Dirección" ayuda="Solo la ve el cliente cuya ropa aceptes." error={ver("direccion")}>
              {(p) => <input {...p} autoComplete="street-address" placeholder="Calle, número y depto." value={direccion} onChange={(e) => setDireccion(e.target.value)} />}
            </Campo>
          </>
        )}

        {paso === 2 && (
          <>
            <p className="leading-snug">
              Los clientes le entregan su ropa a alguien que no conocen. Con estos documentos comprobamos que eres quien dices ser. La
              cédula, la selfie y el certificado los ve solo administración. Tu foto de perfil y tu nombre los ven tus clientes.
            </p>
            <CampoFoto etiqueta="Frente de tu cédula" ayuda="Que se lean tu nombre, RUT y foto." valor={fotoCedula} onChange={setFotoCedula} error={ver("fotoCedula")} />
            <CampoFoto etiqueta="Selfie" ayuda="De frente y con buena luz: la comparamos con la foto de tu cédula." camara="user" valor={selfie} onChange={setSelfie} error={ver("selfie")} />
            <CampoFoto
              etiqueta="Certificado de antecedentes"
              ayuda="Foto del certificado vigente. Se pide en línea en el sitio del Registro Civil; si aún no lo tienes, sal y vuelve cuando lo tengas: tu avance queda guardado."
              valor={antecedentes}
              onChange={setAntecedentes}
              error={ver("antecedentes")}
            />
            <CampoFoto
              etiqueta="Foto de perfil"
              ayuda="La ven tus clientes junto a tu nombre, para saber quién lava su ropa. De frente, con buena luz y solo tú. Revisamos que seas la misma persona de tu cédula."
              camara="user"
              valor={fotoPerfil}
              onChange={setFotoPerfil}
              error={ver("fotoPerfil")}
            />
          </>
        )}

        {paso === 3 && (
          <>
            <ul className="tarjeta px-4 py-1">
              {[
                ["Peso y fotografío la ropa al recibirla,", "con la foto de la balanza, y anoto las manchas o daños que ya traía."],
                ["Lavo la ropa de cada cliente por separado,", "nunca mezclada con la de otros."],
                ["Respondo por la ropa que recibo", "si algo se daña o se pierde."],
                ["Entrego lavado, seco y doblado", "el día y la hora acordados."],
              ].map(([a, b]) => (
                <li key={a} className="flex gap-3 border-b border-tinta/6 last:border-b-0 py-3 leading-snug">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-menta" />
                  <span>
                    <strong className="font-semibold">{a}</strong> {b}
                  </span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-lavanda-50 px-4 py-3.5 leading-snug">
              <strong className="block font-bold">Cómo te proteges</strong>
              <ul className="mt-1.5 flex list-disc flex-col gap-1 pl-5 text-[0.9375rem]">
                <li>Lo que la ropa ya traía queda anotado y con foto antes de lavar, así nadie te culpa por eso.</li>
                <li>Tú eliges qué ropa no recibes, y puedes rechazar un pedido si no te acomoda.</li>
                <li>Si hay un reclamo, Lavander lo revisa con las fotos y escucha a ambas partes antes de resolver.</li>
              </ul>
            </div>
            <label className="opcion flex cursor-pointer items-start gap-3 rounded-2xl border border-tinta/10 p-3">
              <input type="checkbox" className="peer sr-only" aria-invalid={Boolean(ver("compromiso"))} checked={compromiso} onChange={(e) => setCompromiso(e.target.checked)} />
              <span aria-hidden="true" className={`marca-opcion mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[7px] border-2 ${compromiso ? "border-lavanda bg-lavanda text-white" : "border-tinta/20 bg-white"}`}>
                {compromiso && <Check className="h-4 w-4" />}
              </span>
              <span className="font-semibold leading-snug">Me comprometo a cumplir esto con cada pedido.</span>
            </label>
            {ver("compromiso") && <p className="-mt-3 font-semibold text-error">{ver("compromiso")}</p>}
          </>
        )}
      </form>
    </Pagina>
  );
}

// Lo que paga el cliente y lo que recibe el lavandero por un pedido típico, mientras elige su tarifa.
function Ejemplo6kg({ tarifa, retiro, ajustes }: { tarifa: number; retiro: boolean; ajustes: Parameters<typeof calcularPrecio>[0]["ajustes"] }) {
  const p = calcularPrecio({ kg: 6, tarifaKg: tarifa, entrega: retiro ? "domicilio" : "en_casa_del_lavandero", km: 0, ajustes });
  return (
    <div className="-mt-2 grid grid-cols-2 gap-2.5">
      <p className="rounded-2xl bg-superficie px-3.5 py-3 leading-snug">
        <span className="block text-[0.8125rem] font-semibold text-tinta-2">Por 6 kg{retiro ? " con retiro" : ""}, el cliente paga</span>
        <span className="mt-1 block font-display text-[1.25rem] tabular-nums">{pesos(p.total)}</span>
      </p>
      <p className="rounded-2xl bg-menta-50 px-3.5 py-3 leading-snug">
        <span className="block text-[0.8125rem] font-semibold text-tinta-2">Y tú recibes</span>
        <span className="mt-1 block font-display text-[1.25rem] text-menta-oscura tabular-nums">{pesos(gananciaLavandero(p))}</span>
      </p>
      <p className="col-span-2 text-[0.875rem] leading-snug text-tinta-2">
        Te quedas con todo lo que cobras por kilo{retiro ? " y por el retiro" : ""}. La parte de Lavander ({p.comisionPct}%) la paga el cliente.
      </p>
    </div>
  );
}
