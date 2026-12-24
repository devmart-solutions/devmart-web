import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { SCRIPT_TEMPORADA, temporadaDe } from "./temporada";

const en = (fecha: string) => temporadaDe(Date.parse(fecha));

/** Ejecuta el script en línea con un navegador simulado y devuelve lo que marca en <html>. */
function marcar(fecha: string, search = "") {
  const dataset: Record<string, string> = {};
  new Function("location", "document", "Date", SCRIPT_TEMPORADA)(
    { search },
    { documentElement: { dataset } },
    { now: () => Date.parse(fecha) },
  );
  return dataset.temporada ?? null;
}

describe("Tema de temporada", () => {
  const casos: [string, string | null][] = [
    ["2026-11-30T23:59:59-05:00", null],
    ["2026-12-01T00:00:00-05:00", "navidad"],
    ["2026-12-30T23:59:59-05:00", "navidad"],
    ["2026-12-31T00:00:00-05:00", "ano-nuevo"],
    ["2027-01-06T23:59:59-05:00", "ano-nuevo"],
    ["2027-01-07T00:00:00-05:00", null],
  ];

  for (const [fecha, esperado] of casos) {
    it(`${fecha} → ${esperado ?? "normal"}`, () => {
      assert.equal(en(fecha), esperado);
      assert.equal(marcar(fecha), esperado);
    });
  }

  it("la vista previa manda sobre la fecha", () => {
    assert.equal(marcar("2027-05-01T12:00:00-05:00", "?temporada=navidad"), "navidad");
    assert.equal(marcar("2026-12-24T12:00:00-05:00", "?temporada=no"), null);
  });
});
