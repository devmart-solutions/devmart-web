import type { Metadata } from "next";
import { Suspense } from "react";
import { traducirProyecto } from "@/i18n/contenido";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { getProyecto, getProyectos } from "@/lib/data";
import { VistaCaso } from "@/vistas/Caso";

export async function generateStaticParams() {
  return (await getProyectos()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const original = await getProyecto(slug);
  if (!original) return {};
  const p = traducirProyecto(original, "en");
  return {
    title: `${p.cliente} · ${paginas("en").caso.caso}`,
    description: p.resumen,
    alternates: alternativas("proyectos", "en", slug),
  };
}

// Los params se leen dentro de <Suspense> para que la navegación muestre la cabecera al instante.
export default function CasoPage({ params }: PageProps<"/en/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <VistaCaso params={params} idioma="en" />
    </Suspense>
  );
}
