import { describe, expect, it } from "vitest";
import type { Expediente } from "./corpus";
import { conMasasDelModelo, masaDeVendedor } from "./fichas";
import { especDeExpediente } from "./reconstruccion";

/**
 * La masa del International 4300 de volteo (René, 2026-11-28, caso 5 de la demo): de un anuncio de
 * venta, como supuesto declarado y visible, con su rango; nunca la típica de camionetas ligeras.
 */
const camion = {
  id: "V1",
  clase: "camion_unitario",
  marca: { valor: "International", fuente: "perito" },
  modelo: { valor: "4300", fuente: "perito" },
};
const e = {
  caso: { modalidades: ["frontal"] },
  vehiculos: [camion, { id: "V2", clase: "motocicleta" }],
} as unknown as Expediente;

describe("la masa de vendedor", () => {
  it("el International 4300: 6,800 kg (6,000–8,000), no los 2,425 de la clase", () => {
    expect(masaDeVendedor(camion as never)).toMatchObject({
      kg: 6800,
      rango: [6000, 8000],
      bruto: 15000,
    });
    const conMasa = conMasasDelModelo(e, () => ({ valor: 2425 }));
    expect(conMasa.vehiculos[0]!.masa).toEqual({ valor: 6800, unidad: "kg", fuente: "supuesto" });
  });

  it("la escena del solver la sortea en su rango y los límites dicen de dónde sale", () => {
    const conMasa = conMasasDelModelo(e, () => ({ valor: 2425 }));
    const b = especDeExpediente(conMasa);
    const v = (
      b.spec.vehiculos as { masa?: { valor: number; rango?: number[]; nota?: string } }[]
    ).find((x) => x.masa?.valor === 6800)!;
    expect(v.masa!.rango).toEqual([6000, 8000]);
    expect(v.masa!.nota).toMatch(/anuncio de venta.*no del fabricante/);
    expect(b.limites.join(" ")).toMatch(
      /V1 \(International 4300 de volteo\): su masa vacía, 6,800 kg \(de 6,000 a 8,000 kg\), es un supuesto de un anuncio de venta, no del fabricante .*Si iba cargado, súbela hasta su peso bruto, unos 15,000 kg\./,
    );
  });
  it("un caso guardado con la típica de la clase (2,425 kg) reconstruye con la del vendedor", () => {
    const guardado = {
      ...e,
      vehiculos: [
        { ...camion, masa: { valor: 2425, unidad: "kg", fuente: "supuesto" } },
        e.vehiculos[1]!,
      ],
    } as unknown as Expediente;
    const v = especDeExpediente(guardado).spec.vehiculos as {
      masa?: { valor: number; rango?: number[] };
    }[];
    expect(v.find((x) => x.masa?.rango)!.masa).toMatchObject({ valor: 6800, rango: [6000, 8000] });
    // La del perito se respeta.
    const delPerito = {
      ...e,
      vehiculos: [
        { ...camion, masa: { valor: 9000, unidad: "kg", fuente: "perito" } },
        e.vehiculos[1]!,
      ],
    } as unknown as Expediente;
    const vp = especDeExpediente(delPerito).spec.vehiculos as {
      masa?: { valor: number; rango?: number[] };
    }[];
    expect(vp.find((x) => x.masa?.valor === 9000)!.masa!.rango).toBeUndefined();
  });
});
