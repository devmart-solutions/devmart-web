import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { alternativas, cambiarIdioma, RUTAS } from "../i18n/idioma";
import { comun } from "../i18n/comun";
import { proyectosEn, traducirPrecio } from "../i18n/contenido";
import { responder, saludoEn } from "./asistente";
import { presupuestosDe, readContacto, validateContacto } from "./contacto";
import { precios, proyectos, tiposProyecto } from "./content";
import { funcionalidades, plazos, tamanos, tiposCotizador } from "./cotizador";

describe("Idiomas del sitio", () => {
  it("lleva a la misma página en el otro idioma y vuelve", () => {
    for (const r of Object.values(RUTAS)) {
      assert.equal(cambiarIdioma(r.es, "en"), r.en);
      assert.equal(cambiarIdioma(r.en, "es"), r.es);
    }
    assert.equal(cambiarIdioma("/proyectos/kubi", "en"), "/en/projects/kubi");
    assert.equal(cambiarIdioma("/en/projects/kubi", "es"), "/proyectos/kubi");
    assert.equal(cambiarIdioma("/blog/algo", "en"), "/en");
  });

  it("cada ruta en inglés tiene su página y su hreflang", () => {
    for (const { en } of Object.values(RUTAS)) assert.ok(existsSync(`src/app${en}/page.tsx`), en);
    assert.deepEqual(alternativas("servicios", "en"), {
      canonical: "/en/services",
      languages: { es: "/servicios", en: "/en/services", "x-default": "/servicios" },
    });
  });

  it("traduce todas las opciones de los formularios, proyectos y precios", () => {
    const { formulario, cotizador } = comun("en");
    for (const v of [...tiposProyecto, "Aún no lo tengo claro"]) assert.ok(formulario.opciones[v], v);
    for (const o of [...tiposCotizador, ...funcionalidades, ...tamanos, ...plazos]) assert.ok(cotizador.opciones[o.id], o.id);
    for (const p of proyectos) assert.equal(proyectosEn[p.slug]?.solucion.length, p.solucion.length, p.slug);
    for (const p of precios) assert.notEqual(traducirPrecio(p, "en").descripcion, p.descripcion);
  });

  it("valida el formulario en el idioma de la página", () => {
    const vacio = readContacto(new FormData());
    assert.equal(validateContacto(vacio, "en").nombre, "Enter your name.");
    assert.equal(validateContacto(vacio).nombre, "Escribe tu nombre.");
  });

  it("ofrece dólares en inglés y pesos en español, sin mezclarlos", () => {
    for (const v of presupuestosDe("en").slice(1)) {
      assert.match(v, /USD/);
      const d = { ...readContacto(new FormData()), presupuesto: v };
      assert.equal(validateContacto(d, "en").presupuesto, undefined);
      assert.ok(validateContacto(d, "es").presupuesto);
    }
    for (const v of presupuestosDe("es").slice(1)) assert.match(v, /COP/);
  });

  it("el asistente en inglés responde a todas sus sugerencias sin salir del inglés", () => {
    const pendientes = [...saludoEn("en").sugerenciasSeguimiento!];
    const vistas = new Set<string>();
    while (pendientes.length) {
      const s = pendientes.pop()!;
      if (vistas.has(s)) continue;
      vistas.add(s);
      const res = responder(s, "en");
      assert.ok(!res.texto.startsWith("I'm not sure"), s);
      for (const e of res.enlaces ?? []) assert.ok(e.externo || e.href.startsWith("/en"), `${s}: ${e.href}`);
      pendientes.push(...(res.sugerenciasSeguimiento ?? []));
    }
    assert.equal(responder("I want a quote for my idea", "en").tipoAccion, "formulario_contacto");
    assert.match(responder("How long does a project take?", "en").texto, /weeks/);
    assert.match(responder("How are payments split?", "en").texto, /deposit/);
    assert.match(responder("Do I own the code?", "en").texto, /100% yours/);
    assert.match(responder("How does your process work?", "en").texto, /4 stages/);
    assert.match(responder("How much does a project cost?", "en").texto, /generic rates/);
    assert.match(responder("Do you optimize for SEO and speed?", "en").texto, /technical SEO/);
    assert.match(responder("Show me real projects", "en").texto, /real cases/);
  });
});
