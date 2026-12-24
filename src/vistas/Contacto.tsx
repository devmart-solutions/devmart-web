import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ContactForm, ContactFormWithParams } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { HoraLocal } from "@/components/HoraLocal";
import { Label } from "@/components/ui";
import { comun } from "@/i18n/comun";
import { RUTAS, type Idioma } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { redes, site, WHATSAPP_VISIBLE, whatsappHref } from "@/lib/site";

const instagram = redes.find((r) => r.red === "instagram");

/** Fila de canal de contacto: etiqueta mono, valor grande y acción a la derecha. */
function Canal({ etiqueta, valor, accion }: { etiqueta: string; valor: ReactNode; accion?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-t border-noche/15 py-[18px] sm:gap-4">
      <span className="w-[76px] shrink-0 font-mono text-[10px] tracking-[0.12em] text-pizarra uppercase sm:w-24 sm:text-[11px]">{etiqueta}</span>
      <span className="min-w-0 flex-1 truncate font-display text-base font-medium tracking-[-0.04em] sm:text-lg md:text-xl">{valor}</span>
      {accion}
    </div>
  );
}

const accionCls = "inline-flex shrink-0 items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-cielo-profundo uppercase hover:text-noche";

export function VistaContacto({ idioma }: { idioma: Idioma }) {
  const t = paginas(idioma).contacto;
  const { whatsapp } = comun(idioma);
  return (
    <>
      {/* Sube bajo la cabecera flotante para que la cápsula quede sobre el fondo de la sección. */}
      <section className="-mt-[68px] bg-cielo-tinte pt-[116px] pb-16 text-noche md:-mt-20 md:pt-[152px] md:pb-24">
        <div className="container-dm grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div className="flex min-w-0 flex-col gap-6">
            <Label>{t.titulo}</Label>
            <h1 className="h1-hero">{t.h1}</h1>
            <p className="max-w-[480px] text-lg leading-[1.55] text-pizarra text-pretty">
              {t.intro}
            </p>
            <div className="mt-4 flex flex-col border-b border-noche/15">
              <Canal
                etiqueta="WhatsApp"
                valor={
                  <a
                    href={whatsappHref(whatsapp.mensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-whatsapp="contacto-numero"
                    aria-label={`${whatsapp.aria} ${whatsapp.al} ${WHATSAPP_VISIBLE}`}
                    className="hover:text-cielo-profundo"
                  >
                    {WHATSAPP_VISIBLE}
                  </a>
                }
                accion={
                  <a
                    href={whatsappHref(whatsapp.mensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-whatsapp="contacto"
                    aria-label={whatsapp.aria}
                    className={accionCls}
                  >
                    {t.abrir} <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
                  </a>
                }
              />
              {site.email && (
                <Canal
                  etiqueta="Email"
                  valor={
                    <a href={`mailto:${site.email}`} className="hover:text-cielo-profundo">
                      {site.email}
                    </a>
                  }
                  accion={<CopyEmail email={site.email} compact tono="claro" />}
                />
              )}
              {instagram && (
                <Canal
                  etiqueta="Instagram"
                  valor={
                    <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-cielo-profundo">
                      @devmart.co
                    </a>
                  }
                  accion={
                    <a href={instagram.url} target="_blank" rel="noopener noreferrer" className={accionCls}>
                      {t.seguir} <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
                    </a>
                  }
                />
              )}
              <Canal
                etiqueta={t.estudio}
                valor="Cartagena"
                accion={
                  <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-pizarra uppercase">
                    CTG · <HoraLocal />
                  </span>
                }
              />
            </div>
          </div>

          <div className="relative min-w-0 rounded-[22px] bg-blanco p-6 shadow-elevada md:p-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold tracking-[-0.045em]">{t.tuProyecto}</h2>
              <span className="font-mono text-[11px] tracking-[0.12em] text-pizarra uppercase">{t.formulario}</span>
            </div>
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-dm flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <Label>{t.despuesLabel}</Label>
            <h2 className="h2-dm">{t.despuesTitulo}</h2>
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.pasos.map((p, i) => (
              <li key={p.titulo} className="flex flex-col gap-2.5 border-t-2 border-noche pt-5">
                <span className="font-mono text-xs text-cielo-profundo">{String(i + 1).padStart(2, "0")}</span>
                <span className="h3-dm">{p.titulo}</span>
                <span className="text-[15px] leading-[1.55] text-pizarra">{p.texto}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pendiente: revisar con asesoría legal antes de publicar. */}
      <section id="datos" className="bg-nube py-24">
        <div className="container-dm">
          <div className="flex max-w-[680px] flex-col gap-5">
            <Label>{t.datosLabel}</Label>
            <h2 className="h2-dm">{t.datosTitulo}</h2>
            <p className="text-[16px] leading-[1.6] text-texto-cuerpo">{t.datosIntro}</p>
            <ul className="list-disc space-y-2 pl-6 text-[16px] leading-[1.6] text-texto-cuerpo marker:text-cielo-profundo">
              {t.datosPuntos.map(([titulo, texto]) => (
                <li key={titulo}>
                  <strong className="font-semibold text-noche">{titulo}</strong> {texto}
                </li>
              ))}
            </ul>
            <p className="text-[16px] leading-[1.6] text-texto-cuerpo">{t.datosCierre}</p>
            <Link href={RUTAS.privacidad[idioma]} className="btn-secondary w-fit">
              {t.datosEnlace}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
