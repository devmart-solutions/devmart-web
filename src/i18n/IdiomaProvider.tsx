"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Idioma } from "./idioma";

const Contexto = createContext<Idioma>("es");

/** Da el idioma de la sección a los componentes de cliente. Los de servidor lo reciben por prop. */
export function IdiomaProvider({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return <Contexto.Provider value={idioma}>{children}</Contexto.Provider>;
}

export const useIdioma = () => useContext(Contexto);
