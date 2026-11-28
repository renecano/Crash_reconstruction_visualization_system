import * as cesvi from "@croquis/cesvi";
import { describe, expect, it } from "vitest";
import { expedienteAxaReconstruccion } from "./axa-reconstruccion";
import { croquisPericial, repososMedidosDe } from "./croquis-pericial";
import type { ResultadoMaqueta } from "./maqueta";

/**
 * Dónde termina la animación contra el reposo medido (René, 2026-11-28): la distancia en los límites
 * del dictamen, el reposo punteado en el 2D y el 3D, y el aviso a la vista si pasa de un carril.
 */
describe("la animación contra el reposo medido", () => {
  const r = cesvi.reconstruirExpediente(expedienteAxaReconstruccion(), "caso-nuevo", {
    samples: 16,
    mcSamples: 16,
  });

  it("cada vehículo con su distancia, y la línea en los límites", { timeout: 300_000 }, () => {
    expect(r.finContraReposo?.map((f) => f.vehiculo).sort()).toEqual(["V1", "V2"]);
    for (const f of r.finContraReposo!) {
      expect(f.m).toBeGreaterThanOrEqual(0);
      const linea = r.limites.find((l) => l.startsWith(`${f.vehiculo}: la simulación termina a`));
      if (f.m < 0.5) expect(linea).toBeUndefined();
      else {
        expect(linea).toMatch(/del reposo medido/);
        expect(Boolean(linea!.includes("más de un ancho de carril"))).toBe(
          f.m > cesvi.REPOSO_LEJOS_M,
        );
      }
    }
  });

  it("el 2D dibuja punteado el reposo medido de quien termina lejos", () => {
    const medidos = repososMedidosDe(r);
    const lejos = r.finContraReposo!.filter((f) => f.m >= 0.5);
    expect(medidos).toHaveLength(lejos.length);
    const { svg } = croquisPericial(
      r.resultado as unknown as ResultadoMaqueta,
      [],
      { "veh-a": "A", "veh-b": "B" },
      {
        proporcion: 1.6,
        repososMedidos: medidos,
      },
    );
    for (const m of medidos) expect(svg).toContain(`data-reposo-medido="${m.id}"`);
    if (medidos.length) expect(svg).toMatch(/medido/);
  });

  it("la escena del fantasma deja a cada vehículo quieto en su reposo, sin choque", () => {
    const s = cesvi.especEnReposoMedido(cesvi.especReconstruida(r)) as {
      eventos: unknown[];
      vehiculos: {
        posicion_inicial: unknown;
        posicion_final: unknown;
        maniobra: { valor: string };
      }[];
    };
    expect(s.eventos).toEqual([]);
    for (const v of s.vehiculos) {
      expect(v.posicion_inicial).toEqual(v.posicion_final);
      expect(v.maniobra.valor).toBe("detenido");
    }
  });
});
