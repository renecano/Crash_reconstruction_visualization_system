import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { ALL_FORMATS, BufferSource, Input } from "mediabunny";
import { expect, test } from "./base";
import { irAPaso } from "./ayuda-recorrido";
import { recibidosDelPuente } from "./visor-unity-ayuda";

/**
 * La revisión de producción después de publicar un build (René, 2026-11-28, paso 8): las etiquetas del
 * 2D pericial sin encimarse; el 3D de AXA con el Unity publicado y en cuánto carga, el «Reposo medido»
 * encima, «Automática» en la barra de cámara, un solo letrero de versión y «Descargar video» con el
 * reposo medido activo. La corre `tools/verificar-produccion.mjs`, que además revisa el manifiesto y
 * las cifras de AXA y de los cinco ejemplos contra el índice. Con el 3D baja el build de Unity de
 * Vercel Blob (unos 64 MB): solo se corre a mano, después de publicar. `CROQUIS_SIN_3D=1` revisa solo
 * el 2D (no baja nada de Blob).
 *
 *   CROQUIS_URL=https://croquis-sage.vercel.app CROQUIS_VERIF=<salida.json> CROQUIS_PERMITIR_BLOB=1 \
 *     pnpm exec playwright test -c playwright.produccion.config.ts e2e/verificar-produccion.spec.ts
 */
const SALIDA = process.env.CROQUIS_VERIF;
const TOPE_VIDEO_MIN = Number(process.env.CROQUIS_VIDEO_TOPE_MIN ?? 15);
const SIN_3D = process.env.CROQUIS_SIN_3D === "1";
/** Solo el 3D y el video (`verificar-produccion.mjs --solo video`). */
const SOLO_VIDEO = process.env.CROQUIS_SOLO_VIDEO === "1";

type Punto = { ok: boolean; detalle: string };
const puntos: Record<string, Punto> = {};
const anotar = (clave: string, ok: boolean, detalle: string) => {
  puntos[clave] = { ok, detalle };
  if (SALIDA) {
    mkdirSync(dirname(SALIDA), { recursive: true });
    writeFileSync(SALIDA, JSON.stringify({ fecha: new Date().toISOString(), puntos }, null, 1));
  }
};

test.use({
  viewport: { width: 1600, height: 900 },
  ...(process.env.CROQUIS_CANAL ? { channel: process.env.CROQUIS_CANAL } : {}),
});

test("producción: el 2D, el 3D, el reposo medido, la cámara automática y el video", async ({
  page,
}) => {
  test.setTimeout((TOPE_VIDEO_MIN + 12) * 60_000);
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__croquisVisorUnity = true;
    try {
      localStorage.setItem("croquis.2d", "pericial");
    } catch {
      /* sin almacenamiento: el 2D por omisión */
    }
  });
  await page.goto("/cesvi");
  await page.getByTestId("ir-axa").click();
  await expect(page.getByTestId("recorrido-caso")).toBeVisible({ timeout: 60_000 });
  await irAPaso(page, 4);
  await page.getByTestId("reconstruir").click();
  await expect(page.getByTestId("cifra-reconstruccion")).toBeVisible({ timeout: 240_000 });

  // Lo que el 3D avisa en la consola del video (el codificador, el cuadro que no llega).
  const consola: string[] = [];
  page.on("console", (m) => {
    if (/video|codific|encod|webgl|unity/i.test(m.text()))
      consola.push(`${m.type()}: ${m.text().slice(0, 240)}`);
  });

  // 1. Las etiquetas del 2D pericial: ninguna encima de otra (casos 3 y 4 del ensayo, #440).
  if (!SOLO_VIDEO) await page.getByTestId("vista-maqueta").click();
  if (!SOLO_VIDEO) {
    await expect(page.getByTestId("croquis-pericial")).toBeVisible({ timeout: 60_000 });
    await expect
      .poll(() => page.locator("[data-etiqueta]").count(), { timeout: 30_000 })
      .toBeGreaterThan(0);
  }
  const cajas = await page.locator("[data-etiqueta]").evaluateAll((els) =>
    els.map((e) => {
      const r = (e as SVGGraphicsElement).getBoundingClientRect();
      return {
        t: e.getAttribute("data-etiqueta"),
        x0: r.left,
        y0: r.top,
        x1: r.right,
        y1: r.bottom,
      };
    }),
  );
  const encimadas: string[] = [];
  for (let i = 0; i < cajas.length; i++)
    for (let j = i + 1; j < cajas.length; j++) {
      const a = cajas[i]!;
      const b = cajas[j]!;
      if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) encimadas.push(`${a.t}/${b.t}`);
    }
  const en2d = `en el 2D, ${cajas.length} etiquetas${encimadas.length ? `, encimadas: ${encimadas.join(", ")}` : ", ninguna encimada"}`;
  if (SIN_3D) {
    anotar("etiquetas", encimadas.length === 0, `${en2d} (sin el 3D)`);
    return;
  }

  // 2. El 3D carga, y en cuánto.
  const t0 = Date.now();
  await page.getByTestId("vista-3d").click();
  const visor = page.getByTestId("visor-unity");
  const listo = await expect(visor)
    .toHaveAttribute("data-fase", "listo", { timeout: 300_000 })
    .then(() => true)
    .catch(() => false);
  const s3d = Math.round((Date.now() - t0) / 100) / 10;
  anotar(
    "3d",
    listo,
    listo
      ? `cargó en ${s3d} s`
      : `no cargó en 300 s (fase: ${await visor.getAttribute("data-fase")})`,
  );
  if (!listo) {
    anotar("etiquetas", false, `${en2d}; el 3D no cargó`);
    return;
  }
  await page.waitForTimeout(6000);

  // 3. El «Reposo medido» encima (AXA: V2 termina a 3.9 m de su reposo) y un solo letrero de versión:
  // Unity lo dibuja dentro del lienzo, así que se revisa que vaya una sola versión (en el ensayo de la
  // demo salían tres «Versión declarada» encimados) y se guarda la captura.
  const cargas = (await recibidosDelPuente(page)).filter((m) => m.metodo === "cargarCaso");
  const ultimo = cargas.length
    ? ((
        JSON.parse(String((cargas.at(-1)!.datos as { json: string }).json)) as {
          fantasma?: { etiqueta: string };
        }
      ).fantasma ?? null)
    : null;
  anotar(
    "reposo_medido",
    ultimo?.etiqueta === "Reposo medido",
    ultimo ? `el 3D recibe la versión «${ultimo.etiqueta}»` : "el 3D no recibe ninguna versión",
  );
  const captura = SALIDA ? SALIDA.replace(/\.json$/, "-3d.jpg") : null;
  if (captura) await visor.screenshot({ path: captura });
  anotar(
    "etiquetas",
    encimadas.length === 0,
    `${ultimo ? 1 : 0} letrero de versión en el 3D (revisa la captura${captura ? `: ${captura}` : ""}); ${en2d}`,
  );

  // 4. «Automática» en la barra de cámara.
  const automatica = page.getByTestId("camara-automatica").first();
  const hayAutomatica = await automatica.isVisible().catch(() => false);
  anotar(
    "camara_automatica",
    hayAutomatica,
    hayAutomatica
      ? `«${(await automatica.innerText()).trim()}» en la barra`
      : "no está en la barra",
  );

  // 5. «Descargar video» con el reposo medido activo: «Rápido», cámara automática.
  const boton = page.getByTestId("descargar-video");
  if (!(await boton.isVisible().catch(() => false))) {
    anotar("video", false, "«Descargar video» no aparece con el reposo medido activo");
    return;
  }
  await boton.click();
  await page.getByTestId("video-camara").selectOption("automatica");
  await page.getByTestId("video-calidad-rapido").check();
  const tv = Date.now();
  const descargaP = page.waitForEvent("download", { timeout: TOPE_VIDEO_MIN * 60_000 });
  await page.getByTestId("video-grabar").click();
  const avance = async () => {
    const barra = page.getByRole("progressbar", { name: "Avance del video" });
    const hechos = await barra.getAttribute("aria-valuenow", { timeout: 1000 }).catch(() => null);
    const total = await barra.getAttribute("aria-valuemax", { timeout: 1000 }).catch(() => null);
    return hechos && total ? `${hechos} de ${total} cuadros` : "sin barra de avance";
  };
  let terminado = false;
  let ultimoAvance = "sin barra de avance";
  // Un aviso que no es «Listo» sin la grabación en curso: el video ya no va a salir (no se espera el tope).
  const fallo = (async (): Promise<string | null> => {
    let ultimoLog = Date.now();
    while (!terminado) {
      const s = page.getByTestId("video-seguir");
      if (await s.isVisible().catch(() => false)) await s.click().catch(() => undefined);
      const grabando = await page
        .getByTestId("grabando-video")
        .isVisible()
        .catch(() => false);
      if (grabando) ultimoAvance = await avance();
      const aviso = await page
        .getByTestId("aviso-video")
        .innerText({ timeout: 500 })
        .catch(() => "");
      if (!grabando && aviso && !/^Listo/.test(aviso)) return aviso;
      if (Date.now() - ultimoLog >= 60_000) {
        ultimoLog = Date.now();
        console.log(`[video] ${Math.round((Date.now() - tv) / 1000)} s · ${ultimoAvance}`);
      }
      await page.waitForTimeout(1000).catch(() => undefined);
    }
    return null;
  })();
  const deConsola = () => (consola.length ? ` · consola: ${consola.slice(-6).join(" | ")}` : "");
  try {
    const r = await Promise.race([
      descargaP.then((d) => ({ d })),
      fallo.then((aviso) => ({ aviso })),
    ]);
    if ("aviso" in r) {
      terminado = true;
      descargaP.catch(() => undefined);
      anotar(
        "video",
        false,
        `no salió a los ${Math.round((Date.now() - tv) / 1000)} s: iba en ${ultimoAvance} (aviso: ${r.aviso})${deConsola()}`,
      );
      return;
    }
    const descarga = r.d;
    terminado = true;
    await fallo;
    const bytes = readFileSync((await descarga.path())!);
    const entrada = new Input({
      formats: ALL_FORMATS,
      source: new BufferSource(
        bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
      ),
    });
    const pista = await entrada.getPrimaryVideoTrack();
    const dur = Math.round((await entrada.computeDuration()) * 10) / 10;
    anotar(
      "video",
      pista?.displayWidth === 1920 && dur > 1,
      `${Math.round((Date.now() - tv) / 1000)} s; ${pista?.displayWidth}×${pista?.displayHeight}, ${dur} s de video, ${Math.round(bytes.length / 1e5) / 10} MB`,
    );
  } catch {
    terminado = true;
    await fallo;
    anotar(
      "video",
      false,
      `no se descargó en ${TOPE_VIDEO_MIN} min: iba en ${ultimoAvance}${deConsola()}`,
    );
  }
});
