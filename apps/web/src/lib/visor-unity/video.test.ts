import { describe, expect, it, vi } from "vitest";
import {
  lentaDelVideo,
  lentaPorOmision,
  rotuloDelCuadro,
  CodificadorAtorado,
  conCodificadores,
  conTope,
  TOPE_CODIFICADOR_MS,
  VideoNoDisponible,
  ALTO_VIDEO,
  CODIFICADORES,
  SIN_VIDEO,
  META_RAPIDO_MS,
  aTiempo,
  elegirModo,
  ANCHO_VIDEO,
  instantesDelVideo,
  CAMARA_LENTA_VIDEO,
  aceleradoDelVideo,
  rotuloAcelerado,
  rotuloLenta,
  lienzoDelVideo,
  modosDelVideo,
  estimarVideo,
  guardarMedida,
  medidaGuardada,
  tarjetaIntegrada,
  textoTarda,
  nombreDelVideo,
  puedeGrabarVideo,
  SUPERMUESTREO_VIDEO,
  textoFalta,
} from "./video";

describe("descargar el video del 3D (René, 2026-11-18, B7)", () => {
  it("un cuadro cada 1/30 s, de principio a fin, sin pasarse", () => {
    const t = instantesDelVideo(-2, 1);
    expect(t).toHaveLength(91);
    expect(t[0]).toBe(-2);
    expect(t.at(-1)).toBeCloseTo(1);
    expect(instantesDelVideo(0, 0.1)).toHaveLength(4);
    // Un intervalo vacío da un solo cuadro.
    expect(instantesDelVideo(3, 3)).toEqual([3]);
    // La cámara lenta del impacto: en la ventana, cada cuadro avanza la quinta parte.
    const l = instantesDelVideo(-1, 1, 30, CAMARA_LENTA_VIDEO);
    const enVentana = l.filter((t) => t >= -0.35 && t <= 0.8);
    expect(enVentana.length).toBeGreaterThanOrEqual(165); // ~1.13 s × 30 / 0.2
    expect(l.filter((t) => t < -0.35).length).toBe(Math.ceil(0.65 * 30));
    expect(l.at(-1)).toBeLessThanOrEqual(1 + 1e-9);
    expect(rotuloLenta(CAMARA_LENTA_VIDEO)).toBe("Cámara lenta ×5");
  });

  it("cuánto falta, en palabras", () => {
    expect(textoFalta(0, 300, 0)).toBe("Calculando cuánto falta…");
    expect(textoFalta(100, 300, 20_000)).toBe("Faltan 40 s");
    expect(textoFalta(30, 300, 15_000)).toBe("Faltan 2 min 15 s");
    expect(textoFalta(60, 120, 60_000)).toBe("Falta 1 min");
    expect(textoFalta(299, 300, 60_000)).toBe("Casi listo");
  });

  it("el nombre del archivo, sin acentos ni espacios", () => {
    expect(nombreDelVideo("AXA · A2010930", "Cinemática")).toBe(
      "croquis-axa-a2010930-cinematica.mp4",
    );
    expect(nombreDelVideo("", null)).toBe("croquis-caso.mp4");
  });

  it("sin WebCodecs (jsdom) dice que no puede", () => {
    expect(puedeGrabarVideo()).toBe(false);
  });
});

describe("el antialiasing del video (René, 2026-11-26)", () => {
  it("Unity dibuja al doble: 3840×2160 pixeles reales, con cualquier devicePixelRatio", () => {
    expect(SUPERMUESTREO_VIDEO).toBe(2);
    for (const dpr of [1, 1.25, 2]) {
      const l = lienzoDelVideo(dpr);
      expect(l.ancho * dpr).toBeCloseTo(ANCHO_VIDEO * 2, 6);
      expect(l.alto * dpr).toBeCloseTo(ALTO_VIDEO * 2, 6);
    }
    expect(lienzoDelVideo(0)).toEqual({ ancho: 3840, alto: 2160 });
  });
});

describe("el modo del video según la tarjeta (René, 2026-11-26: medido en la laptop de 8 GB)", () => {
  it("«Rápido» prueba alta y luego media; «Máxima», el doble en ultra solo con tarjeta dedicada", () => {
    const rapido = [
      { escala: 1, nivel: "alta" },
      { escala: 1, nivel: "media" },
    ];
    for (const r of [
      "ANGLE (Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11)",
      "ANGLE (AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)",
      "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)",
      null,
    ])
      for (const c of ["rapido", "maxima"] as const) expect(modosDelVideo(r, c)).toEqual(rapido);
    for (const r of [
      "ANGLE (NVIDIA, NVIDIA GeForce RTX 4070 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11)",
      "ANGLE (AMD, AMD Radeon RX 6700 XT Direct3D11 vs_5_0 ps_5_0, D3D11)",
      "ANGLE (Intel, Intel(R) Arc(TM) A770 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11)",
      "Apple M2",
    ]) {
      expect(modosDelVideo(r)).toEqual(rapido);
      expect(modosDelVideo(r, "maxima")).toEqual([
        { escala: 2, nivel: "ultra" },
        { escala: 1, nivel: "ultra" },
        { escala: 1, nivel: "alta" },
      ]);
    }
    expect(tarjetaIntegrada("Intel(R) Iris(R) Xe Graphics")).toBe(true);
  });

  it("dice cuánto tarda en minutos redondos", () => {
    expect(textoTarda(30_000)).toBe("Tarda menos de un minuto");
    expect(textoTarda(420_000)).toBe("Tarda ~7 min");
    expect(lienzoDelVideo(1, 1)).toEqual({ ancho: 1920, alto: 1080 });
  });

  it("elige con lo medido y la meta de 2 min, no por el nombre de la tarjeta", () => {
    const alta = { escala: 1, nivel: "alta" } as const;
    const media = { escala: 1, nivel: "media" } as const;
    const doble = { escala: 2, nivel: "ultra" } as const;
    // Mac M1, AXA con cámara lenta (397 cuadros, 2026-11-28): alta 371 ms no cabe en 2 min; media
    // 313 ms tampoco, pero es la más rápida.
    expect(aTiempo(371, 397)).toBe(false);
    expect(
      elegirModo(
        [
          { modo: alta, ms: 371 },
          { modo: media, ms: 313 },
        ],
        "rapido",
        397,
      )?.modo,
    ).toBe(media);
    // Un choque más corto: alta sí cabe y se queda con su MSAA.
    expect(aTiempo(371, 300)).toBe(true);
    expect(elegirModo([{ modo: alta, ms: 371 }], "rapido", 300)?.modo).toBe(alta);
    expect(META_RAPIDO_MS).toBe(120_000);
    // Máxima: el primero que termina en 10 min; al doble a 2.9 s por cuadro no (19 min), 1× alta sí.
    expect(elegirModo([{ modo: doble, ms: 1400 }], "maxima", 397)?.modo).toBe(doble);
    expect(
      elegirModo(
        [
          { modo: doble, ms: 2900 },
          { modo: alta, ms: 371 },
        ],
        "maxima",
        397,
      )?.modo,
    ).toBe(alta);
    expect(
      elegirModo(
        [
          { modo: doble, ms: Infinity },
          { modo: alta, ms: 968 },
        ],
        "maxima",
        397,
      )?.modo,
    ).toBe(alta);
    // Ninguno dibujó: nada (el video dice que no se pudo).
    expect(elegirModo([{ modo: alta, ms: Infinity }], "rapido", 397)).toBeNull();
  });

  it("si el codificador falla, reintenta por software antes de rendirse, con un mensaje claro", () => {
    expect(CODIFICADORES[0].aceleracion).toBe("no-preference");
    expect(CODIFICADORES.slice(1).every((c) => c.aceleracion === "prefer-software")).toBe(true);
    expect(SIN_VIDEO).not.toMatch(/error/i);
    expect(SIN_VIDEO).toContain("vuelve a intentarlo");
  });
  it("un codificador atorado (no falla, no responde) pasa al de software (tanda 13, 2026-11-28)", async () => {
    vi.useFakeTimers();
    try {
      const fallidas: { codificador: string; ms: number; error: string }[] = [];
      const usados: string[] = [];
      const video = conCodificadores(
        CODIFICADORES,
        (cfg) => {
          usados.push(cfg.aceleracion);
          // El de hardware entrega el primer cuadro y nunca responde: como la Intel UHD.
          return cfg.aceleracion === "no-preference"
            ? conTope(
                new Promise<string>(() => undefined),
                TOPE_CODIFICADOR_MS.cuadro,
                "cuadro 1 de 397",
              )
            : Promise.resolve("mp4");
        },
        fallidas,
      );
      await vi.advanceTimersByTimeAsync(TOPE_CODIFICADOR_MS.cuadro);
      await expect(video).resolves.toBe("mp4");
      expect(usados).toEqual(["no-preference", "prefer-software"]);
      expect(fallidas).toHaveLength(1);
      expect(fallidas[0]!.error).toBe("El codificador no respondió en 30 s (cuadro 1 de 397).");
      // El tope de cada paso es corto frente a la meta de «Rápido» (2 min): nunca una hora.
      expect(TOPE_CODIFICADOR_MS.cerrar).toBeLessThanOrEqual(120_000);
    } finally {
      vi.useRealTimers();
    }
  });

  it("cancelar o un 3D que no dibuja no prueban otro codificador; si todos fallan, el mensaje claro", async () => {
    const cancelar = new DOMException("Grabación cancelada", "AbortError");
    await expect(conCodificadores(CODIFICADORES, () => Promise.reject(cancelar), [])).rejects.toBe(
      cancelar,
    );
    const usados: string[] = [];
    const todos = conCodificadores(
      CODIFICADORES,
      (cfg) => {
        usados.push(cfg.aceleracion);
        return Promise.reject(new CodificadorAtorado("cerrar el archivo", 90_000));
      },
      [],
    );
    await expect(todos).rejects.toBeInstanceOf(VideoNoDisponible);
    await expect(todos).rejects.toThrow(SIN_VIDEO);
    expect(usados).toHaveLength(CODIFICADORES.length);
  });

  it("«Desde el inicio» acelera el trayecto lejano para que el video dure ~1 min (René, 2026-11-27)", () => {
    // El crucero con 3.8 km previos: ~700 s de trayecto, la reconstrucción desde −3 s hasta 4 s.
    const inicio = -703;
    const reconstruccion = -3;
    const fin = 4;
    const a = aceleradoDelVideo(inicio, reconstruccion, fin, CAMARA_LENTA_VIDEO)!;
    expect(a.hasta).toBe(reconstruccion - 8);
    const t = instantesDelVideo(inicio, fin, 30, CAMARA_LENTA_VIDEO, a);
    expect(t.length / 30).toBeLessThanOrEqual(60);
    expect(t.length / 30).toBeGreaterThan(30);
    // La llegada va a 1× y el impacto en cámara lenta, como siempre.
    const llegada = t.filter((x) => x >= a.hasta && x < -0.35);
    expect(llegada.length).toBeGreaterThanOrEqual(Math.floor((a.hasta * -1 - 0.35) * 30) - 1);
    expect(t.filter((x) => x >= -0.35 && x <= 0.8).length).toBeGreaterThan(160);
    expect(rotuloAcelerado(a)).toMatch(/^Trayecto ilustrativo · acelerado ×\d+$/);
    // Un trayecto corto no se acelera.
    expect(aceleradoDelVideo(-20, -3, 4, null)).toBeNull();
  });

  it("estima antes de empezar con lo que tardó cada cuadro la última vez", () => {
    expect(estimarVideo(450, null)).toBeNull();
    expect(estimarVideo(450, 120)).toBe(54_000);
    expect(textoTarda(estimarVideo(450, 120)!)).toBe("Tarda menos de un minuto");
    const m = {
      cuadros: 450,
      ms_total: 90_000,
      ms_unity: 80_000,
      ms_componer: 5_000,
      ms_codificar: 4_000,
      ms_cerrar: 1_000,
    };
    localStorage.removeItem("croquis.video.msPorCuadro.rapido");
    expect(medidaGuardada("rapido")).toBeNull();
    guardarMedida("rapido", m);
    expect(medidaGuardada("rapido")).toBe(200);
    expect(medidaGuardada("maxima")).toBeNull();
  });
});

describe("«Cámara lenta en el impacto», para cualquier cámara (René, 2026-11-29)", () => {
  it("encendida por omisión con la Automática y apagada con las demás", () => {
    expect(lentaPorOmision("automatica")).toBe(true);
    expect(lentaPorOmision("cinematica")).toBe(false);
    expect(lentaPorOmision("conductor:veh-a")).toBe(false);
    expect(lentaDelVideo(true)).toBe(CAMARA_LENTA_VIDEO);
    expect(lentaDelVideo(false)).toBeNull();
  });

  it("la estimación cambia con la casilla: con cámara lenta, más cuadros", () => {
    const sin = instantesDelVideo(-3, 4, 30, lentaDelVideo(false), null).length;
    const con = instantesDelVideo(-3, 4, 30, lentaDelVideo(true), null).length;
    expect(con).toBeGreaterThan(sin);
  });

  it("el letrero «Cámara lenta ×5» solo si está encendida", () => {
    expect(rotuloDelCuadro(0, lentaDelVideo(true), null)).toBe("Cámara lenta ×5");
    expect(rotuloDelCuadro(0, lentaDelVideo(false), null)).toBeNull();
    expect(rotuloDelCuadro(3, lentaDelVideo(true), null)).toBeNull();
  });
});
