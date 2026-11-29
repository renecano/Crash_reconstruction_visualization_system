import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { reconstruct } from "./reconstruct";

const FIXTURES = resolve(dirname(fileURLToPath(import.meta.url)), "../../scene-schema/fixtures");

type Tray = { t: number[]; x: number[]; y: number[]; vx?: number[]; vy?: number[] };

describe("el jinete montado va en el asiento (René, 2026-11-29)", () => {
  it("en la fase «montado», 0.3 m detrás del centro de su moto", () => {
    const spec = JSON.parse(
      readFileSync(resolve(FIXTURES, "motociclista.json"), "utf-8"),
    ) as Parameters<typeof reconstruct>[0];
    const r = reconstruct(spec);
    const rider = r.personas.find((p) => p.id === "per-b1")!;
    const moto = r.vehiculos.find((v) => v.id === rider.vehiculoId)!;
    const pt: Tray = rider.track;
    const mt: Tray = moto.trajectory;
    let vistos = 0;
    for (let i = 0; i < pt.t.length && pt.t[i]! < 0; i++) {
      const j = mt.t.indexOf(pt.t[i]!);
      const dx = pt.x[i]! - mt.x[j]!;
      const dy = pt.y[i]! - mt.y[j]!;
      expect(Math.hypot(dx, dy)).toBeCloseTo(0.3, 6);
      expect(dx * mt.vx![j]! + dy * mt.vy![j]!).toBeLessThan(0);
      vistos++;
    }
    expect(vistos).toBeGreaterThan(5);
  });
});
