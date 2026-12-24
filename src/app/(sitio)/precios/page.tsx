import type { Metadata } from "next";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { VistaPrecios } from "@/vistas/Precios";

const t = paginas("es").precios;

export const metadata: Metadata = {
  title: t.titulo,
  description: t.descripcion,
  alternates: alternativas("precios", "es"),
};

export default function Pagina() {
  return <VistaPrecios idioma="es" />;
}
