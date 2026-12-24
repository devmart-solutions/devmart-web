// Validación compartida por el formulario (cliente) y la server action (servidor).
import { comun } from "@/i18n/comun";
import type { Idioma } from "@/i18n/idioma";
import { presupuestos, presupuestosUsd, tiposProyecto } from "./content";

export type ContactoData = {
  nombre: string;
  email: string;
  telefono: string;
  tipo: string;
  presupuesto: string;
  descripcion: string;
  datos: boolean;
};

export type ContactoErrors = Partial<Record<keyof ContactoData, string>>;

export type ContactoState =
  | { status: "idle" }
  | { status: "error"; errors: ContactoErrors; message?: string; values: Partial<ContactoData> }
  | { status: "success" };

export function readContacto(fd: FormData): ContactoData {
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  return {
    nombre: s("nombre"),
    email: s("email"),
    telefono: s("telefono"),
    tipo: s("tipo"),
    presupuesto: s("presupuesto"),
    descripcion: s("descripcion"),
    datos: fd.get("datos") === "on",
  };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Rangos de presupuesto que ofrece el formulario en cada idioma. */
export const presupuestosDe = (idioma: Idioma): readonly string[] => (idioma === "en" ? presupuestosUsd : presupuestos);

export function validateContacto(d: ContactoData, idioma: Idioma = "es"): ContactoErrors {
  const t = comun(idioma).formulario.errores;
  const e: ContactoErrors = {};
  if (d.nombre.length < 2) e.nombre = t.nombre;
  else if (d.nombre.length > 100) e.nombre = t.nombreLargo;

  if (!EMAIL.test(d.email) || d.email.length > 254) e.email = t.email;

  const digits = d.telefono.replace(/\D/g, "");
  if (!digits) e.telefono = t.telefono;
  else if (digits.length < 7 || digits.length > 15) e.telefono = t.telefonoRaro;

  if (!(tiposProyecto as readonly string[]).includes(d.tipo)) e.tipo = t.tipo;
  if (!presupuestosDe(idioma).includes(d.presupuesto))
    e.presupuesto = t.presupuesto;

  if (d.descripcion.length < 20) e.descripcion = t.idea;
  else if (d.descripcion.length > 3000) e.descripcion = t.ideaLarga;

  if (!d.datos) e.datos = t.datos;
  return e;
}
