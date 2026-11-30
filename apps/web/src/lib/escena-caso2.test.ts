/**
 * El caso 2 de la demo en el lugar real (René, 2026-11-29): el Jetta baja por Paseo de los
 * Matlatzincas hacia el sur, a la altura de la Calle San Miguel, entra a una curva hacia la derecha,
 * «se fue hacia el lado izquierdo, salió por el costado exterior de la curva» y golpea un árbol «a 3 m
 * de la orilla». En OSM la vía tiene dos cuerpos con camellón («Calle Paseo Matlazincas», troncal,
 * sin maxspeed). Con la misma narración, el árbol salía en la orilla o sobre los carriles, y el límite
 * salía de la palabra «Calle» y de la calle transversal. Sin red: las calles que dio /api/osm.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  escenaDeNarracion,
  especDeExpediente,
  rumboDeLlegada,
  separarLugarYSentido,
} from "@croquis/cesvi";
import { callesParaGuardar, conCallesGuardadas } from "./calles-guardadas";
import { describe, expect, it } from "vitest";
import {
  callesDe,
  elegirDireccion,
  limiteEnElChoque,
  mismaCalleNarrada,
  nombreComparable,
  poseDe,
  sobreCalle,
} from "./escena-facil";
import { proponerEscena, rumboDelSentido } from "./escena-propuesta";
import {
  anchoComoEl3d,
  conElObjetoFueraDelCarril,
  objetoDelChoque,
  objetoSobreCarril,
} from "./objeto-orilla";
import { impactosAColocar } from "./pasos-caso";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const leer = (f: string) =>
  JSON.parse(readFileSync(resolve(raiz, "data/cesvi/grabaciones/presentar", f), "utf8"));
// Dos lecturas de la misma narración: Claude dio una vez «salida de camino» y otra «objeto fijo».
const lecturas = ["caso2.json", "caso2b.json"].map(
  (f) => leer(f) as { narracion: string; salida: Parameters<typeof escenaDeNarracion>[0] },
);
const lugar = leer("caso2-lugar.json") as {
  lugar: { punto: { lat: number; lon: number } };
  osm: Parameters<typeof callesDe>[0];
};
const calles = callesDe(lugar.osm);

function escena(k: number) {
  const g = lecturas[k]!;
  const leida = escenaDeNarracion(g.salida, g.narracion);
  return proponerEscena({
    expediente: leida.expediente,
    impactos: impactosAColocar(leida.expediente),
    calles,
    narracion: g.narracion,
    lugar: lugar.lugar.punto,
    nombreDe: (id) => id,
    rumboNarrado: rumboDelSentido(
      separarLugarYSentido(g.narracion).sentido,
      null,
      lugar.lugar.punto,
    ),
  })!;
}

/** Dentro de alguna calzada, con el ancho que dibuja el 3D. */
const enAlgunaCalzada = (p: { lat: number; lon: number }) =>
  calles.some((c) => sobreCalle(c, p).distancia < anchoComoEl3d(c) / 2);

describe("el caso 2 en Paseo de los Matlatzincas", () => {
  it("la misma narración da la misma escena, con las dos lecturas y en dos corridas", () => {
    const a = escena(0);
    const b = escena(0);
    const c = escena(1);
    const pose = (p: ReturnType<typeof escena>) => poseDe(p.expediente, "V1", "impacto");
    expect(pose(a)).toEqual(pose(b));
    expect(pose(a)).toEqual(pose(c));
    expect(a.propuestos.map((x) => x.texto)).toEqual(c.propuestos.map((x) => x.texto));
  });

  it("el árbol, del lado por donde sale (el izquierdo) y fuera de toda calzada", () => {
    const p = escena(0);
    expect(p.propuestos.map((x) => x.texto).join(" | ")).toContain("en la orilla izquierda");
    const arbol = objetoDelChoque(p.expediente)!;
    expect(arbol).not.toBeNull();
    expect(enAlgunaCalzada(arbol)).toBe(false);
    expect(objetoSobreCarril(p.expediente, calles, lecturas[0]!.narracion)).toBe(false);
  });

  it("el impacto, fuera del arroyo: el Jetta salió de su calzada para alcanzar el árbol", () => {
    const pose = poseDe(escena(0).expediente, "V1", "impacto")!;
    expect(pose.fuente).toBe("supuesto");
    expect(enAlgunaCalzada(pose.punto)).toBe(false);
  });

  it("el límite, de la troncal por la que circulaba: no de «Calle» ni de la Calle San Miguel", () => {
    const pose = poseDe(escena(0).expediente, "V1", "impacto")!;
    const lugarNarrado =
      "Paseo de los Matlatzincas, a la altura de su cruce con la Calle San Miguel";
    for (const claseDeSuNombre of [false, true]) {
      const l = limiteEnElChoque(calles, pose.punto, {
        rumbo: pose.rumbo,
        lugar: lugarNarrado,
        claseDeSuNombre,
      })!;

      expect(l.kmh).toBe(50);
      expect(l.fuente).toContain("avenidas primarias");
      expect(l.fuente).not.toContain("San Miguel");
      expect(l.fuente).not.toContain("«Calle»");
    }
  });
});

describe("el caso 2 por la ruta del navegador: «Confirmar» en la lista de La escena (René, 2026-11-29)", () => {
  // Lo que hace `confirmarItem` al confirmar «V1: venía por …»: elige esa dirección en el punto del
  // choque. Antes volvía a poner al Jetta sobre su carril y el árbol quedaba a media calle.
  const confirmar = (arreglado: boolean) => {
    const p = escena(0);
    const e = p.expediente;
    const pose = poseDe(e, "V1", "impacto")!;
    const elegido = elegirDireccion(
      e,
      impactosAColocar(e),
      "V1",
      rumboDeLlegada(e, "V1", pose.rumbo),
      (k) => p.puntos[k] ?? null,
    );
    return arreglado ? conElObjetoFueraDelCarril(elegido, calles, lecturas[0]!.narracion) : elegido;
  };

  it("sin el arreglo, el árbol caía sobre un carril (así lo vio René en producción)", () => {
    const e = confirmar(false);
    expect(enAlgunaCalzada(objetoDelChoque(e)!)).toBe(true);
  });

  it("en la escena del solver, el Jetta arranca dentro de su calzada y sale hacia el árbol", () => {
    // Como el navegador: las calles de Overpass guardadas con el caso.
    const e = conCallesGuardadas(
      confirmar(true),
      callesParaGuardar(lugar.osm!, lugar.lugar.punto, 150, "overpass"),
    );
    const { spec } = especDeExpediente(e, "caso2");
    const v = (spec.vehiculos as { posicion_inicial?: { x: number; y: number } }[])[0]!;
    const eje = (spec.lugar as { eje_via?: { puntos: { x: number; y: number }[] } }).eje_via!;
    expect(eje).toBeDefined();
    const ini = v.posicion_inicial!;
    // Distancia del arranque al eje de su calzada (de dos carriles: 3.5 m a cada lado).
    let d = Infinity;
    for (let k = 0; k + 1 < eje.puntos.length; k++) {
      const a = eje.puntos[k]!;
      const b = eje.puntos[k + 1]!;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const t = Math.max(
        0,
        Math.min(1, ((ini.x - a.x) * dx + (ini.y - a.y) * dy) / (dx * dx + dy * dy)),
      );
      d = Math.min(d, Math.hypot(ini.x - a.x - t * dx, ini.y - a.y - t * dy));
    }
    expect(d).toBeLessThan(3.5);
  });

  it("confirmado, el árbol sigue fuera de toda calzada y el impacto fuera del arroyo", () => {
    const e = confirmar(true);
    expect(enAlgunaCalzada(objetoDelChoque(e)!)).toBe(false);
    const pose = poseDe(e, "V1", "impacto")!;
    expect(enAlgunaCalzada(pose.punto)).toBe(false);
    // Confirmar no es mover a mano: queda como dato del perito.
    expect(pose.fuente).toBe("perito");
  });
});

describe("el paso del lugar no se contradice (René, 2026-11-29)", () => {
  it("«Calle Paseo Matlazincas» del mapa es «Paseo de los Matlatzincas» de la narración", () => {
    expect(
      mismaCalleNarrada("Calle Paseo Matlazincas", nombreComparable("Paseo de los Matlatzincas")),
    ).toBe(true);
    expect(
      mismaCalleNarrada("Calle San Miguel", nombreComparable("Paseo de los Matlatzincas")),
    ).toBe(false);
  });
});
