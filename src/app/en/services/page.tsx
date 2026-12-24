import type { Metadata } from "next";
import { alternativas } from "@/i18n/idioma";
import { paginas } from "@/i18n/paginas";
import { VistaServicios } from "@/vistas/Servicios";

const t = paginas("en").servicios;

export const metadata: Metadata = {
  title: t.titulo,
  description: t.descripcion,
  alternates: alternativas("servicios", "en"),
};

export default function Pagina() {
  return <VistaServicios idioma="en" />;
}
