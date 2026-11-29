#!/usr/bin/env node
/**
 * La revisión de producción después de publicar un build de Unity (René, 2026-11-28, paso 8). Revisa,
 * contra el sitio publicado:
 *
 *   1. manifiesto — `visor-unity/manifest.json` apunta al build esperado y sus cuatro archivos existen
 *      en Blob (solo HEAD: no baja nada).
 *   2. 3d — el 3D de AXA carga con el Unity publicado, y en cuánto tiempo.
 *   3. reposo_medido — el 3D recibe la versión «Reposo medido» (AXA: V2 termina a 3.9 m).
 *   4. camara_automatica — «Automática» está en la barra de cámara.
 *   5. etiquetas — un solo letrero de versión en el 3D (con su captura) y ninguna etiqueta del 2D encima
 *      de otra.
 *   6. video — «Descargar video» con el reposo medido activo da un MP4 de 1920 de ancho.
 *   7. cifras — AXA y los cinco ejemplos en el navegador contra `eval/results/cifras.json`, con la misma
 *      tolerancia que las tandas (±1 km/h: la precisión de los toques de la receta en el mapa).
 *
 *   node tools/verificar-produccion.mjs --huella db3ecf500908643f
 *   node tools/verificar-produccion.mjs --huella <h> [--url https://croquis-sage.vercel.app] [--canal chrome]
 *       [--solo manifiesto|3d|cifras] [--sin-3d] [--tope-video <min>]
 *
 *   --sin-3d       solo el 2D en la parte del navegador: no baja nada de Blob.
 *   --solo video   solo el 3D y el video (sin el manifiesto, las etiquetas ni las cifras).
 *   --sin-ventana  el navegador sin ventana. Por omisión va el Chrome instalado CON ventana, como la
 *                  tanda (2026-11-29: sin ventana, el Chromium de Playwright no entregó ningún cuadro del
 *                  3D al video: «El 3D no dibujó ningún cuadro»).
 *   --tope-video   minutos para el video (15 por omisión); en una laptop con tarjeta integrada, más.
 *
 * Baja el build de Unity de Vercel Blob una vez (unos 64 MB) para los puntos 2 a 6: no se corre en
 * cada cambio, solo después de publicar. Las capturas (llevan AXA) se quedan en la carpeta temporal del
 * sistema; al repositorio solo va el resumen, `eval/results/verif-produccion/verificar-<fecha>.json`.
 * Sale con 1 si algún punto falla.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (n, def = null) => {
  const i = process.argv.indexOf(`--${n}`);
  return i > 0 ? process.argv[i + 1] : def;
};
const URL_SITIO = (arg("url") ?? "https://croquis-sage.vercel.app").replace(/\/$/, "");
const HUELLA = arg("huella");
const SIN_VENTANA = process.argv.includes("--sin-ventana");
// El Chrome instalado, como la tanda (`demo-local.ps1 -Despues video-medicion`): el video necesita su
// codificador y un lienzo que se dibuje en pantalla.
const CANAL = arg("canal") ?? "chrome";
const SOLO = arg("solo");
const SIN_3D = process.argv.includes("--sin-3d");
const TOPE_VIDEO = arg("tope-video");
if (!HUELLA) {
  console.error("Falta --huella <huella del build esperado> (por ejemplo db3ecf500908643f).");
  process.exit(2);
}
const fecha = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const TMP = join(tmpdir(), `croquis-verificar-${fecha}`);
mkdirSync(TMP, { recursive: true });
const puntos = {};
const anotar = (k, ok, detalle) => (puntos[k] = { ok, detalle });
const corre = (k) => !SOLO || SOLO === k || (SOLO === "video" && k === "3d");

// 1. El manifiesto.
if (corre("manifiesto")) {
  try {
    const r = await fetch(`${URL_SITIO}/visor-unity/manifest.json`, { cache: "no-store" });
    const m = await r.json();
    const faltan = [];
    for (const k of ["loader", "data", "framework", "code"]) {
      // Como los pide la web (`puente.ts`): en la carpeta Build/ del build.
      const h = await fetch(`${m.base}${m.prefijo}Build/${m[k]}`, { method: "HEAD" });
      if (!h.ok) faltan.push(`${k} (${h.status})`);
    }
    anotar(
      "manifiesto",
      m.huella === HUELLA && !faltan.length,
      `huella ${m.huella}${m.huella === HUELLA ? "" : ` (se esperaba ${HUELLA})`}, puente ${m.puente}` +
        (faltan.length
          ? `; faltan en Blob: ${faltan.join(", ")}`
          : "; sus cuatro archivos están en Blob"),
    );
  } catch (e) {
    anotar("manifiesto", false, `no se pudo leer: ${e instanceof Error ? e.message : e}`);
  }
}

const playwright = (spec, env) =>
  spawnSync(
    "pnpm",
    [
      "--filter",
      "@croquis/web",
      "exec",
      "playwright",
      "test",
      "-c",
      "playwright.produccion.config.ts",
      spec,
      ...(SIN_VENTANA ? [] : ["--headed"]),
    ],
    {
      cwd: RAIZ,
      stdio: "inherit",
      shell: process.platform === "win32",
      env: {
        ...process.env,
        CROQUIS_URL: URL_SITIO,
        ...(CANAL ? { CROQUIS_CANAL: CANAL } : {}),
        ...env,
      },
    },
  );

// 2 a 6. El 3D, el reposo medido, la cámara, las etiquetas y el video.
if (corre("3d")) {
  const salida = join(TMP, "verificar-3d.json");
  // Aquí sí se baja de Blob: se prueba justo el build publicado (como `blob-transferencia.spec.ts`).
  playwright("e2e/verificar-produccion.spec.ts", {
    CROQUIS_VERIF: salida,
    ...(SIN_3D ? { CROQUIS_SIN_3D: "1" } : { CROQUIS_PERMITIR_BLOB: "1" }),
    ...(TOPE_VIDEO ? { CROQUIS_VIDEO_TOPE_MIN: TOPE_VIDEO } : {}),
    ...(SOLO === "video" ? { CROQUIS_SOLO_VIDEO: "1" } : {}),
  });
  const r = existsSync(salida) ? JSON.parse(readFileSync(salida, "utf8")).puntos : {};
  for (const k of SIN_3D
    ? ["etiquetas"]
    : SOLO === "video"
      ? ["3d", "video"]
      : ["3d", "reposo_medido", "camara_automatica", "etiquetas", "video"])
    puntos[k] = r[k] ?? { ok: false, detalle: "la prueba no llegó a este punto" };
}

// 7. Las cifras contra el índice.
if (corre("cifras")) {
  const salida = join(TMP, "ejemplos.json");
  playwright("e2e/ejemplos-ronda2.spec.ts", {
    CROQUIS_SALIDA: salida,
    CROQUIS_CAPTURAS: join(TMP, "capturas"),
    CROQUIS_UNITY: "",
  });
  const indice = JSON.parse(readFileSync(join(RAIZ, "eval/results/cifras.json"), "utf8")).cifras;
  const nav = existsSync(salida) ? JSON.parse(readFileSync(salida, "utf8")) : null;
  const rango = (t) => {
    const m = /(\d+)\D+?(\d+)\s*[–-]\s*(\d+)/.exec(t ?? "");
    return m ? { mejor: +m[1], p10: +m[2], p90: +m[3] } : null;
  };
  const filas = [];
  const comparar = (clave, texto) => {
    const c = indice[clave];
    const m = rango(texto);
    const max =
      c && m
        ? Math.max(...["mejor", "p10", "p90"].map((k) => Math.abs(m[k] - Math.round(c[k]))))
        : null;
    filas.push({
      clave,
      indice: c?.texto ?? null,
      navegador: texto ?? null,
      ok: max !== null && max <= 1,
    });
  };
  if (nav) {
    comparar("axa.v2", nav.axa);
    for (const [clave, ejemplo] of [
      ["ejemplos.crucero", "crucero-noche"],
      ["ejemplos.alcance", "alcance-deformacion"],
      ["ejemplos.carambola", "carambola-lluvia"],
      ["ejemplos.reversa", "reversa-pendiente"],
      ["ejemplos.poste", "poste-terraceria"],
    ]) {
      const e = nav.ejemplos?.find((x) => x.clave === ejemplo);
      comparar(clave, e ? `${e.cifra} (${e.rango})` : null);
    }
  }
  anotar(
    "cifras",
    filas.length === 6 && filas.every((f) => f.ok),
    filas.length
      ? filas
          .map(
            (f) =>
              `${f.ok ? "✓" : "✗"} ${f.clave}: ${f.navegador ?? "sin cifra"} (índice ${f.indice})`,
          )
          .join("; ")
      : "no se midieron (la prueba de los ejemplos no dejó su salida)",
  );
}

const resumen = {
  fecha: new Date().toISOString(),
  sitio: URL_SITIO,
  huella_esperada: HUELLA,
  puntos,
};
const dir = join(RAIZ, "eval/results/verif-produccion");
mkdirSync(dir, { recursive: true });
const archivo = join(dir, `verificar-${fecha}.json`);
writeFileSync(archivo, `${JSON.stringify(resumen, null, 1)}\n`);
console.log("\nRevisión de producción:");
for (const [k, p] of Object.entries(puntos))
  console.log(`  ${p.ok ? "ok   " : "FALLA"} ${k}: ${p.detalle}`);
console.log(`\nResumen: ${archivo}`);
process.exit(Object.values(puntos).every((p) => p.ok) ? 0 : 1);
