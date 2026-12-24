import type { MetadataRoute } from "next";
import { alternativas, IDIOMAS, RUTAS, type Ruta } from "@/i18n/idioma";
import { getPosts, getProyectos } from "@/lib/data";
import { siteUrl } from "@/lib/site";

/** Una entrada por idioma, cada una con sus equivalentes (hreflang). */
function traducida(ruta: Ruta, slug?: string): MetadataRoute.Sitemap {
  const { languages } = alternativas(ruta, "es", slug);
  const absolutas = Object.fromEntries(Object.entries(languages).map(([i, u]) => [i, siteUrl + u]));
  return IDIOMAS.map((i) => ({ url: absolutas[i]!, alternates: { languages: absolutas } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, proyectos] = await Promise.all([getPosts(), getProyectos()]);
  return [
    ...(Object.keys(RUTAS) as Ruta[]).flatMap((r) => traducida(r)),
    ...["/blog", "/comunidad"].map((p) => ({ url: `${siteUrl}${p}` })),
    ...proyectos.flatMap((p) => traducida("proyectos", p.slug)),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.fecha })),
  ];
}
