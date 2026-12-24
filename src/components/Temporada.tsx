import type { ReactNode } from "react";
import { comun } from "@/i18n/comun";
import type { Idioma } from "@/i18n/idioma";
import { cubeFaces } from "./Cube";
import { ANIO_NUEVO, type Temporada } from "@/lib/temporada";

/** Contenido que solo se ve en una temporada (o fuera de ellas, con «normal»). Lo decide globals.css. */
export function Solo({ en, children, className }: { en: Temporada | "normal"; children: ReactNode; className?: string }) {
  return (
    <span data-solo={en} className={className}>
      {children}
    </span>
  );
}

/** Franja superior con el saludo de la temporada. */
export function AvisoTemporada({ idioma = "es" }: { idioma?: Idioma }) {
  const t = comun(idioma).temporada;
  return (
    <>
      <p data-solo="navidad" className="bg-noche px-4 py-2 text-center text-[15px] font-medium text-nube">
        {t.navidad} {t.firma}
      </p>
      <p data-solo="ano-nuevo" className="bg-noche px-4 py-2 text-center text-[15px] font-medium text-nube">
        {t.anoNuevo} {ANIO_NUEVO} {t.firma}
      </p>
    </>
  );
}

const LUCES = [
  { x: 47, y: 26, color: "#3EC1F3" },
  { x: 128, y: 37, color: "#1E8FD0" },
  { x: 208, y: 37, color: "#EF4444" },
  { x: 289, y: 26, color: "#FBBF24" },
];

/** Guirnalda de luces que cuelga de la cabecera: un tramo de 336 px que se repite. */
export function LucesNavidad() {
  return (
    <svg data-solo="navidad" aria-hidden width="100%" height="52" className="block">
      <defs>
        <pattern id="luces-navidad" width="336" height="52" patternUnits="userSpaceOnUse">
          <path d="M0 4Q168 56 336 4" fill="none" stroke="#0B0D12" strokeWidth="2" />
          {LUCES.map((l, i) => (
            <rect
              key={l.x}
              x={l.x - 6}
              y={l.y - 6}
              width="12"
              height="12"
              fill={l.color}
              transform={`rotate(45 ${l.x} ${l.y})`}
              className="luz"
              style={{ animationDelay: `${i * 450}ms` }}
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="52" fill="url(#luces-navidad)" />
    </svg>
  );
}

// Goteo de nieve sobre la cara izquierda: seis tramos de largo distinto.
const GOTEO = [10, 21, 8, 26, 13, 18];

/** Capa de nieve sobre el cubo del hero. Comparte la caja 100 × 115.47 de <Cube>. */
export function NieveCubo({ className }: { className?: string }) {
  const u = 50 / 6;
  const q = 28.868 / 6;
  return (
    <svg
      data-solo="navidad"
      aria-hidden
      viewBox="0 0 100 115.47"
      className={className}
      style={{ overflow: "visible" }}
    >
      <path d="M50 -5L100 23.868V31.868L50 60.735L0 31.868V23.868Z" fill="#fff" />
      {GOTEO.map((largo, i) => (
        <path
          key={i}
          d={`M${(i * u).toFixed(2)} ${(28.868 + i * q).toFixed(2)}l${u.toFixed(2)} ${q.toFixed(2)}v${largo}a${(u / 2).toFixed(2)} ${(u / 2).toFixed(2)} 0 0 1 ${(-u).toFixed(2)} 0z`}
          fill="#fff"
        />
      ))}
      <path d="M50 -5L100 23.868L50 52.735L0 23.868Z" fill="#F5F7FA" />
    </svg>
  );
}

// Posición en %, tamaño en px y desfase en s de cada copo (un rombo, como las caras del cubo).
const COPOS = [
  [8, 11, 0],
  [17, 8, 5],
  [27, 13, 2.5],
  [38, 8, 7],
  [62, 10, 4],
  [71, 14, 1],
  [80, 8, 6],
  [90, 11, 3],
] as const;

export function Nevada() {
  return (
    <div data-solo="navidad" aria-hidden className="pointer-events-none absolute inset-0">
      {COPOS.map(([x, t, d], i) => (
        <span
          key={x}
          className="copo absolute bg-blanco"
          style={{ left: `${x}%`, top: `${(i * 37 + 12) % 90}%`, width: t, height: t, animationDelay: `-${d}s` }}
        />
      ))}
    </div>
  );
}

const CONFETI = [
  [10, 18, 12, "#1E8FD0"],
  [22, 36, 8, "#FBBF24"],
  [30, 12, 13, "#0B0D12"],
  [82, 20, 11, "#1E8FD0"],
  [92, 58, 8, "#FBBF24"],
  [9, 62, 8, "#0B0D12"],
  [74, 82, 10, "#3EC1F3"],
] as const;

const ESCALONES = [3, 2, 1, 0].flatMap((i) => Array.from({ length: i + 1 }, (_, k) => ({ i, k })));

/** Escalera de cubos del hero de Año Nuevo: el último sube un paso más. */
export function EscaleraAnoNuevo({ idioma = "es" }: { idioma?: Idioma }) {
  return (
    <div data-solo="ano-nuevo" className="absolute inset-0">
      {CONFETI.map(([x, y, t, color]) => (
        <span
          key={x}
          aria-hidden
          className="absolute rotate-45"
          style={{ left: `${x}%`, top: `${y}%`, width: t, height: t, background: color }}
        />
      ))}
      <svg
        viewBox="-6 -300 262 424"
        className="absolute inset-0 m-auto h-[86%] w-auto"
        role="img"
        aria-label={`${comun(idioma).temporada.escalera} ${ANIO_NUEVO}`}
      >
        {ESCALONES.map(({ i, k }) => {
          const marca = i === 3 && k === 3;
          return (
            <g key={`${i}-${k}`} transform={`translate(${i * 50} ${(-28.868 * i - 57.735 * k - (marca ? 24 : 0)).toFixed(2)})`}>
              <g className={marca ? "cube-float" : undefined}>
                <polygon points={cubeFaces.top} fill="#0B0D12" />
                <polygon points={cubeFaces.left} fill="#3EC1F3" />
                <polygon points={cubeFaces.right} fill="#1E8FD0" stroke="#1E8FD0" strokeWidth="0.6" />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
