/**
 * El caso 7 de la demo (René, 2026-11-28, #439): moto contra el costado de un Versa en el cruce de Lerdo
 * de Tejada y Nicolás Bravo. La narración nombra las calles sin «calle» ni «avenida»; La escena ponía al
 * Versa de sur a norte (en la calle de la moto) y a la moto de este a oeste. La moto va por Nicolás
 * Bravo de sur a norte y le pega con el frente al costado izquierdo del Versa, que va por Lerdo de Tejada
 * de oriente a poniente (René, 2026-11-28: en OpenStreetMap, Lerdo de Tejada es de un solo sentido hacia
 * el oeste; la narración decía el costado derecho, que no cabe con ese sentido).
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { escenaDeNarracion } from "@croquis/cesvi";
import { describe, expect, it } from "vitest";
import {
  calleDeLlegadaNarrada,
  callesNarradas,
  cruceNarrado,
  poseDe,
  type Calle,
} from "./escena-facil";
import { proponerEscena } from "./escena-propuesta";
import { impactosAColocar } from "./pasos-caso";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const grabada = JSON.parse(
  readFileSync(resolve(raiz, "data/cesvi/grabaciones/presentar/caso7.json"), "utf8"),
) as { narracion: string; salida: Parameters<typeof escenaDeNarracion>[0] };
const e = escenaDeNarracion(grabada.salida, grabada.narracion).expediente;
const versa = e.vehiculos.find((v) => v.modelo?.valor === "Versa")!;
const moto = e.vehiculos.find((v) => v.clase === "motocicleta")!;

// El cruce, como en el mapa: Lerdo de Tejada de oeste a este y Nicolás Bravo de sur a norte.
const lugar = { lat: 19.2921, lon: -99.6575 };
const cruce = (lerdo: string, bravo: string): Calle[] => [
  {
    id: 1,
    nombre: lerdo,
    puntos: [
      [lugar.lon - 0.002, lugar.lat],
      [lugar.lon, lugar.lat],
      [lugar.lon + 0.002, lugar.lat],
    ],
    ancho: 9,
    nodos: [11, 12, 13],
  },
  {
    id: 2,
    nombre: bravo,
    puntos: [
      [lugar.lon, lugar.lat - 0.002],
      [lugar.lon, lugar.lat],
      [lugar.lon, lugar.lat + 0.002],
    ],
    ancho: 8,
    nodos: [21, 12, 23],
  },
];
const difRumbo = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

describe("el caso 7: cada uno en su calle narrada, aunque no diga «calle»", () => {
  it("lee las calles sin tipo de vía: «circulaba sobre Lerdo de Tejada», «sobre Nicolás Bravo de sur a norte»", () => {
    expect(calleDeLlegadaNarrada(grabada.narracion, versa, e.vehiculos)).toBe("Lerdo de Tejada");
    expect(calleDeLlegadaNarrada(grabada.narracion, moto, e.vehiculos)).toBe("Nicolás Bravo");
    // Hasta el fin de la oración: «sobre Lerdo de Tejada. El vehículo B…» (el buscador de producción
    // pedía «el cruce de Lerdo de Tejada. El con Nicolás Bravo» y no lo encontraba).
    expect(callesNarradas(grabada.narracion).map((c) => c.nombre)).toEqual([
      "Lerdo de Tejada",
      "Nicolás Bravo",
    ]);
    expect(cruceNarrado(grabada.narracion)?.calles).toEqual(["Lerdo de Tejada", "Nicolás Bravo"]);
    // «sobre su carril», «sobre el pavimento mojado»: no son calles.
    expect(
      callesNarradas("El vehículo circulaba sobre su carril y frenó sobre el pavimento mojado."),
    ).toEqual([]);
  });

  for (const [lerdo, bravo] of [
    ["Lerdo de Tejada", "Nicolás Bravo"],
    ["Avenida Sebastián Lerdo de Tejada Poniente", "Calle Nicolás Bravo Norte"],
  ] as const)
    it(`la moto de sur a norte por Nicolás Bravo y el Versa de oriente a poniente por Lerdo (${lerdo})`, () => {
      const p = proponerEscena({
        expediente: e,
        impactos: impactosAColocar(e),
        calles: cruce(lerdo, bravo),
        narracion: grabada.narracion,
        lugar,
        nombreDe: (id) => id,
      })!;
      const rv = poseDe(p.expediente, versa.id, "impacto")!.rumbo;
      const rm = poseDe(p.expediente, moto.id, "impacto")!.rumbo;
      expect(difRumbo(rm, 0)).toBeLessThan(20);
      expect(difRumbo(rv, 270)).toBeLessThan(20);
      const textos = p.propuestos.map((x) => x.texto).join(" | ");
      expect(textos).toContain(`${moto.id}: venía por ${bravo}, de sur a norte`);
      expect(textos).toContain(`${versa.id}: venía por ${lerdo}, de este a oeste`);
    });
});
