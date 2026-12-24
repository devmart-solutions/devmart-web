import Link from "next/link";
import { Check } from "lucide-react";
import { CtaFinal, Label, Num, PageHero } from "@/components/ui";
import { contenido } from "@/i18n/contenido";
import type { Idioma } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";

export function VistaServicios({ idioma }: { idioma: Idioma }) {
  const t = paginas(idioma).servicios;
  const { servicios } = contenido(idioma);
  return (
    <>
      <PageHero
        label={t.titulo}
        title={t.h1}
        intro={t.intro}
      >
        <nav aria-label={t.titulo} className="flex flex-wrap gap-2">
          {servicios.map((s) => (
            <Link
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-borde px-4 py-2 text-[15px] text-texto-cuerpo transition-colors hover:border-noche hover:text-noche"
            >
              {s.titulo}
            </Link>
          ))}
        </nav>
      </PageHero>

      <section className="bg-nube py-24">
        <div className="container-dm flex flex-col gap-6">
          {servicios.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid gap-10 rounded-card bg-blanco p-7 md:p-12 lg:grid-cols-[1.1fr_1fr]"
            >
              <div className="flex flex-col gap-4">
                <Num n={i + 1} />
                <h2 className="h2-dm">{s.titulo}</h2>
                <p className="text-lg leading-[1.55] font-medium text-noche text-pretty">{s.resumen}</p>
                <p className="text-[17px] leading-[1.55] text-texto-cuerpo text-pretty">{s.descripcion}</p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex flex-col gap-4">
                  <Label className="text-pizarra">{t.entregables}</Label>
                  <ul className="flex flex-col gap-3">
                    {s.entregables.map((e) => (
                      <li key={e} className="flex gap-3 text-[16px] leading-[1.45] text-texto-cuerpo">
                        <Check size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-cielo-profundo" aria-hidden />
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-4">
                  <Label className="text-pizarra">{t.tecnologias}</Label>
                  <ul className="flex flex-wrap gap-2">
                    {s.tecnologias.map((tec) => (
                      <li key={tec} className="rounded-full bg-cielo-tinte px-3.5 py-1.5 font-mono text-xs text-noche">
                        {tec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaFinal {...t.cta} idioma={idioma} />
    </>
  );
}
