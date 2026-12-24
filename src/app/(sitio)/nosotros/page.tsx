import type { Metadata } from "next";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { VistaNosotros } from "@/vistas/Nosotros";

const t = paginas("es").nosotros;

export const metadata: Metadata = {
  title: t.titulo,
  description: t.descripcion,
  alternates: alternativas("nosotros", "es"),
};

export default function Pagina() {
  return <VistaNosotros idioma="es" />;
}
