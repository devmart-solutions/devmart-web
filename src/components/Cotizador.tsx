"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { useIdioma } from "@/i18n/IdiomaProvider";
import { comun } from "@/i18n/comun";
import { RUTAS } from "@/i18n/idioma";
import { track } from "@/lib/analytics";
import { complejidad, funcionalidades, plazos, tamanos, tiposCotizador } from "@/lib/cotizador";
import { whatsappHref } from "@/lib/site";
import { Label } from "./ui";

const optionCls =
  "flex cursor-pointer items-start gap-3 rounded-xl border border-borde bg-blanco px-4 py-3.5 text-[15px] leading-[1.4] text-texto-cuerpo transition-colors hover:border-niebla has-checked:border-cielo-profundo has-checked:bg-cielo-tinte has-checked:text-noche has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cielo-profundo";
const inputCls = "mt-0.5 h-[18px] w-[18px] shrink-0 accent-cielo-profundo";

function Paso({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4">
      <legend className="mb-4 flex items-baseline gap-3">
        <span className="font-mono text-xs text-cielo-profundo">{String(n).padStart(2, "0")}</span>
        <span className="h3-dm">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

export function Cotizador() {
  const idioma = useIdioma();
  const t = comun(idioma).cotizador;
  const nombre = (o: { id: string; label: string }) => t.opciones[o.id] ?? o.label;
  const detalle = (o: { id: string; detalle: string }) => t.detalles[o.id] ?? o.detalle;
  const [tipoId, setTipoId] = useState("");
  const [extras, setExtras] = useState<string[]>([]);
  const [tamanoId, setTamanoId] = useState<string>("mediano");
  const [plazoId, setPlazoId] = useState<string>("normal");

  const tipo = tiposCotizador.find((o) => o.id === tipoId);
  const tamano = tamanos.find((o) => o.id === tamanoId)!;
  const plazo = plazos.find((p) => p.id === plazoId)!;
  const elegidas = funcionalidades.filter((f) => extras.includes(f.id));
  const puntos = (tipo?.puntos ?? 0) + tamano.puntos + elegidas.reduce((s, f) => s + f.puntos, 0);
  const nivel = complejidad(puntos);
  const nivelVisible = t.niveles[nivel.nivel] ?? nivel;

  const resumen = tipo
    ? [
        `${t.tipoProyecto}: ${nombre(tipo)}`,
        `${t.tamano}: ${nombre(tamano)} (${detalle(tamano).toLowerCase()})`,
        `${t.funcionalidades}: ${elegidas.length ? elegidas.map(nombre).join(", ") : t.ninguna}`,
        `${t.plazo}: ${nombre(plazo)}`,
        `${t.complejidad}: ${nivelVisible.nivel}`,
      ].join("\n")
    : "";

  function toggle(id: string) {
    setExtras((xs) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]));
  }

  const formHref = tipo
    ? `${RUTAS.contacto[idioma]}?tipo=${encodeURIComponent(tipo.tipoFormulario)}&idea=${encodeURIComponent(`${resumen}\n\n${t.miIdea} `)}`
    : RUTAS.contacto[idioma];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
      <div className="flex flex-col gap-12">
        <Paso n={1} title={t.pasos[0]}>
          <div className="grid gap-3 sm:grid-cols-2">
            {tiposCotizador.map((o) => (
              <label key={o.id} className={optionCls}>
                <input
                  type="radio"
                  name="cotizador-tipo"
                  value={o.id}
                  checked={tipoId === o.id}
                  onChange={() => setTipoId(o.id)}
                  className={inputCls}
                />
                {nombre(o)}
              </label>
            ))}
          </div>
        </Paso>

        <Paso n={2} title={t.pasos[1]}>
          <div className="grid gap-3 sm:grid-cols-3">
            {tamanos.map((o) => (
              <label key={o.id} className={optionCls}>
                <input
                  type="radio"
                  name="cotizador-tamano"
                  value={o.id}
                  checked={tamanoId === o.id}
                  onChange={() => setTamanoId(o.id)}
                  className={inputCls}
                />
                <span className="flex flex-col gap-0.5">
                  <span className="font-medium text-noche">{nombre(o)}</span>
                  <span className="text-[14px] text-pizarra">{detalle(o)}</span>
                </span>
              </label>
            ))}
          </div>
        </Paso>

        <Paso n={3} title={t.pasos[2]}>
          <div className="grid gap-3 sm:grid-cols-2">
            {funcionalidades.map((f) => (
              <label key={f.id} className={optionCls}>
                <input
                  type="checkbox"
                  value={f.id}
                  checked={extras.includes(f.id)}
                  onChange={() => toggle(f.id)}
                  className={inputCls}
                />
                {nombre(f)}
              </label>
            ))}
          </div>
        </Paso>

        <Paso n={4} title={t.pasos[3]}>
          <div className="grid gap-3 sm:grid-cols-3">
            {plazos.map((p) => (
              <label key={p.id} className={optionCls}>
                <input
                  type="radio"
                  name="cotizador-plazo"
                  value={p.id}
                  checked={plazoId === p.id}
                  onChange={() => setPlazoId(p.id)}
                  className={inputCls}
                />
                {nombre(p)}
              </label>
            ))}
          </div>
        </Paso>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div aria-live="polite" className="flex flex-col gap-6 rounded-card bg-noche p-7 text-nube md:p-9">
          <Label className="text-cielo">{t.tuProyecto}</Label>
          {tipo ? (
            <>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs text-niebla">{t.complejidad}</span>
                <span className="font-display text-[32px] leading-none font-bold tracking-[-0.045em]">
                  {nivelVisible.nivel}
                </span>
                <p className="text-[15px] leading-[1.55] text-niebla">{nivelVisible.texto}</p>
              </div>
              <dl className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[15px] leading-[1.45]">
                <div className="flex justify-between gap-4">
                  <dt className="text-niebla">{t.tipo}</dt>
                  <dd className="text-right">{nombre(tipo)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-niebla">{t.tamano}</dt>
                  <dd className="text-right">{nombre(tamano)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-niebla">{t.funcionalidades}</dt>
                  <dd className="text-right">{elegidas.length || "—"}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-niebla">{t.plazo}</dt>
                  <dd className="text-right">{nombre(plazo)}</dd>
                </div>
              </dl>
              <p className="text-[14px] leading-[1.5] text-niebla">
                {t.nota}
              </p>
              <div className="flex flex-col gap-3">
                <a
                    href={whatsappHref(`${t.mensaje}\n\n${resumen}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("cotizador_enviado", { canal: "whatsapp", tipo: tipo.label, nivel: nivel.nivel })}
                    className="btn-primary w-full"
                  >
                    <MessageCircle size={18} strokeWidth={1.5} aria-hidden /> {t.whatsapp}
                  </a>
                <Link
                  href={formHref}
                  onClick={() => track("cotizador_enviado", { canal: "formulario", tipo: tipo.label, nivel: nivel.nivel })}
                  className="btn-secondary-dark w-full"
                >
                  {t.formulario}
                </Link>
              </div>
            </>
          ) : (
            <p className="text-[16px] leading-[1.55] text-niebla">
              {t.vacio}
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
