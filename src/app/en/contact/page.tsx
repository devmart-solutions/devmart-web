import type { Metadata } from "next";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { VistaContacto } from "@/vistas/Contacto";

const t = paginas("en").contacto;

export const metadata: Metadata = {
  title: t.titulo,
  description: t.descripcion,
  alternates: alternativas("contacto", "en"),
};

export default function Pagina() {
  return <VistaContacto idioma="en" />;
}
