import { ogImage } from "@/lib/og";
import { paginas } from "@/i18n/paginas";
import { site } from "@/lib/site";

const t = paginas("en");

export const alt = `${site.name} · ${t.inicio.titulo}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: t.og.titulo, idioma: "en" });
}
