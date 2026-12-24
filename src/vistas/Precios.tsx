import Link from "next/link";
import { Check } from "lucide-react";
import { Cotizador } from "@/components/Cotizador";
import { Label, PageHero, SectionHead, WhatsAppLink } from "@/components/ui";
import { traducirPrecio } from "@/i18n/contenido";
import { RUTAS, type Idioma } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { getPrecios } from "@/lib/data";

export async function VistaPrecios({ idioma }: { idioma: Idioma }) {
  const precios = (await getPrecios()).map((p) => traducirPrecio(p, idioma));
  const t = paginas(idioma).precios;
  return (
    <>
      <PageHero
        label={t.titulo}
        title={t.h1}
        intro={t.intro}
      />

      <section className="bg-nube py-24">
        <div className="container-dm grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {precios.map((p) => (
            <article key={p.tipo} className="flex flex-col gap-5 rounded-card bg-blanco p-7">
              <h2 className="h3-dm">{p.tipo}</h2>
              <p className="text-[15px] leading-[1.55] text-pizarra text-pretty">{p.descripcion}</p>
              <div className="flex flex-col gap-1 border-y border-borde py-5">
                <Label className="text-pizarra">{t.rango}</Label>
                <span className="font-display text-2xl font-bold tracking-[-0.04em]">
                  {p.rango ?? t.aCotizar}
                </span>
              </div>
              <ul className="flex flex-1 flex-col gap-3">
                {p.incluye.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-[1.45] text-texto-cuerpo">
                    <Check size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-cielo-profundo" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`${RUTAS.contacto[idioma]}?tipo=${encodeURIComponent(p.tipoFormulario)}`}
                className="btn-secondary mt-2 w-full"
              >
                {t.cotizar}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="cotizador" className="py-24">
        <div className="container-dm flex flex-col gap-12">
          <SectionHead {...t.cotizador} />
          <Cotizador />
        </div>
      </section>

      <section className="bg-nube py-24">
        <div className="container-dm grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead label={t.faqLabel} title={t.faqTitulo} />
          <dl className="flex flex-col">
            {t.faqs.map((f) => (
              <div key={f.q} className="flex flex-col gap-2 border-t border-borde py-6 last:border-b">
                <dt className="h3-dm">{f.q}</dt>
                <dd className="text-[17px] leading-[1.55] text-texto-cuerpo text-pretty">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-24">
        <div className="container-dm">
          <div className="flex flex-col items-start gap-6 rounded-card bg-cielo-tinte p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="flex flex-col gap-3">
              <Label>{t.finalLabel}</Label>
              <h2 className="h2-dm">{t.finalTitulo}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={RUTAS.contacto[idioma]} className="btn-primary">
                {t.finalBoton}
              </Link>
              <WhatsAppLink className="btn-secondary" track="precios" message={t.finalWa}>
                WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
