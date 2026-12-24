import Image from "next/image";
import { ArrowUpRight, Code2, Layers, MousePointerClick } from "lucide-react";
import { Cube } from "@/components/Cube";
import { Identidad } from "@/components/Identidad";
import { Revelar } from "@/components/Revelar";
import { TarjetaViva } from "@/components/TarjetaViva";
import { CtaFinal, Label, Num, SectionHead } from "@/components/ui";
import { contenido } from "@/i18n/contenido";
import type { Idioma } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { getFotoEquipo } from "@/lib/data";

const iconos = [MousePointerClick, Layers, Code2];

export function VistaNosotros({ idioma }: { idioma: Idioma }) {
  const t = paginas(idioma).nosotros;
  const { proceso } = contenido(idioma);
  return (
    <>
      <section className="container-dm grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-center gap-12 pt-12 pb-16 md:pt-[72px] md:pb-24">
        <div className="flex flex-col gap-7">
          <Label>{t.titulo}</Label>
          <h1 className="h1-hero">{t.h1}</h1>
          <p className="max-w-[520px] text-lg leading-[1.55] text-pizarra text-pretty">
            {t.intro}
          </p>
        </div>
        <div className="cube-hover relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-panel bg-cielo-tinte">
          <div aria-hidden className="aurora pointer-events-none absolute inset-0" />
          <Cube size={160} className="cube-float relative h-auto w-[130px] md:w-[160px]" />
        </div>
      </section>

      <Identidad idioma={idioma} />

      {/* Fundador */}
      <section className="bg-nube py-24">
        <div className="container-dm grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <FotoFundador idioma={idioma} />
          <div className="flex flex-col justify-center gap-5">
            <Label>{t.fundador}</Label>
            <h2 className="h2-dm">Martín Elías García Zurique</h2>
            <p className="font-mono text-sm text-pizarra">{t.cargo}</p>
            {t.bio.map((parrafo) => (
              <p key={parrafo} className="max-w-[600px] text-[17px] leading-[1.6] text-texto-cuerpo text-pretty">
                {parrafo}
              </p>
            ))}
          </div>
        </div>

        {/* Experiencia como empleado: aparte de los proyectos de DevMart. */}
        <div className="container-dm mt-16">
          <div className="flex flex-col gap-8 rounded-card border border-borde bg-blanco p-7 md:p-10">
            <div className="flex flex-col gap-3">
              <Label>{t.experiencia.label}</Label>
              <h3 className="font-display text-2xl font-bold tracking-[-0.045em] md:text-[28px]">{t.experiencia.empresa}</h3>
              <p className="font-mono text-sm text-pizarra">
                {t.experiencia.cargo} · {t.experiencia.periodo}
              </p>
              <p className="max-w-[640px] text-[17px] leading-[1.6] text-texto-cuerpo text-pretty">{t.experiencia.intro}</p>
            </div>
            <dl className="grid gap-6 md:grid-cols-3">
              {t.experiencia.puntos.map(([titulo, texto]) => (
                <div key={titulo} className="flex flex-col gap-2 border-t border-borde pt-5">
                  <dt className="h3-dm">{titulo}</dt>
                  <dd className="text-base leading-[1.55] text-texto-cuerpo text-pretty">{texto}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
              <p className="text-[15px] leading-[1.5] text-pizarra">{t.experiencia.nota}</p>
              <a href="https://facturacion.ingenio-ti.com/" target="_blank" rel="noopener noreferrer" className="btn-secondary shrink-0">
                {t.experiencia.enlace} <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Forma de trabajo */}
      <section className="py-24">
        <div className="container-dm flex flex-col gap-12">
          <Revelar>
            <SectionHead label={t.trabajoLabel} title={t.trabajoTitulo} />
          </Revelar>
          <div className="grid gap-6 md:grid-cols-3" style={{ perspective: "1000px" }}>
            {t.principios.map(({ titulo, texto }, i) => {
              const Icon = iconos[i]!;
              return (
              <Revelar key={titulo} retraso={i * 120} className="h-full">
              <TarjetaViva className="flex h-full flex-col gap-4 rounded-card border border-borde bg-blanco p-7">
                <Icon size={28} strokeWidth={1.5} className="text-cielo-profundo" aria-hidden />
                <h3 className="h3-dm">{titulo}</h3>
                <p className="text-base leading-[1.55] text-texto-cuerpo text-pretty">{texto}</p>
              </TarjetaViva>
              </Revelar>
              );
            })}
          </div>

          <ol className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-8 border-t border-borde pt-7">
            {proceso.map((p, i) => (
              <li key={p.titulo} className="flex flex-col gap-2">
                <Num n={i + 1} />
                <span className="h3-dm">{p.titulo}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaFinal idioma={idioma} />
    </>
  );
}

async function FotoFundador({ idioma }: { idioma: Idioma }) {
  const t = paginas(idioma).nosotros;
  const foto = await getFotoEquipo();
  if (!foto) {
    return (
      <div
        className="placeholder-rayado flex aspect-[4/5] max-w-[420px] items-center justify-center rounded-panel font-mono text-xs text-pizarra"
        role="img"
        aria-label={t.fotoPendiente}
      >
        {t.foto}
      </div>
    );
  }
  return (
    <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-panel bg-cielo-tinte">
      <Image src={foto.url} alt={idioma === "es" ? foto.alt : "Martín Elías García Zurique"} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
    </div>
  );
}
