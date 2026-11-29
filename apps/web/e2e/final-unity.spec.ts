import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { type Page } from "@playwright/test";
import { expect, test } from "./base";
import { irAPaso } from "./ayuda-recorrido";
import { colocarComoPerito, conLaEscenaNueva } from "./recetas-perito";
import { recibidosDelPuente } from "./visor-unity-ayuda";

/**
 * La tanda final (René, 2026-11-26), con el Unity real del build nuevo: lo que se valida en la RTX y
 * no en CI. No lleva @flujo: necesita GPU y el build.
 *
 * - **¿Y si…?** en 3D: el crucero con el Jetta 40 km/h más rápido, la hipótesis translúcida encima.
 * - **Daños:** el alcance (la deformación C1–C6 medida), de cerca en los dos vehículos.
 * - **Entorno y satélite:** el alcance en la MEX 57 (carretera, desierto) con el entorno de Unity y
 *   con la foto satelital de piso.
 * - **Presentar** con el Unity real: la carambola.
 *
 * Solo ejemplos públicos: nada de AXA (sus fotos nunca se suben). Capturas en
 * `docs/cesvi/ronda-4/evidencia/final/` y lo medido en `eval/results/final/unity.json`.
 *
 *   CROQUIS_URL=<demo local> pnpm exec playwright test -c playwright.produccion.config.ts e2e/final-unity.spec.ts
 */
const RAIZ = resolve(__dirname, "../../..");
const CAPTURAS = resolve(
  RAIZ,
  process.env.CROQUIS_CAPTURAS ?? "docs/cesvi/ronda-4/evidencia/final",
);
const SALIDA = resolve(RAIZ, process.env.CROQUIS_SALIDA ?? "eval/results/final/unity.json");
const filas: Record<string, unknown>[] = [];

test.use({
  actionTimeout: 20_000,
  viewport: { width: 1920, height: 1080 },
  locale: "es-MX",
  ...(process.env.CROQUIS_CANAL ? { channel: process.env.CROQUIS_CANAL } : {}),
});

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>).__croquisVisorUnity = true;
  });
  await conLaEscenaNueva(page);
});

test.afterAll(() => {
  mkdirSync(join(SALIDA, ".."), { recursive: true });
  writeFileSync(SALIDA, `${JSON.stringify({ fecha: new Date().toISOString(), filas }, null, 2)}\n`);
});

const foto = async (page: Page, nombre: string) => {
  mkdirSync(CAPTURAS, { recursive: true });
  await page.screenshot({ path: join(CAPTURAS, `${nombre}.jpg`), type: "jpeg", quality: 85 });
};

/**
 * Que cada prueba verifique lo que dice su nombre (René, 2026-11-29: la de los motociclistas de la t14
 * pasó con «no cuadra» y sin piloto en el 3D). La cifra, sin «no cuadra»; el caso que recibe Unity, del
 * puente (`cargarCaso`, el mismo JSON que lee el visor).
 */
async function sinNoCuadra(page: Page) {
  const texto = (await page.getByTestId("cifra-reconstruccion").innerText()).replace(/\s+/g, " ");
  expect(texto, "la reconstrucción no debe decir «no cuadra»").not.toMatch(/no cuadra/i);
  return texto;
}
type CasoEnUnity = {
  escena: { personas?: { id: string; rol?: { valor?: string }; posicion_final?: unknown }[] };
  resultado: {
    personas?: { id: string; rol?: string; vehiculo_id?: string; fases?: { fase: string }[] }[];
    vehiculos?: { id: string; clase?: string }[];
  };
  escenario?: { entorno?: { paisaje?: string } };
  fantasma?: { etiqueta?: string } | null;
};
async function casoEnUnity(page: Page): Promise<CasoEnUnity | null> {
  const c = (await recibidosDelPuente(page)).filter((m) => m.metodo === "cargarCaso").at(-1);
  return c ? (JSON.parse(String((c.datos as { json: string }).json)) as CasoEnUnity) : null;
}

/**
 * Lo que La escena tiene a la vista (René, 2026-11-29: el caso 7 de la t15 agotó 15 min sin decir qué
 * pedía): la pregunta y los botones visibles, para fallar con un mensaje claro.
 */
async function estadoDeLaEscena(page: Page): Promise<string> {
  const pregunta = await page
    .getByTestId("escena-pregunta")
    .innerText({ timeout: 1000 })
    .catch(() => "");
  const botones = await page
    .locator("[data-testid]:visible")
    .evaluateAll((els) =>
      els
        .filter((e) => e.tagName === "BUTTON" || e.getAttribute("role") === "button")
        .map((e) => e.getAttribute("data-testid"))
        .filter((t): t is string => !!t)
        .slice(0, 40),
    )
    .catch(() => [] as string[]);
  return `pregunta: «${pregunta.replace(/\s+/g, " ").slice(0, 160)}»; botones: ${botones.join(", ")}`;
}

/** El ejemplo armado como perito y reconstruido; devuelve en cuántos segundos. */
async function reconstruido(page: Page, clave: string) {
  await page.goto("/cesvi");
  await page.getByTestId("ir-caso-nuevo").click();
  await irAPaso(page, 2);
  await page.locator(`[data-ejemplo="${clave}"]`).click();
  await page.getByTestId("leer-narracion").click();
  await expect(page.getByTestId("escena")).toBeVisible({ timeout: 60_000 });
  await irAPaso(page, 3);
  const notas: string[] = [];
  expect(await colocarComoPerito(page, clave, notas), notas.join(" ")).toBe(true);
  await irAPaso(page, 4);
  const t0 = Date.now();
  await page.getByTestId("reconstruir").click();
  await expect(page.getByTestId("cifra-reconstruccion")).toBeVisible({ timeout: 240_000 });
  await sinNoCuadra(page);
  return (Date.now() - t0) / 1000;
}

/** El 3D de Unity a la vista y listo; con qué tarjeta corrió. */
async function en3d(page: Page) {
  await page.getByTestId("vista-3d").click();
  const visor = page.getByTestId("visor-unity");
  await expect(visor).toHaveAttribute("data-fase", "listo", { timeout: 240_000 });
  await page.waitForTimeout(3000);
  return page
    .evaluate(() => {
      const gl = document.createElement("canvas").getContext("webgl2");
      const ext = gl?.getExtension("WEBGL_debug_renderer_info");
      return ext && gl ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : null;
    })
    .catch(() => null);
}

test("¿Y si…? en el 3D: la hipótesis translúcida encima de la reconstrucción", async ({ page }) => {
  test.setTimeout(600_000);
  const s = await reconstruido(page, "crucero-noche");
  await page.getByTestId("abrir-ysi").click();
  const campo = page.getByTestId("ysi-kmh-V1");
  const kmh = Number(await campo.inputValue()) + 40;
  await campo.fill(String(kmh));
  await page.getByTestId("ysi-simular").click();
  await expect(page.getByTestId("ysi-aviso")).toBeVisible({ timeout: 60_000 });
  const gpu = await en3d(page);
  // Unity recibe la hipótesis como fantasma encima de la reconstrucción.
  await expect
    .poll(async () => (await casoEnUnity(page))?.fantasma?.etiqueta ?? null, { timeout: 60_000 })
    .toMatch(/¿y si/i);
  await foto(page, "ysi-3d");
  await page.getByTestId("ysi-ocultar").click();
  await expect
    .poll(async () => (await casoEnUnity(page))?.fantasma?.etiqueta ?? "", { timeout: 60_000 })
    .not.toMatch(/¿y si/i);
  await page.waitForTimeout(1500);
  await foto(page, "ysi-3d-sin");
  filas.push({ prueba: "ysi", segundos_reconstruir: s, kmh, gpu });
});

test("daños y entorno: el alcance en la MEX 57, de cerca y con la foto satelital", async ({
  page,
}) => {
  test.setTimeout(600_000);
  const s = await reconstruido(page, "alcance-deformacion");
  const gpu = await en3d(page);
  // El daño medido (C1–C6) llega a Unity como perfil del solver.
  const conDano = JSON.stringify(await casoEnUnity(page));
  expect(conDano, "el perfil de daño debe llegar a Unity").toMatch(/"perfil_m":\[\s*-?\d/);
  await foto(page, "entorno-alcance");
  // La cámara del daño de cada vehículo (guion de la demo): el menú de cada uno se llama por su id en
  // la escena (`camaras-de-veh-a`), no por la letra del expediente (René, 2026-11-29: la prueba buscaba
  // `camaras-de-V1`, no lo encontraba y no fallaba).
  const menus = page.locator('[data-testid^="camaras-de-"]');
  await expect(menus.first()).toBeVisible({ timeout: 30_000 });
  const ids = await menus.evaluateAll((els) => els.map((e) => e.getAttribute("data-testid")!));
  expect(ids.length, "un menú de cámaras por vehículo").toBeGreaterThanOrEqual(2);
  for (const id of ids) {
    await page.getByTestId(id).click();
    const dano = page.locator('[role="menu"] [role="menuitemradio"][title^="El daño de"]');
    await expect(dano, `la cámara del daño en ${id}`).toHaveCount(1, { timeout: 10_000 });
    await dano.click();
    await page.waitForTimeout(2500);
    await foto(page, `danos-alcance-${id.replace("camaras-de-", "")}`);
  }
  await page.getByTestId("mapa-real").click();
  const satelital = page.getByTestId("foto-satelital");
  await expect(satelital).toBeVisible({ timeout: 30_000 });
  await satelital.click();
  // La foto satelital llega a Unity como piso.
  await expect
    .poll(
      async () =>
        (await recibidosDelPuente(page)).some(
          (m) => m.metodo === "piso" && /^data:image\//.test(String(m.datos.imagen ?? "")),
        ),
      { timeout: 60_000 },
    )
    .toBe(true);
  await page.waitForTimeout(3000);
  await foto(page, "satelite-alcance");
  filas.push({ prueba: "danos-entorno-satelite", segundos_reconstruir: s, gpu });
});

test("Presentar con el Unity real: la carambola", async ({ page }) => {
  test.setTimeout(600_000);
  const s = await reconstruido(page, "carambola-lluvia");
  const gpu = await en3d(page);
  // Presentar se abre con su botón; `presentar-caso` es la vista que aparece (como en cesvi.spec).
  await page.getByTestId("modo-presentar").click();
  await expect(page.getByTestId("presentar-caso")).toBeVisible({ timeout: 30_000 });
  // Presentar con el Unity real: Unity esconde su leyenda (la pone la web).
  await expect
    .poll(
      async () =>
        (await recibidosDelPuente(page)).filter((m) => m.metodo === "leyenda").at(-1)?.datos
          .visible,
      { timeout: 30_000 },
    )
    .toBe(false);
  await page.waitForTimeout(4000);
  await foto(page, "presentar-1");
  for (let k = 2; k <= 4; k++) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(3000);
    await foto(page, `presentar-${k}`);
  }
  filas.push({ prueba: "presentar", segundos_reconstruir: s, gpu });
});

/**
 * El paisaje árido de punta a punta (René, 2026-11-26): un caso nuevo narrado en la carretera a Bahía
 * de Kino (Sonora), con las calles y la cobertura de OpenStreetMap en vivo. La lectura va grabada
 * (`data/cesvi/grabaciones/pruebas/arida-bahia-kino.json`): no gasta API.
 */
test("paisaje árido: un caso nuevo en la carretera a Bahía de Kino", async ({ page }) => {
  test.setTimeout(600_000);
  const lista = JSON.parse(
    readFileSync(resolve(RAIZ, "data/cesvi/pruebas/narraciones.json"), "utf8"),
  ) as {
    ejemplos: { narracion: string; grabacion: string; lugar: { lat: number; lon: number } }[];
  };
  const caso = lista.ejemplos[0]!;
  const grabada = JSON.parse(
    readFileSync(resolve(RAIZ, "data/cesvi/grabaciones", caso.grabacion), "utf8"),
  ) as { salida: unknown };
  await page.route("**/api/cesvi/escena", (r) =>
    r.fulfill({
      contentType: "application/json",
      body: JSON.stringify({ metodo: "claude", salida: grabada.salida }),
    }),
  );
  await page.goto("/cesvi");
  await page.getByTestId("ir-caso-nuevo").click();
  await irAPaso(page, 2);
  await page.getByTestId("narracion").fill(caso.narracion);
  await page.getByTestId("leer-narracion").click();
  await expect(page.getByTestId("escena")).toBeVisible({ timeout: 60_000 });
  await irAPaso(page, 3);
  const lista3 = page.getByTestId("lista-escena");
  await expect(lista3).toBeVisible({ timeout: 60_000 });
  const guia = page.getByTestId("cerrar-guia");
  if (await guia.isVisible().catch(() => false)) await guia.click();
  // El lugar por sus coordenadas, y el choque donde queda el mapa.
  const marcar = page.getByTestId("marcar-choque-1");
  if (await marcar.count()) {
    await marcar.click();
    await page.getByTestId("escena-buscar").fill(`${caso.lugar.lat}, ${caso.lugar.lon}`);
    await page.getByTestId("escena-buscar").press("Enter");
    const opcion = page.getByTestId("opcion-lugar").first();
    if (await opcion.isVisible({ timeout: 10_000 }).catch(() => false)) await opcion.click();
    const mapa = page.getByTestId("mapa-facil");
    await expect(mapa).toHaveAttribute("data-listo", "si", { timeout: 60_000 });
    await page.waitForTimeout(2000);
    const caja = (await mapa.boundingBox())!;
    await mapa.click({ position: { x: caja.width / 2, y: caja.height / 2 } });
    const asi = page.getByTestId("choque-asi");
    if (await asi.isVisible({ timeout: 3000 }).catch(() => false)) await asi.click();
  }
  // Lo que propone La escena, aceptado; dónde quedaron, junto al choque.
  for (let k = 0; k < 12; k++) {
    await expect(lista3).toBeVisible({ timeout: 30_000 });
    const confirmar = page.locator('[data-testid^="confirmar-"]').first();
    if (await confirmar.count()) {
      await confirmar.click();
      continue;
    }
    const final = page.locator('[data-testid^="marcar-final-"]').first();
    if (!(await final.count())) break;
    await final.click();
    await page.getByTestId("final-junto").click();
    await page.getByTestId("listo-final").click();
  }
  await irAPaso(page, 4);
  await page.getByTestId("reconstruir").click();
  await expect(page.getByTestId("cifra-reconstruccion")).toBeVisible({ timeout: 240_000 });
  await sinNoCuadra(page);
  await foto(page, "arida-sonora-reconstruccion");
  if (process.env.CROQUIS_SIN_3D === "1") return;
  const gpu = await en3d(page);
  expect((await casoEnUnity(page))?.escenario?.entorno?.paisaje, "el paisaje árido en Unity").toBe(
    "arido",
  );
  await foto(page, "arida-sonora-3d");
  filas.push({ prueba: "arida-sonora", gpu });
});

/**
 * Los motociclistas de la demo (René, 2026-11-28, t13): los casos 5 (camión contra moto en la carretera
 * a Temascaltepec) y 7 (moto contra auto en el centro de Toluca, con la velocidad medida por cámara) de
 * `docs/ronda-final/casos-para-presentar.txt`, con el build a288a754 (#424: el motociclista sale de su
 * moto en un arco, cae, rueda y se desliza hasta donde quedó). La lectura va grabada
 * (`data/cesvi/grabaciones/presentar/`): no gasta API. El lugar, como lo encuentra Croquis; los
 * reposos, como los dice la narración si La escena los ofrece.
 */
for (const n of [5, 7])
  test(`motociclista: el caso ${n} de la demo, de punta a punta con el Unity real`, async ({
    page,
  }) => {
    test.setTimeout(900_000);
    const grabada = JSON.parse(
      readFileSync(resolve(RAIZ, `data/cesvi/grabaciones/presentar/caso${n}.json`), "utf8"),
    ) as { narracion: string; salida: unknown };
    await page.route("**/api/cesvi/escena", (r) =>
      r.fulfill({
        contentType: "application/json",
        body: JSON.stringify({ metodo: "claude", salida: grabada.salida }),
      }),
    );
    const fila: Record<string, unknown> = { prueba: `motociclista-caso${n}` };
    await page.goto("/cesvi");
    await page.getByTestId("ir-caso-nuevo").click();
    await irAPaso(page, 2);
    await page.getByTestId("narracion").fill(grabada.narracion);
    await page.getByTestId("leer-narracion").click();
    await expect(page.getByTestId("escena")).toBeVisible({ timeout: 60_000 });
    await irAPaso(page, 3);
    // La escena, como un perito que confirma el lugar y el choque que propone Croquis, acepta las
    // flechas propuestas y los reposos que dice la narración: en la lista o con las preguntas guiadas
    // (René, 2026-11-29: la escena abre con una o con otras según llegan el lugar y las calles).
    const lista = page.getByTestId("lista-escena");
    const pasos: string[] = [];
    const t0 = Date.now();
    let quieto = 0;
    /** Lo hecho en esta vuelta; si se repite igual o no hay nada que contestar, la prueba falla ya. */
    const hice = async (paso: string) => {
      const repetido = pasos.slice(-3).every((x) => x.replace(/ @\d+s$/, "") === paso);
      pasos.push(`${paso} @${Math.round((Date.now() - t0) / 1000)}s`);
      quieto = 0;
      if (pasos.length > 3 && repetido)
        throw new Error(
          `La escena no avanza: «${paso}» cuatro veces seguidas. ${await estadoDeLaEscena(page)}. Pasos: ${pasos.join(" · ")}`,
        );
    };
    for (let k = 0; k < 60; k++) {
      if (
        await page
          .getByTestId("avance-ver-reconstruccion")
          .isEnabled()
          .catch(() => false)
      )
        break;
      if (
        await page
          .getByTestId("lista-ver-reconstruccion")
          .isEnabled()
          .catch(() => false)
      )
        break;
      const guia = page.getByTestId("cerrar-guia");
      if (await guia.isVisible().catch(() => false)) await guia.click();
      const si = page.getByTestId("lugar-si");
      if (await si.isVisible().catch(() => false)) {
        fila.lugar = (
          await page
            .getByTestId("lugar-encontrado")
            .innerText({ timeout: 3000 })
            .catch(() => "")
        ).replace(/\s+/g, " ");
        await hice("lugar-si");
        await si.click();
        continue;
      }
      const acepta = page.getByTestId("aceptar-choque");
      if (await acepta.isVisible().catch(() => false)) {
        await hice("aceptar-choque");
        await acepta.click();
        continue;
      }
      if (await lista.isVisible().catch(() => false)) {
        const confirmar = page.locator('[data-testid^="confirmar-"]').first();
        if (await confirmar.isVisible().catch(() => false)) {
          await hice(String(await confirmar.getAttribute("data-testid")));
          await confirmar.click();
          continue;
        }
        const marcar = page.locator('[data-testid^="marcar-"]').first();
        if (await marcar.isVisible().catch(() => false)) {
          await hice(String(await marcar.getAttribute("data-testid")));
          await marcar.click();
          continue;
        }
      }
      const flecha = page.locator('[data-testid^="opcion-flecha-"][data-propuesta="si"]').first();
      if (await flecha.isVisible().catch(() => false)) {
        await hice(`flecha: ${(await flecha.innerText()).replace(/\s+/g, " ").slice(0, 60)}`);
        await flecha.click();
        continue;
      }
      const narrada = page.getByTestId("final-narracion");
      if (await narrada.isVisible().catch(() => false)) {
        await hice("reposo narrado");
        await narrada.click();
        await page.getByTestId("listo-final").click();
        continue;
      }
      let hecho = false;
      for (const b of ["golpe-nose", "otros-no", "paso-listo", "terreno-liso"]) {
        const x = page.getByTestId(b);
        if (await x.isVisible().catch(() => false)) {
          await hice(b);
          await x.click();
          hecho = true;
          break;
        }
      }
      if (!hecho) {
        // 30 s sin nada que esta prueba sepa contestar: se dice qué pide La escena.
        if (++quieto >= 20)
          throw new Error(
            `La escena pide algo que la prueba no contesta. ${await estadoDeLaEscena(page)}. Pasos: ${pasos.join(" · ")}`,
          );
        await page.waitForTimeout(1500);
      }
    }
    fila.pasos = pasos;
    if (
      !(await page
        .getByTestId("avance-ver-reconstruccion")
        .or(page.getByTestId("lista-ver-reconstruccion"))
        .first()
        .isEnabled()
        .catch(() => false))
    )
      throw new Error(
        `La escena no quedó lista en 60 vueltas. ${await estadoDeLaEscena(page)}. Pasos: ${pasos.join(" · ")}`,
      );
    // Los dos reposos los dice la narración: La escena tiene que haberlos ofrecido.
    expect(
      pasos.filter((x) => x.startsWith("reposo narrado")),
      pasos.join(" · "),
    ).toHaveLength(2);
    await foto(page, `motociclista-caso${n}-escena`);
    await irAPaso(page, 4);
    const rec = page.getByTestId("reconstruir");
    if (await rec.isVisible().catch(() => false)) await rec.click();
    const cifra = page.getByTestId("cifra-reconstruccion");
    await expect(cifra).toBeVisible({ timeout: 240_000 });
    fila.cifra = (await sinNoCuadra(page)).slice(0, 600);
    await foto(page, `motociclista-caso${n}-reconstruccion`);
    if (process.env.CROQUIS_SIN_3D === "1") {
      filas.push(fila);
      return;
    }
    fila.gpu = await en3d(page);
    // El motociclista: en el Resultado, ligado a su moto, montado y proyectado; en la escena que recibe
    // Unity, con su posición final narrada (12 m en el caso 5, 6 m en el 7).
    const caso = await casoEnUnity(page);
    expect(caso, "Unity debe recibir el caso").not.toBeNull();
    const moto = caso!.resultado.vehiculos?.find((v) =>
      (caso!.resultado.personas ?? []).some((p) => p.vehiculo_id === v.id),
    );
    const piloto = (caso!.resultado.personas ?? []).find((p) => p.rol === "motociclista");
    expect(piloto, "el motociclista debe estar en el Resultado").toBeDefined();
    expect(piloto!.vehiculo_id, "ligado a su moto").toBe(moto?.id);
    expect((piloto!.fases ?? []).map((f) => f.fase)).toEqual(
      expect.arrayContaining(["montado", "vuelo"]),
    );
    const enEscena = (caso!.escena.personas ?? []).find((p) => p.id === piloto!.id);
    expect(enEscena?.posicion_final, "con su posición final narrada").toBeDefined();
    fila.motociclista = { id: piloto!.id, fases: (piloto!.fases ?? []).map((f) => f.fase) };
    // El piloto en el asiento, antes del impacto, con la cámara «Motociclista» (René, 2026-11-29: en el
    // centro de la moto se veía sentado sobre el manubrio).
    const camPiloto = page.getByTestId(`camara-persona:${piloto!.id}`);
    await expect(camPiloto, "la cámara «Motociclista»").toBeVisible({ timeout: 10_000 });
    await camPiloto.click();
    const reproducir = page.getByTestId("reproducir-unity");
    if ((await reproducir.getAttribute("aria-label")) === "Pausar") await reproducir.click();
    await page.getByTestId("tiempo-unity").fill("-0.8");
    await page.waitForTimeout(2500);
    await foto(page, `motociclista-caso${n}-3d-piloto-en-el-asiento`);
    await page.getByRole("button", { name: "Ir al impacto" }).click();
    await page.waitForTimeout(2500);
    await foto(page, `motociclista-caso${n}-3d-impacto`);
    await page.getByTestId("repetir-unity").click();
    await page.waitForTimeout(9000);
    await foto(page, `motociclista-caso${n}-3d-despues`);
    filas.push(fila);
  });
