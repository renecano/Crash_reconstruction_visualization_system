/**
 * El caso 7 de la demo con el cruce real de Toluca (René, 2026-11-28): Lerdo de Tejada es de un solo
 * sentido en OpenStreetMap y la moto «circulaba sobre Nicolás Bravo de sur a norte». Ese sentido es de
 * la moto: La escena se lo ponía también al Versa (el primero del choque), que acababa en Nicolás Bravo.
 * Y «velocidad medida en el video de la cámara del C5» es una medida: dato fijo, no un supuesto.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  escenaDeNarracion,
  esVelocidadMedida,
  medioMedidoNarrado,
  reconstruirExpediente,
  separarLugarYSentido,
} from "@croquis/cesvi";
import { describe, expect, it } from "vitest";
import { callesDe, finalDeLaNarracion, marcarFinal, poseDe } from "./escena-facil";
import { proponerEscena, rumboDelSentido } from "./escena-propuesta";
import { impactosAColocar } from "./pasos-caso";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const leer = (f: string) =>
  JSON.parse(readFileSync(resolve(raiz, "data/cesvi/grabaciones/presentar", f), "utf8"));
const grabada = leer("caso7.json") as {
  narracion: string;
  salida: Parameters<typeof escenaDeNarracion>[0];
};
const lugar = leer("caso7-lugar.json") as {
  lugar: { punto: { lat: number; lon: number } };
  osm: Parameters<typeof callesDe>[0];
};
const leida = escenaDeNarracion(grabada.salida, grabada.narracion);
const calles = callesDe(lugar.osm);
const difRumbo = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

function escena() {
  const p = proponerEscena({
    expediente: leida.expediente,
    impactos: impactosAColocar(leida.expediente),
    calles,
    narracion: grabada.narracion,
    lugar: lugar.lugar.punto,
    nombreDe: (id) => id,
    rumboNarrado: rumboDelSentido(
      separarLugarYSentido(grabada.narracion).sentido,
      null,
      lugar.lugar.punto,
    ),
  })!;
  let e = p.expediente;
  const finales = leida.posiciones.filter((x) => x.fase === "final");
  for (const v of e.vehiculos) {
    const n = finales.find((x) => x.vehiculo === v.id);
    const f = n ? finalDeLaNarracion(e, v.id, n.descripcion, finales, new Set(), calles) : null;
    if (f) e = marcarFinal(e, v.id, f.punto, f.rumbo);
  }
  return { p, e };
}
const versa = leida.expediente.vehiculos.find((v) => v.modelo?.valor === "Versa")!.id;
const moto = leida.expediente.vehiculos.find((v) => v.clase === "motocicleta")!.id;

describe("el caso 7 en el cruce real", () => {
  it("«velocidad medida en el video de la cámara»: medida por la cámara, no declarada", () => {
    expect(
      medioMedidoNarrado(", velocidad medida en el video de la cámara de vigilancia del C5"),
    ).toBe("camara");
    expect(medioMedidoNarrado(" según su conductor")).toBeNull();
    const v = leida.expediente.vehiculos.find((x) => x.id === moto)!.velocidad_narrada!;
    expect(v).toMatchObject({ kmh: 47, como_se_sabe: "medida", medio: "camara" });
    expect(esVelocidadMedida(v)).toBe(true);
  });

  it("cada uno en su calle narrada: el sentido de la moto no pasa al Versa", () => {
    const { p, e } = escena();
    const textos = p.propuestos.map((x) => x.texto).join(" | ");
    expect(textos).toMatch(new RegExp(`${versa}: venía por Avenida Sebastián Lerdo de Tejada,`));
    expect(textos).toContain(`${moto}: venía por Calle Nicolás Bravo, de sur a norte`);
    expect(difRumbo(poseDe(e, moto, "impacto")!.rumbo, 0)).toBeLessThan(20);
    expect(difRumbo(poseDe(e, versa, "impacto")!.rumbo, 0)).toBeGreaterThan(60);
  });

  it(
    "reconstruido: la moto a los 47 km/h medidos, dato fijo, sin «no cuadra»",
    { timeout: 180_000 },
    () => {
      const r = reconstruirExpediente(escena().e, "caso-nuevo", { samples: 32, mcSamples: 128 });
      expect(r.noCuadra).toBeFalsy();
      const m = r.velocidades.find((v) => v.vehiculo === moto)!;
      expect(Math.round(m.previa!.mejor)).toBe(47);
    },
  );
});
