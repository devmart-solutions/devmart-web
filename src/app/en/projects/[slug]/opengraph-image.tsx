import { notFound } from "next/navigation";
import { getProyecto, getProyectos } from "@/lib/data";
import { traducirProyecto } from "@/i18n/contenido";
import { paginas } from "@/i18n/paginas";
import { ogImage } from "@/lib/og";

export const alt = paginas("en").caso.og;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getProyectos()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const original = await getProyecto(slug);
  if (!original) notFound();
  const p = traducirProyecto(original, "en");
  return ogImage({ title: p.cliente, eyebrow: `${paginas("en").caso.caso} · ${p.tipo}`, idioma: "en" });
}
