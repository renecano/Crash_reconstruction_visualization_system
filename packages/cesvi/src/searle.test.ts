import { describe, expect, it } from "vitest";
import type { Expediente } from "./corpus";
import { contrasteSearle, distanciaDelMotociclista, velocidadPorProyeccion } from "./searle";

/** La proyección del motociclista (Searle), aparte (René, 2026-11-28, caso 5 de la demo). */
const caso5 =
  "La motocicleta fue proyectada hacia atrás y quedó tendida sobre el acotamiento de su sentido, a 9 m del punto de impacto; el motociclista quedó a 12 m del punto de impacto, sobre el mismo acotamiento.";
const e = {
  caso: { modalidades: ["frontal"] },
  vehiculos: [
    { id: "V1", clase: "camion_unitario" },
    { id: "V2", clase: "motocicleta" },
  ],
} as unknown as Expediente;

describe("la proyección del motociclista, con Searle", () => {
  it("lee los metros del motociclista, no los de la moto", () => {
    expect(distanciaDelMotociclista(caso5)).toBe(12);
    expect(distanciaDelMotociclista("La motocicleta quedó a 9 m del punto de impacto.")).toBeNull();
    expect(distanciaDelMotociclista(null)).toBeNull();
  });

  it("12 m dan de unos 35 a 58 km/h al contacto (μ 0.55–0.75, factor 0.8–1.0, desde 1 m)", () => {
    const { min, max } = velocidadPorProyeccion(12);
    // √(2·0.55·9.81·(12−0.55))/√(1+0.55²) = 9.74 m/s; √(2·0.75·9.81·(12−0.75))/0.8 = 16.09 m/s.
    expect(min).toBeCloseTo(35.1, 0);
    expect(max).toBeCloseTo(57.9, 0);
  });

  it("aparte: el texto con su fuente; si los rangos no se tocan, el aviso", () => {
    const dentro = contrasteSearle(
      e,
      [{ vehiculo: "V2", impacto: { p10: 40, p50: 45, p90: 50 } }],
      caso5,
    );
    expect(dentro).toMatchObject({
      vehiculo: "V2",
      distanciaM: 12,
      relacion: "cuadra",
      aviso: null,
    });
    expect(dentro!.texto).toMatch(
      /^Por la proyección del motociclista a 12 m: 35–58 km\/h al contacto \(fórmula de Searle, SAE 831622 y 930659;/,
    );
    expect(dentro!.texto).toMatch(/no cambia la cifra principal\.$/);
    const fuera = contrasteSearle(
      e,
      [{ vehiculo: "V2", impacto: { p10: 80, p50: 85, p90: 95 } }],
      caso5,
      () => "B · Italika",
    );
    expect(fuera!.relacion).toBe("no_cuadra");
    expect(fuera!.aviso).toMatch(
      /^No cuadra con la reconstrucción: B · Italika llega al choque entre 80–95 km\/h, fuera de 35–58 km\/h/,
    );
    expect(contrasteSearle(e, [], caso5)).toMatchObject({ relacion: null, aviso: null });
    expect(contrasteSearle({ ...e, vehiculos: [e.vehiculos[0]!] }, [], caso5)).toBeNull();
  });

  it("una reconstrucción mucho más ancha no «cuadra»: Searle la acota (René, 2026-11-28)", () => {
    // Caso 5: el camión de volteo (6,800 kg) y la Italika (99 kg); la moto queda entre 9 y 123 km/h.
    const conMasas = {
      ...e,
      vehiculos: [
        {
          id: "V1",
          clase: "camion_unitario",
          masa: { valor: 6800, unidad: "kg", fuente: "supuesto" },
        },
        { id: "V2", clase: "motocicleta", masa: { valor: 99, unidad: "kg", fuente: "supuesto" } },
      ],
    } as unknown as Expediente;
    const ancha = [{ vehiculo: "V2", impacto: { p10: 9, p50: 69, p90: 123 } }];
    const s = contrasteSearle(conMasas, ancha, caso5, () => "B · Italika")!;
    expect(s).toMatchObject({ relacion: "acota", aviso: null });
    expect(s.texto).toMatch(
      /^La reconstrucción sola deja a la moto entre 9 y 123 km\/h \(su choque casi no mueve al camión\); la proyección del motociclista a 12 m la acota a 35–58 km\/h \(Searle\)\. Fuente: fórmula de Searle/,
    );
    expect(s.texto).not.toMatch(/cuadra/);
    // Sin masas (o con masas parecidas) no se dice por qué: solo lo que se sabe.
    const sinMasas = contrasteSearle(e, ancha, caso5)!;
    expect(sinMasas.relacion).toBe("acota");
    expect(sinMasas.texto).toMatch(
      /^La reconstrucción sola deja a la moto entre 9 y 123 km\/h; la proyección/,
    );
    // Menos del doble de ancho: cuadra, sin el texto de «acota».
    const parecida = contrasteSearle(
      e,
      [{ vehiculo: "V2", impacto: { p10: 30, p50: 45, p90: 70 } }],
      caso5,
    )!;
    expect(parecida.relacion).toBe("cuadra");
    expect(parecida.texto).toMatch(/^Por la proyección del motociclista/);
  });
});
