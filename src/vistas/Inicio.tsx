import Link from "next/link";
import { Cube } from "@/components/Cube";
import { ProjectCard, ProjectSlot, ProyectoDestacadoCard } from "@/components/ProjectCard";
import { Identidad } from "@/components/Identidad";
import { Revelar } from "@/components/Revelar";
import { CtaFinal } from "@/components/ui";
import { EscaleraAnoNuevo, Nevada, NieveCubo, Solo } from "@/components/Temporada";
import { VideosYoutube } from "@/components/VideosYoutube";
import { comun } from "@/i18n/comun";
import { contenido, traducirProyecto } from "@/i18n/contenido";
import { RUTAS, type Idioma } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { getProyectos } from "@/lib/data";
import { ANIO_NUEVO } from "@/lib/temporada";

export async function VistaInicio({ idioma }: { idioma: Idioma }) {
  const proyectos = (await getProyectos()).map((p) => traducirProyecto(p, idioma));
  const t = paginas(idioma).inicio;
  const { navidad, anoNuevo } = comun(idioma).temporada;
  const { proceso, servicios } = contenido(idioma);
  return (
    <>
      {/* Hero */}
      <section className="container-dm">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] hero-inicio items-center gap-12 pt-12 pb-12 md:pt-[72px]">
          <div className="flex flex-col gap-7">
            <span className="label-mono text-cielo-profundo">
              <Solo en="normal">{"// DevMart Solutions"}</Solo>
              <Solo en="navidad">{`// ${navidad}`}</Solo>
              <Solo en="ano-nuevo">{`// ${anoNuevo} ${ANIO_NUEVO}`}</Solo>
            </span>
            <h1 className="h1-hero">
              {t.h1[0]}
              <span className="resaltado">{t.h1[1]}</span>
            </h1>
            <p className="max-w-[460px] text-lg leading-[1.55] text-pizarra text-pretty">
              {t.intro}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={RUTAS.contacto[idioma]} className="btn-primary">
                {t.empezar}
              </Link>
              <Link href={RUTAS.proyectos[idioma]} className="btn-secondary">
                {t.verProyectos}
              </Link>
            </div>
          </div>

          <div className="cube-hover relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-panel bg-cielo-tinte">
            <div aria-hidden className="aurora pointer-events-none absolute inset-0" />
            <Nevada />
            <div className="cubo-hero cube-float relative">
              <Cube size={200} className="h-auto w-[160px] md:w-[200px]" />
              <NieveCubo className="absolute inset-0 h-full w-full" />
            </div>
            <EscaleraAnoNuevo idioma={idioma} />
          </div>
        </div>

        {/* Fila de servicios */}
        <ul className="mt-6 mb-12 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8 border-t border-borde pt-7">
          {servicios.map((s, i) => (
            <Revelar como="li" key={s.slug} retraso={i * 80} className="flex flex-col gap-2">
              <span className="font-mono text-xs text-cielo-profundo">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Link href={`${RUTAS.servicios[idioma]}#${s.slug}`} className="h3-dm transition-colors hover:text-cielo-profundo">
                {s.titulo}
              </Link>
            </Revelar>
          ))}
        </ul>
      </section>

      {/* Cinta de especialidades */}
      <div className="cinta-pausa overflow-hidden border-y border-borde bg-noche py-5 text-nube" aria-hidden>
        <div className="cinta flex w-max gap-10 whitespace-nowrap">
          {[0, 1].map((copia) => (
            <div key={copia} className="flex gap-10">
              {([["navidad", navidad], ["ano-nuevo", `${anoNuevo} ${ANIO_NUEVO}`]] as const).map(([en, texto]) => (
                <span key={en} data-solo={en} className="flex items-center gap-10 font-display text-xl font-bold tracking-[-0.04em] md:text-2xl">
                  {texto}
                  <span className="size-2.5 rotate-45 bg-cielo" />
                </span>
              ))}
              {[...servicios.map((s) => s.titulo), ...t.cinta].map((texto) => (
                <span key={texto} className="flex items-center gap-10 font-display text-xl font-bold tracking-[-0.04em] md:text-2xl">
                  {texto}
                  <span className="size-2.5 rotate-45 bg-cielo" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Identidad idioma={idioma} />

      {/* Proyectos destacados */}
      <section className="bg-nube py-24">
        <div className="container-dm flex flex-col gap-12">
          <Revelar className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-3.5">
              <span className="label-mono text-cielo-profundo">{`// ${t.proyectosLabel}`}</span>
              <h2 className="h2-dm">{t.proyectosTitulo}</h2>
            </div>
            <Link href={RUTAS.proyectos[idioma]} className="btn-secondary">
              {t.verTodos}
            </Link>
          </Revelar>

          {(() => {
            const enProduccion = proyectos.filter((p) => p.estado === "produccion");
            if (enProduccion.length === 1) {
              return <ProyectoDestacadoCard idioma={idioma} p={enProduccion[0]!} />;
            }
            if (enProduccion.length === 2) {
              return (
                <div className="grid gap-6 md:grid-cols-2">
                  {enProduccion.map((p, i) => (
                    <Revelar key={p.slug} retraso={i * 120}>
                      <ProjectCard idioma={idioma} p={p} />
                    </Revelar>
                  ))}
                </div>
              );
            }
            return (
              <div className="grid gap-6 md:grid-cols-3">
                {enProduccion.slice(0, 3).map((p, i) => (
                  <Revelar key={p.slug} retraso={i * 120}>
                    <ProjectCard idioma={idioma} p={p} />
                  </Revelar>
                ))}
                {Array.from({ length: Math.max(0, 3 - enProduccion.length) }, (_, i) => (
                  <ProjectSlot idioma={idioma} key={i} />
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Proceso */}
      <section className="py-24">
        <div className="container-dm flex flex-col gap-12">
          <Revelar className="flex max-w-[560px] flex-col gap-3.5">
            <span className="label-mono text-cielo-profundo">{`// ${t.procesoLabel}`}</span>
            <h2 className="h2-dm">{t.procesoTitulo}</h2>
          </Revelar>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-8">
            {proceso.map((paso, i) => (
              <Revelar como="li" key={paso.titulo} retraso={i * 120} className="group flex flex-col gap-3 border-t border-borde pt-7 transition-colors hover:border-cielo">
                <span className="font-display text-[40px] leading-none font-bold tracking-[-0.05em] text-cielo-profundo">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="h3-dm">{paso.titulo}</h3>
                <p className="text-base leading-[1.55] text-texto-cuerpo text-pretty">{paso.texto}</p>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      {/* Los videos del canal son en español. */}
      {idioma === "es" && <VideosYoutube />}

      <CtaFinal idioma={idioma} />
    </>
  );
}
