// Idiomas del sitio público. El español vive en la raíz y los demás bajo su prefijo (/en).
// Para sumar otro idioma: añadirlo a IDIOMAS y a RUTAS, y crear sus textos junto a los de inglés.

export const IDIOMAS = ["es", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const LOCALE: Record<Idioma, string> = { es: "es-CO", en: "en-US" };

export type Ruta = "inicio" | "servicios" | "proyectos" | "nosotros" | "precios" | "contacto" | "privacidad";

export const RUTAS: Record<Ruta, Record<Idioma, string>> = {
  inicio: { es: "/", en: "/en" },
  servicios: { es: "/servicios", en: "/en/services" },
  proyectos: { es: "/proyectos", en: "/en/projects" },
  nosotros: { es: "/nosotros", en: "/en/about" },
  precios: { es: "/precios", en: "/en/pricing" },
  contacto: { es: "/contacto", en: "/en/contact" },
  privacidad: { es: "/privacidad", en: "/en/privacy" },
};

export function esIdioma(v: unknown): v is Idioma {
  return (IDIOMAS as readonly unknown[]).includes(v);
}

/** La misma página en otro idioma. Lo que no está traducido (blog, comunidad) lleva a la portada. */
export function cambiarIdioma(pathname: string, destino: Idioma): string {
  const limpia = pathname.replace(/\/+$/, "") || "/";
  for (const ruta of Object.values(RUTAS)) {
    for (const origen of IDIOMAS) {
      if (limpia === ruta[origen]) return ruta[destino];
    }
  }
  // Casos de proyecto: /proyectos/<slug> y /en/projects/<slug> comparten slug.
  for (const origen of IDIOMAS) {
    const base = `${RUTAS.proyectos[origen]}/`;
    if (limpia.startsWith(base)) return `${RUTAS.proyectos[destino]}/${limpia.slice(base.length)}`;
  }
  return RUTAS.inicio[destino];
}

/** Canónica y equivalentes (hreflang) para los metadatos de una página traducida. */
export function alternativas(ruta: Ruta, idioma: Idioma, slug?: string) {
  const url = (i: Idioma) => RUTAS[ruta][i] + (slug ? `/${slug}` : "");
  return {
    canonical: url(idioma),
    languages: { ...Object.fromEntries(IDIOMAS.map((i) => [i, url(i)])), "x-default": url("es") },
  };
}

/** Ajusta <html lang> antes del primer pintado: las páginas comparten el layout raíz, que es estático. */
export const SCRIPT_IDIOMA = `(function(){var p=location.pathname;if(p==="/en"||p.indexOf("/en/")===0)document.documentElement.lang="en"})()`;
