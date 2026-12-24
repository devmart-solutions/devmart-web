import type { Metadata } from "next";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { VistaNosotros } from "@/vistas/Nosotros";

const t = paginas("en").nosotros;

export const metadata: Metadata = {
  title: t.titulo,
  description: t.descripcion,
  alternates: alternativas("nosotros", "en"),
};

export default function Pagina() {
  return <VistaNosotros idioma="en" />;
}
