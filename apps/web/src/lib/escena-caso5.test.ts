/**
 * El caso 5 de la demo (René, 2026-11-28, #439): un camión de volteo International contra una Italika,
 * de frente, sobre la carretera federal 134 Toluca–Temascaltepec (Calzada al Pacífico). La escena ponía
 * el choque en el cruce con una calle del pueblo (Calle Nicolás Bravo), al camión en esa calle de sur a
 * norte y a la moto en la carretera de este a oeste: un choque en cruz, y la reconstrucción no cuadraba
 * o dejaba a la moto parada. Con las calles que guardó el caso en producción, sin red.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  conMotociclistas,
  contrasteSearle,
  escenaDeNarracion,
  especDeExpediente,
  reconstruirExpediente,
  separarLugarYSentido,
} from "@croquis/cesvi";
import { armarCaso3d } from "@croquis/scene-schema";
import { fullResult, PRODUCTION_SAMPLES } from "@croquis/solver-ts";
import { describe, expect, it } from "vitest";
import { respuestaDeGuardadas } from "./calles-guardadas";
import { callesDe, finalDeLaNarracion, marcarFinal, poseDe, proponerChoque } from "./escena-facil";
import { proponerEscena, rumboDelSentido } from "./escena-propuesta";
import { impactosAColocar } from "./pasos-caso";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const leer = (f: string) =>
  JSON.parse(readFileSync(resolve(raiz, "data/cesvi/grabaciones/presentar", f), "utf8"));
const grabada = leer("caso5.json") as {
  narracion: string;
  salida: Parameters<typeof escenaDeNarracion>[0];
};
const lugar = leer("caso5-lugar.json") as {
  coordenadas: { lat: number; lon: number };
  calles_del_mapa: Parameters<typeof respuestaDeGuardadas>[0];
};
const leida = escenaDeNarracion(grabada.salida, grabada.narracion);
const calles = callesDe(respuestaDeGuardadas(lugar.calles_del_mapa));
// «En dirección a Toluca»: la web busca Toluca y da el rumbo desde el lugar (el centro de Toluca).
const TOLUCA = { lat: 19.2925, lon: -99.6572 };
const difRumbo = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

/** La escena como la deja el perito que acepta lo propuesto y los reposos narrados. */
function escena() {
  const sentido = separarLugarYSentido(grabada.narracion).sentido;
  const p = proponerEscena({
    expediente: leida.expediente,
    impactos: impactosAColocar(leida.expediente),
    calles,
    narracion: grabada.narracion,
    lugar: lugar.coordenadas,
    nombreDe: (id) => id,
    rumboNarrado: rumboDelSentido(sentido, TOLUCA, lugar.coordenadas),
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

describe("el caso 5: de frente sobre la carretera narrada", () => {
  it("«en dirección a Toluca a unos 60 km/h según su conductor»: el destino es Toluca", () => {
    expect(separarLugarYSentido(grabada.narracion).sentido).toMatchObject({
      tipo: "destino",
      destino: "Toluca",
    });
  });

  it("el choque, sobre la Calzada al Pacífico (el nombre que da la narración), no en un cruce del pueblo", () => {
    const c = proponerChoque(calles, grabada.narracion, lugar.coordenadas)!;
    expect(c.segun).toBe("carretera");
    expect(c.calles).toEqual(["Calzada al Pacífico"]);
  });

  it("el camión hacia Toluca y la moto «en sentido contrario», los dos por la carretera", () => {
    const { p, e } = escena();
    const camion = e.vehiculos.find((v) => v.marca?.valor === "International")!.id;
    const moto = e.vehiculos.find((v) => v.clase === "motocicleta")!.id;
    const rc = poseDe(e, camion, "impacto")!.rumbo;
    const rm = poseDe(e, moto, "impacto")!.rumbo;
    expect(difRumbo(rc, rm)).toBeGreaterThan(160);
    // Toluca queda al este-noreste del lugar.
    expect(difRumbo(rc, 80)).toBeLessThan(25);
    const textos = p.propuestos.map((x) => x.texto).join(" | ");
    expect(textos).toContain("El choque, sobre Calzada al Pacífico");
    expect(textos).toContain(`${camion}: venía por Calzada al Pacífico, de oeste a este`);
    expect(textos).toContain(`${moto}: venía por Calzada al Pacífico, de este a oeste`);
  });
});

describe("el caso 5 reconstruido", () => {
  it(
    "da cifra: el camión a unos 56 km/h antes de frenar y la proyección del motociclista acota a la moto",
    { timeout: 180_000 },
    () => {
      const { e } = escena();
      const r = reconstruirExpediente(e, "caso-nuevo", { samples: 32, mcSamples: 128 });
      expect(r.noCuadra).toBeFalsy();
      const camion = r.velocidades.find((v) => v.vehiculo === "V1")!;
      expect(camion.previa!.mejor).toBeGreaterThan(50);
      expect(camion.previa!.mejor).toBeLessThan(62);
      const s = contrasteSearle(e, r.velocidades, grabada.narracion)!;
      expect(s.relacion).not.toBe("no_cuadra");
    },
  );
});

describe("el caso 5b, el respaldo: dos autos de frente que quedan hacia atrás", () => {
  const g5b = leer("caso5b.json") as typeof grabada;
  const l5b = escenaDeNarracion(g5b.salida, g5b.narracion);
  /** Como el 5: lo propuesto y los reposos que lee La escena de la narración. */
  function escena5b() {
    const p = proponerEscena({
      expediente: l5b.expediente,
      impactos: impactosAColocar(l5b.expediente),
      calles,
      narracion: g5b.narracion,
      lugar: lugar.coordenadas,
      nombreDe: (id) => id,
      rumboNarrado: rumboDelSentido(
        separarLugarYSentido(g5b.narracion).sentido,
        TOLUCA,
        lugar.coordenadas,
      ),
    })!;
    let e = p.expediente;
    const finales = l5b.posiciones.filter((x) => x.fase === "final");
    const leidos: string[] = [];
    for (const v of e.vehiculos) {
      const n = finales.find((x) => x.vehiculo === v.id);
      const f = n ? finalDeLaNarracion(e, v.id, n.descripcion, finales, new Set(), calles) : null;
      if (f) {
        e = marcarFinal(e, v.id, f.punto, f.rumbo);
        leidos.push(v.id);
      }
    }
    return { e, leidos };
  }

  it("«quedó detenido 2 m hacia atrás del punto de impacto»: hacia atrás, de donde venía", () => {
    const { e, leidos } = escena5b();
    expect(leidos).toEqual(["V1", "V2"]);
    for (const v of ["V1", "V2"]) {
      const imp = poseDe(e, v, "impacto")!;
      const fin = poseDe(e, v, "final")!;
      // De la pose del choque al reposo: al revés de su marcha.
      const de = Math.atan2(
        (fin.punto.lon - imp.punto.lon) * Math.cos((imp.punto.lat * Math.PI) / 180),
        fin.punto.lat - imp.punto.lat,
      );
      expect(difRumbo((de * 180) / Math.PI, imp.rumbo + 180)).toBeLessThan(30);
    }
  });

  it(
    "reconstruido da cifra: el Aveo cerca de los 70 km/h que declaró",
    { timeout: 180_000 },
    () => {
      const r = reconstruirExpediente(escena5b().e, "caso-nuevo", { samples: 32, mcSamples: 128 });
      expect(r.noCuadra).toBeFalsy();
      const aveo = r.velocidades.find((v) => v.vehiculo === "V1")!;
      expect(aveo.previa!.p10!).toBeLessThanOrEqual(70);
      expect(aveo.previa!.p90!).toBeGreaterThanOrEqual(70);
    },
  );
});

describe("el motociclista del caso 5, de La escena al 3D (René, 2026-11-29)", () => {
  it(
    "montado, lanzado y en el paquete de Unity con su reposo narrado (12 m)",
    { timeout: 180_000 },
    () => {
      // Como La escena tras cada cambio: el motociclista con los reposos ya marcados.
      const e = conMotociclistas(escena().e, grabada.narracion);
      const m = e.personas!.find((x) => x.rol === "motociclista")!;
      expect(m.vehiculo).toBe("V2");
      expect(m.final).toBeDefined();
      const b = especDeExpediente(e);
      const res = fullResult(b.spec, PRODUCTION_SAMPLES) as unknown as {
        personas?: { id: string; rol: string; vehiculo_id?: string; fases?: { fase: string }[] }[];
      };
      const enResultado = res.personas!.find((x) => x.id === m.id)!;
      expect(enResultado.rol).toBe("motociclista");
      expect(enResultado.fases!.map((f) => f.fase)).toEqual(
        expect.arrayContaining(["montado", "vuelo", "reposo"]),
      );
      const caso = armarCaso3d(b.spec as never, res as never) as unknown as {
        escena: { personas?: { id: string; posicion_final?: unknown }[] };
        resultado: { personas?: { id: string }[] };
      };
      expect(caso.escena.personas!.find((x) => x.id === m.id)!.posicion_final).toBeDefined();
      expect(caso.resultado.personas!.map((x) => x.id)).toContain(m.id);
    },
  );
});
