import { describe, expect, it } from "vitest";
import type { Expediente } from "./corpus";
import { conMotociclistas, idOcupante, metrosDelMotociclista } from "./personas";
import { especDeExpediente } from "./reconstruccion";

/**
 * Toda moto con ocupante lleva su motociclista (René, 2026-11-29: en los casos 5 y 7 de la demo, La
 * escena nunca lo creaba y el 3D mostraba las motos sin piloto).
 */
const p = (lat: number, lon: number) => ({ lat, lon });
const e = {
  caso: { modalidades: ["frontal"] },
  vehiculos: [
    { id: "V1", clase: "camion_unitario" },
    { id: "V2", clase: "motocicleta" },
  ],
  impactos: [{ orden: 1, vehiculos: ["V1", "V2"] }],
  versiones: [
    {
      tipo: "evidencia",
      posiciones: [
        { vehiculo: "V1", fase: "impacto", punto: p(19.25, -99.73), rumbo: 90, fuente: "perito" },
        {
          vehiculo: "V2",
          fase: "impacto",
          punto: p(19.25, -99.72995),
          rumbo: 270,
          fuente: "perito",
        },
        { vehiculo: "V2", fase: "final", punto: p(19.25, -99.72986), rumbo: 270, fuente: "perito" },
      ],
    },
  ],
} as unknown as Expediente;

describe("el motociclista en su moto", () => {
  it("lee a cuántos metros quedó, también en la forma elíptica", () => {
    expect(metrosDelMotociclista("el motociclista quedó a 12 m del punto de impacto")).toBe(12);
    expect(
      metrosDelMotociclista(
        "la motocicleta quedó tendida a 3 m del punto de impacto, y el motociclista a 6 m.",
      ),
    ).toBe(6);
    expect(metrosDelMotociclista("La motocicleta quedó a 9 m del punto de impacto.")).toBeNull();
  });

  it("lo crea montado en su moto y con su reposo narrado, hacia donde quedó la moto", () => {
    const r = conMotociclistas(e, "El motociclista quedó a 12 m del punto de impacto.");
    const m = r.personas!.find((x) => x.id === idOcupante("motociclista", "V2"))!;
    expect(m).toMatchObject({ rol: "motociclista", vehiculo: "V2", fuente: "supuesto" });
    expect(m.punto).toEqual(p(19.25, -99.72995));
    // La moto quedó al este de su choque: el motociclista, 12 m al este del punto de impacto.
    const este = (m.final!.lon - m.punto.lon) * 111320 * Math.cos((19.25 * Math.PI) / 180);
    expect(este).toBeCloseTo(12, 0);
    // Sin narración de dónde quedó, sin final (el 3D lo deja junto a la moto, como supuesto visible).
    expect(conMotociclistas(e, "Sin datos del motociclista.").personas![0]!.final).toBeUndefined();
    // Idempotente, y el que marcó el perito no se toca.
    expect(conMotociclistas(r, "El motociclista quedó a 12 m del punto de impacto.")).toBe(r);
    const delPerito = {
      ...r,
      personas: [{ ...m, fuente: "perito" as const, final: p(19.2501, -99.73) }],
    };
    expect(conMotociclistas(delPerito, "El motociclista quedó a 12 m del punto de impacto.")).toBe(
      delPerito,
    );
  });

  it("va al solver como ocupante de su moto, aunque el caso guardado no lo traiga", () => {
    const b = especDeExpediente(e);
    const spec = b.spec as unknown as {
      personas?: { id: string; rol: { valor: string }; vehiculo_id?: string }[];
      vehiculos: { id: string; ocupantes?: string[] }[];
    };
    const moto = spec.vehiculos[1]!;
    const persona = spec.personas!.find((x) => x.vehiculo_id === moto.id)!;
    expect(persona.rol.valor).toBe("motociclista");
    expect(moto.ocupantes).toEqual([persona.id]);
    expect(spec.vehiculos[0]!.ocupantes ?? []).toEqual([]);
  });
});
