"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MenuCuenta } from "@/components/MenuCuenta";
import { SelectorDias } from "@/components/SelectorDias";
import { BotonPrincipal, Campo, CampoFoto, EnlaceContorno, Opciones, Pagina } from "@/components/ui";
import { editarLavandero, useDatos } from "@/lib/datos";
import { EQUIPO, minutosEntre, NO_ACEPTA } from "@/lib/estados";
import type { Dia, Equipo, Lavandero, NoAcepta } from "@/lib/tipos";

export function PantallaServicio() {
  const d = useDatos();
  const l = d.lavanderos.find((x) => x.id === d.sesion.lavanderoId);
  if (!l) {
    return (
      <Pagina tono="noche" titulo="Mi servicio" bajada="Ingresa como lavandero para cambiar tu servicio.">
        <EnlaceContorno href="/ingresar">Ir a Cuenta</EnlaceContorno>
      </Pagina>
    );
  }
  return <Formulario l={l} />;
}

function Formulario({ l }: { l: Lavandero }) {
  const router = useRouter();
  const [tarifa, setTarifa] = useState(String(l.tarifaKg));
  const [kgPorDia, setKgPorDia] = useState(String(l.kgPorDia));
  const [haceRetiro, setHaceRetiro] = useState<"si" | "no">(l.haceRetiro ? "si" : "no");
  const [dias, setDias] = useState<Dia[]>(l.dias);
  const [desde, setDesde] = useState(l.horaDesde);
  const [hasta, setHasta] = useState(l.horaHasta);
  const [presentacion, setPresentacion] = useState(l.presentacion);
  const [noAcepta, setNoAcepta] = useState<NoAcepta[]>(l.noAcepta ?? []);
  const [fotoPerfil, setFotoPerfil] = useState(l.fotoPerfil);
  const [equipo, setEquipo] = useState<Equipo[]>(l.equipo ?? []);
  const [intento, setIntento] = useState(false);

  const t = Number(tarifa);
  const k = Number(kgPorDia);
  const errores = {
    tarifa: !(t >= 300 && t <= 5000) ? "Pon una tarifa entre $300 y $5.000 por kilo." : null,
    kg: !(k >= 2 && k <= 60) ? "Pon entre 2 y 60 kilos al día." : null,
    dias: dias.length === 0 ? "Elige al menos un día." : null,
    horario:
        desde >= hasta
          ? "La hora de término tiene que ser después de la de inicio."
          : minutosEntre(desde, hasta) < 60
            ? "Deja al menos una hora entre el inicio y el término, para que los clientes puedan elegir un horario."
            : null,
  };
  const ver = (x: keyof typeof errores) => (intento ? errores[x] : null);

  return (
    <Pagina tono="noche"
      titulo="Mi servicio"
      bajada="Los cambios valen para los pedidos nuevos. Los que ya aceptaste mantienen su precio."
      volver={{ href: "/lavandero", texto: "Mi panel" }}
      menu={<MenuCuenta />}
      accion={
        <BotonPrincipal type="submit" form="form-servicio">
          Guardar cambios
        </BotonPrincipal>
      }
    >
      <form
        id="form-servicio"
        noValidate
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          setIntento(true);
          if (Object.values(errores).some(Boolean)) return;
          editarLavandero(l.id, {
            tarifaKg: Math.round(t),
            kgPorDia: Math.round(k),
            haceRetiro: haceRetiro === "si",
            dias,
            horaDesde: desde,
            horaHasta: hasta,
            presentacion: presentacion.trim(),
            noAcepta,
            fotoPerfil,
            equipo,
          });
          router.push("/lavandero");
        }}
      >
        <Campo etiqueta="Tarifa por kilo" error={ver("tarifa")}>
          {(p) => (
            <div className="flex items-center gap-2">
              <span className="font-display text-[1.5rem]">$</span>
              <input {...p} type="number" inputMode="numeric" min={300} max={5000} step={50} value={tarifa} onChange={(e) => setTarifa(e.target.value)} />
            </div>
          )}
        </Campo>
        <Campo etiqueta="Kilos al día" error={ver("kg")}>
          {(p) => <input {...p} type="number" inputMode="numeric" min={2} max={60} value={kgPorDia} onChange={(e) => setKgPorDia(e.target.value)} />}
        </Campo>
        <Opciones<"si" | "no">
          leyenda="¿Retiras y devuelves la ropa?"
          valor={haceRetiro}
          onChange={setHaceRetiro}
          opciones={[
            { valor: "si", titulo: "Sí, retiro y despacho" },
            { valor: "no", titulo: "No, la traen y la retiran" },
          ]}
        />
        <SelectorDias leyenda="Días" valor={dias} onChange={setDias} error={ver("dias")} />
        <div className="grid grid-cols-2 gap-3">
          <Campo etiqueta="Desde">{(p) => <input {...p} type="time" value={desde} onChange={(e) => setDesde(e.target.value)} />}</Campo>
          <Campo etiqueta="Hasta" error={ver("horario")}>
            {(p) => <input {...p} type="time" value={hasta} onChange={(e) => setHasta(e.target.value)} />}
          </Campo>
        </div>
        <Opciones<NoAcepta>
          multiple
          leyenda="Ropa que no recibes"
          valor={noAcepta}
          onChange={(v) => setNoAcepta((n) => (n.includes(v) ? n.filter((x) => x !== v) : [...n, v]))}
          opciones={NO_ACEPTA.map((x) => ({ valor: x.valor, titulo: x.titulo }))}
        />
        <Opciones<Equipo>
          multiple
          leyenda="¿Con qué lavas?"
          valor={equipo}
          onChange={(v) => setEquipo((n) => (n.includes(v) ? n.filter((x) => x !== v) : [...n, v]))}
          opciones={EQUIPO}
        />
        <CampoFoto
          etiqueta="Foto de perfil"
          ayuda="La ven tus clientes junto a tu nombre, para saber quién lava su ropa. De frente y con buena luz."
          camara="user"
          valor={fotoPerfil}
          onChange={setFotoPerfil}
        />
        <Campo etiqueta="Presentación">
          {(p) => <textarea {...p} maxLength={200} value={presentacion} onChange={(e) => setPresentacion(e.target.value)} />}
        </Campo>
      </form>
    </Pagina>
  );
}
