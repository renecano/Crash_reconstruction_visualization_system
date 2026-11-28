/**
 * La proyección del motociclista (René, 2026-11-28): una estimación APARTE, para contrastar con la
 * reconstrucción, con la fórmula de Searle. No cambia la cifra principal.
 *
 * Searle (SAE 831622, 1983; SAE 930659, 1993): un cuerpo lanzado a velocidad v desde la altura h vuela,
 * cae y se desliza; para la distancia total s y la fricción cuerpo–suelo μ, v queda entre
 * √(2μg(s−μh)/(1+μ²)) y √(2μg(s−μh)). Searle 1993 aplica el mismo modelo a motociclistas. La velocidad
 * de la moto al contacto es la del lanzamiento dividida entre el factor de proyección (0.8 a 1.0,
 * supuesto; `docs/physics.md`, «Jinetes»). La fricción del cuerpo en asfalto, 0.55 a 0.75 (Searle,
 * `solver/croquis_solver/data/friction.json`, `data/SOURCES.md`).
 */
import { vehicleSpeedRangeFromThrow } from "@croquis/solver-ts";
import type { Expediente } from "./corpus";
import { metros } from "./formato";

/** Fricción cuerpo–asfalto (Searle 1983, `friction.json`: `cuerpo_peaton.asfalto`). */
export const MU_CUERPO_ASFALTO: readonly [number, number] = [0.55, 0.75];
/** m: la altura desde la que sale el motociclista, sentado en la moto (supuesto). */
export const ALTURA_MOTOCICLISTA_M = 1;
/** El factor de proyección: lo que conserva el motociclista de la velocidad de la moto (supuesto). */
export const FACTOR_PROYECCION: readonly [number, number] = [0.8, 1.0];

/** «El motociclista quedó a 12 m del punto de impacto»: los metros; null si la narración no los da. */
export function distanciaDelMotociclista(narracion: string | null | undefined): number | null {
  if (!narracion) return null;
  const m =
    /\b(?:motociclista|conductor\s+de\s+la\s+moto(?:cicleta)?|piloto\s+de\s+la\s+moto(?:cicleta)?)(?![\wáéíóúñ])[^.]*?\bqued[oó](?![\wáéíóúñ])[^.;]*?\ba\s+(?:unos\s+|aproximadamente\s+)?(\d{1,3}(?:[.,]\d+)?)\s*m(?:etros?)?\s+del?\s+(?:punto\s+de(?:l)?\s+(?:contacto|impacto)|(?:primer\s+)?(?:impacto|contacto|choque))/i.exec(
      narracion,
    );
  const n = m ? Number(m[1]!.replace(",", ".")) : NaN;
  return Number.isFinite(n) && n > 1 ? n : null;
}

/** La velocidad de la moto al contacto que da la proyección de Searle (km/h), con su rango. */
export function velocidadPorProyeccion(distanciaM: number): { min: number; max: number } {
  let min = Infinity;
  let max = 0;
  for (const mu of MU_CUERPO_ASFALTO) {
    const r = vehicleSpeedRangeFromThrow(distanciaM, mu, ALTURA_MOTOCICLISTA_M, FACTOR_PROYECCION);
    min = Math.min(min, r.vMin * 3.6);
    max = Math.max(max, r.vMax * 3.6);
  }
  return { min, max };
}

export interface ContrasteSearle {
  vehiculo: string;
  distanciaM: number;
  kmh: { min: number; max: number };
  /** La velocidad al contacto de la moto en la reconstrucción (km/h, mediana), si la hay. */
  reconstruccionKmh: number | null;
  /** null sin cifra de la reconstrucción; si no, si cae dentro del rango de Searle. */
  cuadra: boolean | null;
  texto: string;
  aviso: string | null;
}

/**
 * La estimación aparte para el caso: la moto del expediente y la distancia del motociclista que da la
 * narración. null si no hay moto o la narración no da esa distancia.
 */
export function contrasteSearle(
  e: Expediente,
  velocidades: readonly {
    vehiculo: string;
    impacto?: { p10?: number; p50?: number; p90?: number } | null;
  }[],
  narracion: string | null | undefined,
  nombre: (id: string) => string = (id) => id,
): ContrasteSearle | null {
  const moto = e.vehiculos.find((v) => v.clase === "motocicleta");
  const d = distanciaDelMotociclista(narracion);
  if (!moto || d === null) return null;
  const kmh = velocidadPorProyeccion(d);
  const imp = velocidades.find((v) => v.vehiculo === moto.id)?.impacto ?? null;
  const rec = imp?.p50 ?? null;
  // Se compara el rango de la reconstrucción (p10–p90 al contacto) con el de Searle: cuadra si se
  // tocan. Con la mediana sola, una reconstrucción que deja la moto muy abierta (9–123 km/h en el
  // caso 5) daba «no cuadra» aunque contiene todo el rango de Searle (René, 2026-11-28).
  const lo = imp?.p10 ?? rec;
  const hi = imp?.p90 ?? rec;
  const cuadra =
    lo === null || lo === undefined || hi === null || hi === undefined
      ? null
      : hi >= kmh.min - 1 && lo <= kmh.max + 1;
  const rango = `${Math.round(kmh.min)}–${Math.round(kmh.max)} km/h`;
  const recRango =
    lo !== null && lo !== undefined && hi !== null && hi !== undefined
      ? `${Math.round(lo)}–${Math.round(hi)} km/h`
      : null;
  const acota =
    cuadra && recRango && lo! < kmh.min - 1 && hi! > kmh.max + 1
      ? ` La reconstrucción deja a ${nombre(moto.id)} entre ${recRango} al contacto: la proyección lo acota.`
      : "";
  const texto =
    `Por la proyección del motociclista a ${metros(d, 0)}: ${rango} al contacto (fórmula de Searle, SAE 831622 y 930659; ` +
    `fricción del cuerpo en asfalto ${MU_CUERPO_ASFALTO[0]}–${MU_CUERPO_ASFALTO[1]}, Searle 1983; factor de proyección ` +
    `${FACTOR_PROYECCION[0]}–${FACTOR_PROYECCION[1]} y salida desde ${ALTURA_MOTOCICLISTA_M} m, supuestos). Es una estimación aparte, para contrastar: no cambia la cifra principal.${acota}`;
  const aviso =
    cuadra === false
      ? `No cuadra con la reconstrucción: ${nombre(moto.id)} llega al choque entre ${recRango}, fuera de ${rango}. Revisa la distancia del motociclista y las posiciones.`
      : null;
  return { vehiculo: moto.id, distanciaM: d, kmh, reconstruccionKmh: rec, cuadra, texto, aviso };
}
