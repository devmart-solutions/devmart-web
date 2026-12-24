/**
 * Tema de temporada del sitio público. Se activa y se retira solo, por fecha de Colombia (UTC−5).
 * Para otra temporada basta con cambiar las fechas y el año.
 */
export type Temporada = "navidad" | "ano-nuevo";

export const ANIO_NUEVO = 2027;

/** Inicio incluido, fin excluido. */
export const TEMPORADAS: { temporada: Temporada; desde: string; hasta: string }[] = [
  { temporada: "navidad", desde: "2026-12-01T00:00:00-05:00", hasta: "2026-12-31T00:00:00-05:00" },
  { temporada: "ano-nuevo", desde: "2026-12-31T00:00:00-05:00", hasta: "2027-01-07T00:00:00-05:00" },
];

export function temporadaDe(ahora: number): Temporada | null {
  return TEMPORADAS.find((t) => ahora >= Date.parse(t.desde) && ahora < Date.parse(t.hasta))?.temporada ?? null;
}

/**
 * Marca <html data-temporada> antes del primer pintado: las páginas son estáticas y la fecha solo se
 * conoce en el navegador. Vista previa: ?temporada=navidad, ?temporada=ano-nuevo o ?temporada=no.
 */
export const SCRIPT_TEMPORADA = `;(function(){try{var q=new URLSearchParams(location.search).get("temporada"),n=Date.now(),t=${JSON.stringify(
  TEMPORADAS.map((t) => [t.temporada, Date.parse(t.desde), Date.parse(t.hasta)]),
)},v=null;for(var i=0;i<t.length;i++){if(q?q===t[i][0]:n>=t[i][1]&&n<t[i][2])v=t[i][0]}if(v)document.documentElement.dataset.temporada=v}catch(e){}})()`;
