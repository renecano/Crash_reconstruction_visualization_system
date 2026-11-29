/**
 * La escena ya armada (ronda 4, René, 2026-11-18) con el caso cesvi-cf708e9fed: su expediente del
 * corpus y las calles de las teselas de su lugar (el Periférico a la altura de Viaducto), sin red.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { Expediente } from "@croquis/cesvi";
import { overpassDeTeselas, type LineaTesela } from "@croquis/croquis-2d";
import { describe, expect, it } from "vitest";
import { RADIO_CALLES_M } from "./calles-del-mapa";
import { callesDe, nombreVehiculo, poseDe, rumboAlineado, type Calle } from "./escena-facil";
import {
  calleNarradaSinCruce,
  listaDeLaEscena,
  listaLista,
  proponerEscena,
  rumboDelSentido,
} from "./escena-propuesta";
import { INCLINACION_DEG } from "./objeto-orilla";
import { impactosAColocar } from "./pasos-caso";

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = resolve(aqui, "../../../..");
const linea = readFileSync(resolve(raiz, "data/cesvi/corpus/expedientes.jsonl"), "utf8")
  .split("\n")
  .find((l) => l.includes('"cesvi-cf708e9fed"'))!;
const expediente = (JSON.parse(linea) as { expediente: Expediente }).expediente;
const t = JSON.parse(
  readFileSync(
    resolve(raiz, "packages/croquis-2d/fixtures/teselas-periferico-viaducto.json"),
    "utf8",
  ),
) as { transportation: LineaTesela[]; transportation_name: LineaTesela[] };
const lugar = { lat: 19.4085338, lon: -99.1944592 };
const calles = callesDe(
  overpassDeTeselas(
    t.transportation,
    t.transportation_name,
    [lugar.lon, lugar.lat],
    RADIO_CALLES_M * 2,
  ),
);
const nombreDe = (id: string) =>
  nombreVehiculo(
    expediente.vehiculos.find((v) => v.id === id)!,
    expediente.vehiculos,
  );

describe("la escena ya armada (cesvi-cf708e9fed)", () => {
  const p = proponerEscena({
    expediente,
    impactos: impactosAColocar(expediente),
    calles,
    narracion: null,
    lugar,
    nombreDe,
  })!;

  it("propone el choque en un cruce y a cada vehículo del primer choque en él", () => {
    expect(p).not.toBeNull();
    expect(p.propuestos[0]!.clave).toBe("choque-1");
    for (const v of impactosAColocar(expediente)[0]!.vehiculos) {
      const pose = poseDe(p.expediente, v, "impacto");
      expect(pose).toBeTruthy();
      // Como supuesto: se ve distinto hasta que el perito lo confirma.
      expect(pose!.fuente).toBe("supuesto");
    }
  });

  it("el primero va con la calle del mapa (no atravesado), inclinado hacia el muro de la orilla", () => {
    // Choca contra un muro de contención: va hacia la orilla, 20° fuera de su carril (René,
    // 2026-11-24, punto 1: el objeto está en la orilla, no en el carril).
    const v = impactosAColocar(expediente)[0]!.vehiculos[0]!;
    const pose = poseDe(p.expediente, v, "impacto")!;
    const alineado = rumboAlineado(calles, p.puntos[1]!, pose.rumbo);
    const dif = Math.abs((((pose.rumbo - alineado) % 180) + 180) % 180);
    expect(Math.abs(Math.min(dif, 180 - dif) - INCLINACION_DEG)).toBeLessThan(5);
    expect(p.propuestos.some((x) => x.clave === "orilla-1")).toBe(true);
  });

  it("cada «Por qué» es concreto: la calle, el sentido y los daños en que se basa (René)", () => {
    const d = p.propuestos.find((x) => x.clave.startsWith("direccion-"))!;
    expect(d.texto).toMatch(/venía por .+, de \S+ a \S+$/);
    expect(d.porque).toMatch(/daño|narración/);
  });

  it("lo que no puede proponer va a la lista de lo que falta, con su porqué", () => {
    expect(p.faltan.some((f) => f.clave.startsWith("final-"))).toBe(true);
    expect(p.faltan.every((f) => f.porque.length > 0)).toBe(true);
  });

  it("sin calles ni lugar no propone nada", () => {
    expect(
      proponerEscena({
        expediente,
        impactos: impactosAColocar(expediente),
        calles: [],
        narracion: null,
        lugar: null,
        nombreDe,
      }),
    ).toBeNull();
  });
});

describe("ver la reconstrucción desde la lista (René, 2026-11-20)", () => {
  const item = (estado: "propuesto" | "confirmado" | "falta", opcional = false) =>
    ({
      clave: "x",
      texto: "",
      porque: null,
      estado,
      opcional,
      abre: { tipo: "choque", orden: 1 },
    }) as const;
  it("las opcionales sin contestar no bloquean; lo propuesto cuenta como listo", () => {
    expect(listaLista([item("confirmado"), item("propuesto"), item("falta", true)])).toBe(true);
    expect(listaLista([item("confirmado"), item("falta")])).toBe(false);
    expect(listaLista([])).toBe(false);
  });
});

describe("sin calles en el lugar (René, 2026-11-18: no inventar la dirección)", () => {
  it("el choque va en el lugar y por dónde venía cada uno falta, sin un rumbo supuesto", () => {
    const impactos = impactosAColocar(expediente);
    const p = proponerEscena({
      expediente,
      impactos,
      calles: [],
      narracion: null,
      lugar,
      nombreDe,
    })!;
    expect(p.propuestos.some((x) => x.clave.startsWith("direccion-"))).toBe(false);
    const faltan = p.faltan.filter((x) => x.clave.startsWith("direccion-"));
    expect(faltan.length).toBe(impactos[0]!.vehiculos.length);
    const l = listaDeLaEscena({
      expediente: p.expediente,
      impactos,
      pasos: [],
      propuesta: p,
      confirmados: new Set<string>(),
      direccionesNoSe: [],
      juntoAlChoque: [],
      desconocidos: [],
      nombreDe,
    });
    for (const f of faltan) expect(l.find((x) => x.clave === f.clave)!.estado).toBe("falta");
  });
});

describe("la lista de La escena (ronda 4, propuesta 1)", () => {
  const impactos = impactosAColocar(expediente);
  const p = proponerEscena({ expediente, impactos, calles, narracion: null, lugar, nombreDe })!;
  const base = {
    impactos,
    pasos: [
      { tipo: "golpe", hecho: false },
      { tipo: "terreno", hecho: true },
    ],
    propuesta: p,
    confirmados: new Set<string>(),
    direccionesNoSe: [],
    juntoAlChoque: [],
    desconocidos: [],
    nombreDe,
  };

  it("lo propuesto se ve propuesto, con su porqué, y lo que no se pudo proponer falta", () => {
    const l = listaDeLaEscena({ ...base, expediente: p.expediente });
    expect(l.find((x) => x.clave === "choque-1")!.estado).toBe("propuesto");
    const d = l.find((x) => x.clave.startsWith("direccion-"))!;
    expect(d.estado).toBe("propuesto");
    expect(d.porque).toBeTruthy();
    expect(l.find((x) => x.clave.startsWith("final-"))!.estado).toBe("falta");
    // Las preguntas de C1 son opcionales.
    expect(l.find((x) => x.clave === "c1-golpe")).toMatchObject({
      opcional: true,
      estado: "falta",
    });
    expect(l.find((x) => x.clave === "c1-terreno")!.estado).toBe("confirmado");
  });

  it("lo que el perito confirma cambia de estado", () => {
    const v = impactos[0]!.vehiculos[0]!;
    const conChoque = listaDeLaEscena({
      ...base,
      expediente: p.expediente,
      confirmados: new Set(["choque-1"]),
      juntoAlChoque: [v],
    });
    expect(conChoque.find((x) => x.clave === "choque-1")!.estado).toBe("confirmado");
    expect(conChoque.find((x) => x.clave === `final-${v}`)).toMatchObject({
      estado: "confirmado",
      texto: `${nombreDe(v)}: quedó junto al choque`,
    });
    // «No sé por dónde venía» también cuenta como respondido.
    const conNoSe = listaDeLaEscena({ ...base, expediente: p.expediente, direccionesNoSe: [v] });
    expect(conNoSe.find((x) => x.clave === `direccion-${v}`)!.estado).toBe("confirmado");
  });
});

describe("una sola calle narrada, sin cruce (René, 2026-11-25)", () => {
  // Calle Olivos sale de Calle Laureles hacia el norte: el choque va sobre Olivos, no en la esquina.
  const laureles: Calle = {
    id: 1,
    nombre: "Calle Laureles",
    puntos: [
      [-98.188342, 18.985953],
      [-98.187103, 18.985807],
      [-98.185773, 18.985652],
    ],
    ancho: 6.6,
    nodos: [11, 12, 13],
  };
  const olivos: Calle = {
    id: 2,
    nombre: "Calle Olivos",
    puntos: [
      [-98.186967, 18.986667],
      [-98.187103, 18.985807],
    ],
    ancho: 6.6,
    nodos: [21, 12],
  };
  const lugar = { lat: 18.986237, lon: -98.187035 };

  it("«en la calle Olivos, frente al acceso…»: sobre Olivos, en el lugar", () => {
    const p = calleNarradaSinCruce(
      [laureles, olivos],
      "El hecho se ubica en la calle Olivos, frente al acceso vehicular de una casa habitación, colonia Lomas del Valle. La calle consta de dos carriles.",
      lugar,
    );
    expect(p?.calle.nombre).toBe("Calle Olivos");
    expect(p!.distancia).toBeLessThan(1);
  });

  it("«sobre la calle Olivos, a la altura de la colonia Lomas del Valle»: sobre Olivos, no en un cruce", () => {
    // René, 2026-11-28 (caso 1): la colonia no es una calle; el choque va sobre la calle narrada.
    const p = calleNarradaSinCruce(
      [laureles, olivos],
      "El hecho se ubica sobre la calle Olivos, a la altura de la colonia Lomas del Valle, en Atlixco, Puebla.",
      lugar,
    );
    expect(p?.calle.nombre).toBe("Calle Olivos");
    // «a la altura de la calle Laureles» sí es un cruce.
    expect(
      calleNarradaSinCruce(
        [laureles, olivos],
        "El hecho se ubica sobre la calle Olivos, a la altura de la calle Laureles.",
        lugar,
      ),
    ).toBeNull();
  });

  it("con un cruce en la frase, no", () => {
    expect(
      calleNarradaSinCruce(
        [laureles, olivos],
        "El hecho se ubica en el cruce de la calle Olivos y la calle Laureles.",
        lugar,
      ),
    ).toBeNull();
  });
});

describe("el rumbo hacia un destino narrado (René, 2026-11-28, caso 6)", () => {
  const s = {
    tipo: "destino" as const,
    destino: "Bahía de Kino",
    cita: "en dirección a Bahía de Kino",
  };
  it("lejos del destino, el rumbo hacia él", () => {
    const r = rumboDelSentido(s, { lat: 28.82, lon: -111.94 }, { lat: 29.07, lon: -110.95 });
    expect(r!.rumbo).toBeGreaterThan(240);
    expect(r!.rumbo).toBeLessThan(260);
  });
  it("a menos de 3 km (el lugar ya está en el pueblo), no: su centro no dice por dónde iba", () => {
    expect(
      rumboDelSentido(s, { lat: 28.8195, lon: -111.9432 }, { lat: 28.828456, lon: -111.9336294 }),
    ).toBeNull();
  });
});
