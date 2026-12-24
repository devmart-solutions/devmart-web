import type { Metadata } from "next";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { VistaProyectos } from "@/vistas/Proyectos";

const t = paginas("es").proyectos;

export const metadata: Metadata = {
  title: t.titulo,
  description: t.descripcion,
  alternates: alternativas("proyectos", "es"),
};

export default function Pagina() {
  return <VistaProyectos idioma="es" />;
}
