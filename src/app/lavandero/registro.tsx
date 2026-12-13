"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { Check } from "@/components/Check";
import { MenuCuenta } from "@/components/MenuCuenta";
import { SelectorDias } from "@/components/SelectorDias";
import { BotonContorno, BotonPrincipal, Campo, CampoFoto, Opciones, Pagina } from "@/components/ui";
import { registrarLavandero } from "@/lib/datos";
import { pesos } from "@/lib/precios";
import { correoValido, formatearRut, rutValido, telefonoValido } from "@/lib/rut";
import { minutosEntre } from "@/lib/estados";
import { SECTORES } from "@/lib/sectores";
import type { Dia } from "@/lib/tipos";

const PASOS = ["Tus datos", "Identidad", "Tu servicio", "Compromiso"];

export function Registro() {
  const [paso, setPaso] = useState(0);
  const [intento, setIntento] = useState(false);

  const [nombre, setNombre] = useState("");
  const [rut, setRut] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [sectorId, setSectorId] = useState("");
  const [direccion, setDireccion] = useState("");

  const [fotoCedula, setFotoCedula] = useState<string>();
  const [selfie, setSelfie] = useState<string>();
  const [antecedentes, setAntecedentes] = useState<string>();

  const [tarifa, setTarifa] = useState("1000");
  const [kgPorDia, setKgPorDia] = useState("10");
  const [haceRetiro, setHaceRetiro] = useState<"si" | "no">("si");
  const [dias, setDias] = useState<Dia[]>(["lun", "mar", "mie", "jue", "vie"]);
  const [desde, setDesde] = useState("09:00");
  const [hasta, setHasta] = useState("18:00");
  const [presentacion, setPresentacion] = useState("");

  const [compromiso, setCompromiso] = useState(false);

  const tarifaN = Number(tarifa);
  const kgN = Number(kgPorDia);
  const errores: Record<string, string | null>[] = [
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
    },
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
    });
    window.scrollTo({ top: 0 });
  }

  return (
    <Pagina tono="noche"
      titulo="Ganar lavando"
      bajada={paso === 0 ? "Lavas desde tu casa, fijas tu tarifa por kilo y eliges tus días. Te registras en 4 pasos." : undefined}
      volver={{ href: "/", texto: "Portada" }}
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

        {paso === 1 && (
          <>
            <p className="leading-snug">
              Con esto los clientes saben que dejan su ropa con alguien verificado. Revisamos cada registro antes de que recibas pedidos.
            </p>
            <CampoFoto etiqueta="Frente de tu cédula" ayuda="Que se lean tu nombre, RUT y foto." valor={fotoCedula} onChange={setFotoCedula} error={ver("fotoCedula")} />
            <CampoFoto etiqueta="Selfie" ayuda="De frente y con buena luz: la comparamos con la foto de tu cédula." camara="user" valor={selfie} onChange={setSelfie} error={ver("selfie")} />
            <CampoFoto
              etiqueta="Certificado de antecedentes"
              ayuda="Foto del certificado vigente del Registro Civil."
              valor={antecedentes}
              onChange={setAntecedentes}
              error={ver("antecedentes")}
            />
          </>
        )}

        {paso === 2 && (
          <>
            <Campo
              etiqueta="Tu tarifa por kilo"
              ayuda="Incluye lavar, secar y doblar. En la encuesta del piloto, la mayoría espera pagar $8.000 o menos por 6 a 8 kg con retiro."
              error={ver("tarifa")}
            >
              {(p) => (
                <div className="flex items-center gap-2">
                  <span className="font-display text-[1.5rem]">$</span>
                  <input {...p} type="number" inputMode="numeric" min={300} max={5000} step={50} value={tarifa} onChange={(e) => setTarifa(e.target.value)} />
                </div>
              )}
            </Campo>
            {tarifaN >= 300 && (
              <p className="-mt-2 text-[0.9375rem] text-tinta-2">
                6 kg te dan {pesos(tarifaN * 6)}, más el retiro y despacho si lo haces.
              </p>
            )}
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
            <Campo etiqueta="Preséntate (opcional)" ayuda="Qué equipo tienes y en qué eres buena o bueno.">
              {(p) => <textarea {...p} maxLength={200} value={presentacion} onChange={(e) => setPresentacion(e.target.value)} />}
            </Campo>
          </>
        )}

        {paso === 3 && (
          <>
            <ul className="tarjeta px-4 py-1">
              {[
                ["Peso la ropa al recibirla", "y subo la foto de la balanza antes de lavar."],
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
