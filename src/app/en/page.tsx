import type { Metadata } from "next";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { site } from "@/lib/site";
import { VistaInicio } from "@/vistas/Inicio";

const t = paginas("en").inicio;

export const metadata: Metadata = {
  title: { absolute: `${site.name} · ${t.titulo}` },
  description: t.descripcion,
  alternates: alternativas("inicio", "en"),
};

export default function Pagina() {
  return <VistaInicio idioma="en" />;
}
