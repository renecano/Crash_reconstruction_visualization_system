import type { Reconstruccion } from "@croquis/cesvi";
import { describe, expect, it } from "vitest";
import {
  frasePercentil,
  histograma,
  nubeDeSimulaciones,
  marcasDelEje,
  pasoDelEje,
  pxPorMarca,
  protagonista,
  sinFijar,
  posEnHistograma,
  rangoDeVelocidad,
  sinDispersion,
  textoBarra,
  tipImpacto,
  tipVehiculo,
} from "./reconstruccion-lab";

const conVelocidades = (velocidades: Reconstruccion["velocidades"]) =>
  ({ velocidades }) as unknown as Reconstruccion;

describe("la reconstrucción (Laboratorio §8)", () => {
  it("la protagonista es la más rápida que la evidencia fija; sin ninguna, nada", () => {
    const r = conVelocidades([
      { vehiculo: "V1", previa: { mejor: 14.98 }, impacto: { p50: 90 } },
      { vehiculo: "V2", previa: { mejor: 56.87 }, impacto: { p50: 60.33 } },
    ]);
    // Se decide por el mejor ajuste, no por la mediana de las simulaciones.
    expect(protagonista(r)?.vehiculo).toBe("V2");
    expect(
      protagonista(conVelocidades([{ vehiculo: "V1", previa: null, impacto: { p50: 9 } }])),
    ).toBeNull();
  });

  it("si las simulaciones no se apartan, se dice, y el rango se nombra como lineal", () => {
    const previa = { mejor: 41.5, p10: 27.2, p50: 41.5, p90: 55.7, rango_por: "laplace" };
    const v = {
      vehiculo: "V2",
      previa,
      impacto: { p10: 41.5, p50: 41.5, p90: 41.5, valores: [41.5, 41.5] },
    };
    expect(sinDispersion(v)).toBe(true);
    expect(rangoDeVelocidad(v)).toEqual({ p10: 27.2, p90: 55.7, lineal: true });
    // Con dispersión real, el de las muestras.
    const con = { ...v, previa: { mejor: 56.87, p10: 54.79, p90: 78.39 } };
    expect(rangoDeVelocidad(con)).toEqual({ p10: 54.79, p90: 78.39, lineal: false });
    // Sin un rango que dar, no se inventa.
    expect(rangoDeVelocidad({ ...v, previa: { mejor: 41.5 } })).toBeNull();
    expect(rangoDeVelocidad({ ...v, previa: { mejor: 41.5, p10: 41.5, p90: 41.5 } })).toBeNull();
    expect(rangoDeVelocidad({ ...v, previa: null })).toBeNull();
  });

  it("la nube: un punto por simulación; si una columna no cabe, cada punto vale varias", () => {
    const b = histograma([30.2, 30.9, 31.5, 33.1, 34], 30.5, 33.5);
    const n = nubeDeSimulaciones(b);
    expect(n.porPunto).toBe(1);
    expect(n.columnas.map((c) => c.puntos)).toEqual(b.map((x) => x.n));
    expect(n.columnas.reduce((a, c) => a + c.puntos, 0)).toBe(5);
    // 30 simulaciones en un mismo km/h y una sola en otro, con 12 filas: cada punto vale 3, y la
    // columna de una simulación conserva su punto.
    const alta = histograma([...Array.from({ length: 30 }, () => 40.5), 42.2], 40, 41);
    const m = nubeDeSimulaciones(alta, 12);
    expect(m.porPunto).toBe(3);
    expect(m.columnas.map((c) => c.puntos)).toEqual([10, 0, 1]);
  });

  it("el histograma: una barra por km/h, las del rango marcadas, ninguna simulación se pierde", () => {
    const b = histograma([30.2, 30.9, 31.5, 33.1, 34], 30.5, 33.5);
    expect(b.map((x) => x.desde)).toEqual([30, 31, 32, 33, 34]);
    expect(b.map((x) => x.n)).toEqual([2, 1, 0, 1, 1]);
    expect(b.map((x) => x.enRango)).toEqual([true, true, true, true, false]);
    expect(b.reduce((a, x) => a + x.n, 0)).toBe(5);
    expect(histograma([], 1, 2)).toEqual([]);
  });

  it("el eje abarca el mejor ajuste y lo marca en su lugar, aunque ninguna simulación caiga ahí", () => {
    const b = histograma([70.5, 75.2, 80], 70, 80, 60.5);
    expect(b[0]!.desde).toBe(60);
    expect(b.reduce((a, x) => a + x.n, 0)).toBe(3);
    expect(posEnHistograma(b, 60.5)).toBeCloseTo((0.5 / b.length) * 100, 6);
    expect(posEnHistograma(b, 500)).toBeNull();
    expect(posEnHistograma([], 1)).toBeNull();
  });

  it("las marcas del eje caen en múltiplos redondos", () => {
    const b = histograma([22, 47], 25, 45);
    expect(marcasDelEje(b)).toEqual([25, 30, 35, 40, 45]);
    expect(marcasDelEje(histograma([30, 33], 30, 33))).toEqual([30, 31, 32, 33, 34]);
    expect(marcasDelEje([])).toEqual([]);
  });

  // René, 2026-11-28: con 25 a 165 km/h los números se encimaban («253035404550…»).
  it("el paso sale del ancho del rango y del espacio: nunca se enciman (angosto, medio y ancho)", () => {
    for (const [ini, fin] of [
      [18, 22],
      [15, 85],
      [25, 165],
    ] as const) {
      const b = histograma([ini, fin], ini, fin);
      for (const anchoPx of [180, 260, 360, 520, 800]) {
        const marcas = marcasDelEje(b, anchoPx);
        const desde = b[0]!.desde;
        const hasta = b.at(-1)!.desde + 1;
        const px = (m: number) => ((m - desde) / (hasta - desde)) * anchoPx;
        expect(marcas.length).toBeGreaterThanOrEqual(2);
        for (let i = 1; i < marcas.length; i++) {
          const cifras = Math.max(String(marcas[i - 1]).length, String(marcas[i]).length);
          expect(px(marcas[i]!) - px(marcas[i - 1]!)).toBeGreaterThanOrEqual(pxPorMarca(cifras));
        }
      }
    }
    // Y con pasos redondos: 25 a 165 en un eje de 300 px va de 20 en 20.
    expect(pasoDelEje(25, 166, 300)).toBe(20);
    expect(marcasDelEje(histograma([25, 165], 25, 165), 300)).toEqual([
      40, 60, 80, 100, 120, 140, 160,
    ]);
  });

  it("los tooltips de la escena dicen lo que hay, y «sin dato» si no lo hay", () => {
    expect(
      tipVehiculo({
        nombre: "A · Silverado 2500",
        masaKg: 2562.1,
        masaDe: "supuesto",
        kmh: 14.98,
        dano: "daño posterior",
      }),
    ).toBe(
      "A · Silverado 2500 · masa 2,562.1 kg (supuesto) · antes del impacto 15 km/h · daño posterior",
    );
    expect(tipVehiculo({ nombre: "B", masaKg: null, masaDe: null, kmh: null, dano: null })).toBe(
      "B · masa: sin dato · la evidencia no fija su velocidad",
    );
    expect(tipImpacto("B contra A", "perito")).toBe(
      "Impacto · t 0.00 s · B contra A · lo colocó el perito",
    );
    expect(tipImpacto("B contra A", null)).toBe("Impacto · t 0.00 s · B contra A");
  });

  it("cada percentil se explica en una frase, y cada barra en palabras", () => {
    expect(frasePercentil("p10", 26.2)).toContain("más de 26 km/h");
    expect(frasePercentil("p50", 75.2)).toContain("es la mediana de las simulaciones");
    expect(frasePercentil("p90", 44)).toContain("menos de 44 km/h");
    expect(textoBarra({ desde: 34, n: 1, enRango: true })).toBe(
      "34–35 km/h: 1 simulación, dentro del rango del 80 %",
    );
  });
});

describe("la cifra principal: el vehículo que la reconstrucción fija (René, 2026-11-29)", () => {
  const vel = (vehiculo: string, mejor: number, p10: number, p90: number) => ({
    vehiculo,
    previa: { mejor, p10, p50: (p10 + p90) / 2, p90, muestras: 32 },
  });
  const r = (...vs: ReturnType<typeof vel>[]) =>
    ({ velocidades: vs, evidencia: [], ids: {}, limites: [] }) as unknown as Reconstruccion;

  it("caso 5: la moto, 28–122, no fija su velocidad; manda el camión, 51–57", () => {
    const moto = vel("V2", 86, 28, 122);
    expect(sinFijar(moto as never)).toBe(true);
    expect(protagonista(r(vel("V1", 56, 51, 57), moto))!.vehiculo).toBe("V1");
    // Con cualquier mejor ajuste de la moto (32 en una máquina, 86 en otra): el mismo.
    expect(protagonista(r(vel("V1", 56, 51, 57), vel("V2", 32, 28, 122)))!.vehiculo).toBe("V1");
  });

  it("como hoy cuando ninguno está bien fijado (el crucero) o el más rápido sí lo está (AXA)", () => {
    expect(protagonista(r(vel("V1", 20, 1, 27), vel("V2", 12, 4, 17)))!.vehiculo).toBe("V1");
    expect(protagonista(r(vel("V2", 57, 55, 79), vel("V1", 15, 0, 22)))!.vehiculo).toBe("V2");
  });
});
