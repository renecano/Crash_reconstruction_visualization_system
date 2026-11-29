# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: final-unity.spec.ts >> daños y entorno: el alcance en la MEX 57, de cerca y con la foto satelital
- Location: e2e\final-unity.spec.ts:138:5

# Error details

```
Error: la cámara de cerca de V1

expect(locator).toBeVisible() failed

Locator: locator('[data-testid^="camara-cerca"]').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - la cámara de cerca de V1 locator('[data-testid^="camara-cerca"]').first() with timeout 10000ms
  - waiting for locator('[data-testid^="camara-cerca"]').first()

```

```yaml
- banner:
  - link "Todos los casos":
    - /url: /cesvi
    - img "Croquis"
  - link "← Casos":
    - /url: /cesvi
  - text: Caso nuevo
  - navigation "Actos del recorrido":
    - list:
      - listitem:
        - 'button "Acto 1: El hecho"': El hecho
      - listitem:
        - 'button "Acto 2: La escena"': La escena
      - listitem:
        - 'button "Acto 3: Reconstrucción"': Reconstrucción
      - listitem:
        - 'button "Acto 4: Versiones"': Versiones
      - listitem:
        - 'button "Acto 5: Análisis"': Análisis
      - listitem:
        - 'button "Acto 6: Dictamen"': Dictamen
  - text: "Paso 4 de 8: La reconstrucción"
  - tablist "Modo":
    - tab "Presentar"
    - tab "Trabajar" [selected]
  - button "Cambiar a tema oscuro": ◐
  - button "Apagar las transiciones entre actos" [pressed]: ✦
  - button "Exportar"
- main "La reconstrucción":
  - paragraph: Acto 3 de 6 · Reconstrucción
  - button "Repetir"
  - heading "Velocidad antes del impacto" [level=2]
  - paragraph: 53 km/h A · Nissan NP300 rango 44–53
  - paragraph: Reconstrucción física de Croquis · mejor ajuste
  - list "Simulaciones por velocidad":
    - 'listitem "39–40 km/h: 1 simulación, fuera del rango del 80 %"'
    - 'listitem "40–41 km/h: 0 simulaciones, fuera del rango del 80 %"'
    - 'listitem "41–42 km/h: 0 simulaciones, fuera del rango del 80 %"'
    - 'listitem "42–43 km/h: 0 simulaciones, fuera del rango del 80 %"'
    - 'listitem "43–44 km/h: 1 simulación, fuera del rango del 80 %"'
    - 'listitem "44–45 km/h: 0 simulaciones, dentro del rango del 80 %"'
    - 'listitem "45–46 km/h: 0 simulaciones, dentro del rango del 80 %"'
    - 'listitem "46–47 km/h: 0 simulaciones, dentro del rango del 80 %"'
    - 'listitem "47–48 km/h: 0 simulaciones, dentro del rango del 80 %"'
    - 'listitem "48–49 km/h: 1 simulación, dentro del rango del 80 %"'
    - 'listitem "49–50 km/h: 1 simulación, dentro del rango del 80 %"'
    - 'listitem "50–51 km/h: 3 simulaciones, dentro del rango del 80 %"'
    - 'listitem "51–52 km/h: 0 simulaciones, dentro del rango del 80 %"'
    - 'listitem "52–53 km/h: 1 simulación, dentro del rango del 80 %"'
    - 'listitem "53–54 km/h: 4 simulaciones, dentro del rango del 80 %"'
    - 'listitem "54–55 km/h: 0 simulaciones, fuera del rango del 80 %"'
    - 'listitem "55–56 km/h: 1 simulación, fuera del rango del 80 %"'
  - text: 40 42 44 46 48 50 52 54 56 km/h
  - paragraph: "Cada punto es una de las 13 simulaciones, al contacto: el mismo choque con lo incierto dentro de su rango. El corchete marca donde cae el 80 %. mejor ajuste."
  - group: Los percentiles de las simulaciones
  - term: B · Volkswagen Vento
  - definition: 0 km/h
  - term: Lo fijan
  - definition: 6 evidencias
  - paragraph: "Qué medida pesa más: ±1 m en el reposo del A · Nissan NP300 mueve la cifra ±1 km/h. Es la que conviene medir con más cuidado."
  - button "Comparar con una versión"
  - group: ¿Y si…? Cambiar la velocidad
  - list:
    - listitem: "Alcanza la deformación medida de A · Nissan NP300: su cambio de velocidad es de 24 km/h y la deformación pide 19–61 km/h (mediana 33 km/h). Es el 55 % de la energía de la mediana."
    - listitem: "Alcanza la deformación medida de B · Volkswagen Vento: su cambio de velocidad es de 34 km/h y la deformación pide 26–86 km/h (mediana 46 km/h). Es el 54 % de la energía de la mediana."
  - group: "Ver el detalle: velocidades, evidencia y límites"
  - button "Anterior": ←
  - button "Continuar a las versiones"
- region "Mapa":
  - region "Vista 3D del caso":
    - tablist "Vista":
      - tab "3D" [selected]
      - tab "2D"
    - group "Cámara":
      - text: Cámara
      - 'button "Automática: la llegada, el impacto y el final"'
      - button "Alrededor"
      - button "Desde arriba"
      - button "Cinematográfica"
      - button "Desde la acera"
      - button "A · Nissan NP300"
      - button "B · Volkswagen Vento"
    - button "Ocultar minimapa" [pressed]
    - button "Descargar video"
    - button "Editar en 3D"
    - button "Mapa real"
    - button "Descargar paquete 3D"
    - button "Pantalla completa · F"
    - paragraph: "Deformación medida por CESVI: 18, 24, 29, 31, 27, 20 cm; 22, 30, 36, 38, 33, 25 cm."
    - button "Pausar": ❚❚
    - slider "Instante de la reconstrucción": "5.425"
    - text: Llegada Impacto · t +5.42 s Reposo final
    - group "Velocidad de reproducción":
      - button "¼×"
      - button "½×"
      - button "1×" [pressed]
    - button "Ir al impacto"
    - button "Ver todo"
    - button "Repetir"
    - group: Supuestos y notas del cálculo
- alert: Caso nuevo · Croquis para CESVI
```

# Test source

```ts
  52  |   mkdirSync(CAPTURAS, { recursive: true });
  53  |   await page.screenshot({ path: join(CAPTURAS, `${nombre}.jpg`), type: "jpeg", quality: 85 });
  54  | };
  55  | 
  56  | /**
  57  |  * Que cada prueba verifique lo que dice su nombre (René, 2026-11-29: la de los motociclistas de la t14
  58  |  * pasó con «no cuadra» y sin piloto en el 3D). La cifra, sin «no cuadra»; el caso que recibe Unity, del
  59  |  * puente (`cargarCaso`, el mismo JSON que lee el visor).
  60  |  */
  61  | async function sinNoCuadra(page: Page) {
  62  |   const texto = (await page.getByTestId("cifra-reconstruccion").innerText()).replace(/\s+/g, " ");
  63  |   expect(texto, "la reconstrucción no debe decir «no cuadra»").not.toMatch(/no cuadra/i);
  64  |   return texto;
  65  | }
  66  | type CasoEnUnity = {
  67  |   escena: { personas?: { id: string; rol?: { valor?: string }; posicion_final?: unknown }[] };
  68  |   resultado: {
  69  |     personas?: { id: string; rol?: string; vehiculo_id?: string; fases?: { fase: string }[] }[];
  70  |     vehiculos?: { id: string; clase?: string }[];
  71  |   };
  72  |   escenario?: { entorno?: { paisaje?: string } };
  73  |   fantasma?: { etiqueta?: string } | null;
  74  | };
  75  | async function casoEnUnity(page: Page): Promise<CasoEnUnity | null> {
  76  |   const c = (await recibidosDelPuente(page)).filter((m) => m.metodo === "cargarCaso").at(-1);
  77  |   return c ? (JSON.parse(String((c.datos as { json: string }).json)) as CasoEnUnity) : null;
  78  | }
  79  | 
  80  | /** El ejemplo armado como perito y reconstruido; devuelve en cuántos segundos. */
  81  | async function reconstruido(page: Page, clave: string) {
  82  |   await page.goto("/cesvi");
  83  |   await page.getByTestId("ir-caso-nuevo").click();
  84  |   await irAPaso(page, 2);
  85  |   await page.locator(`[data-ejemplo="${clave}"]`).click();
  86  |   await page.getByTestId("leer-narracion").click();
  87  |   await expect(page.getByTestId("escena")).toBeVisible({ timeout: 60_000 });
  88  |   await irAPaso(page, 3);
  89  |   const notas: string[] = [];
  90  |   expect(await colocarComoPerito(page, clave, notas), notas.join(" ")).toBe(true);
  91  |   await irAPaso(page, 4);
  92  |   const t0 = Date.now();
  93  |   await page.getByTestId("reconstruir").click();
  94  |   await expect(page.getByTestId("cifra-reconstruccion")).toBeVisible({ timeout: 240_000 });
  95  |   await sinNoCuadra(page);
  96  |   return (Date.now() - t0) / 1000;
  97  | }
  98  | 
  99  | /** El 3D de Unity a la vista y listo; con qué tarjeta corrió. */
  100 | async function en3d(page: Page) {
  101 |   await page.getByTestId("vista-3d").click();
  102 |   const visor = page.getByTestId("visor-unity");
  103 |   await expect(visor).toHaveAttribute("data-fase", "listo", { timeout: 240_000 });
  104 |   await page.waitForTimeout(3000);
  105 |   return page
  106 |     .evaluate(() => {
  107 |       const gl = document.createElement("canvas").getContext("webgl2");
  108 |       const ext = gl?.getExtension("WEBGL_debug_renderer_info");
  109 |       return ext && gl ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : null;
  110 |     })
  111 |     .catch(() => null);
  112 | }
  113 | 
  114 | test("¿Y si…? en el 3D: la hipótesis translúcida encima de la reconstrucción", async ({ page }) => {
  115 |   test.setTimeout(600_000);
  116 |   const s = await reconstruido(page, "crucero-noche");
  117 |   await page.getByTestId("abrir-ysi").click();
  118 |   const campo = page.getByTestId("ysi-kmh-V1");
  119 |   const kmh = Number(await campo.inputValue()) + 40;
  120 |   await campo.fill(String(kmh));
  121 |   await page.getByTestId("ysi-simular").click();
  122 |   await expect(page.getByTestId("ysi-aviso")).toBeVisible({ timeout: 60_000 });
  123 |   const gpu = await en3d(page);
  124 |   // Unity recibe la hipótesis como fantasma encima de la reconstrucción.
  125 |   await expect
  126 |     .poll(async () => (await casoEnUnity(page))?.fantasma?.etiqueta ?? null, { timeout: 60_000 })
  127 |     .toMatch(/¿y si/i);
  128 |   await foto(page, "ysi-3d");
  129 |   await page.getByTestId("ysi-ocultar").click();
  130 |   await expect
  131 |     .poll(async () => (await casoEnUnity(page))?.fantasma?.etiqueta ?? "", { timeout: 60_000 })
  132 |     .not.toMatch(/¿y si/i);
  133 |   await page.waitForTimeout(1500);
  134 |   await foto(page, "ysi-3d-sin");
  135 |   filas.push({ prueba: "ysi", segundos_reconstruir: s, kmh, gpu });
  136 | });
  137 | 
  138 | test("daños y entorno: el alcance en la MEX 57, de cerca y con la foto satelital", async ({
  139 |   page,
  140 | }) => {
  141 |   test.setTimeout(600_000);
  142 |   const s = await reconstruido(page, "alcance-deformacion");
  143 |   const gpu = await en3d(page);
  144 |   // El daño medido (C1–C6) llega a Unity como perfil del solver.
  145 |   const conDano = JSON.stringify(await casoEnUnity(page));
  146 |   expect(conDano, "el perfil de daño debe llegar a Unity").toMatch(/"perfil_m":\[\s*-?\d/);
  147 |   await foto(page, "entorno-alcance");
  148 |   for (const v of ["V1", "V2"]) {
  149 |     const menu = page.getByTestId(`camaras-de-${v}`);
  150 |     if (await menu.count()) await menu.click();
  151 |     const cerca = page.locator('[data-testid^="camara-cerca"]').first();
> 152 |     await expect(cerca, `la cámara de cerca de ${v}`).toBeVisible({ timeout: 10_000 });
      |                                                       ^ Error: la cámara de cerca de V1
  153 |     await cerca.click();
  154 |     await page.waitForTimeout(2500);
  155 |     await foto(page, `danos-alcance-${v}`);
  156 |   }
  157 |   await page.getByTestId("mapa-real").click();
  158 |   const satelital = page.getByTestId("foto-satelital");
  159 |   await expect(satelital).toBeVisible({ timeout: 30_000 });
  160 |   await satelital.click();
  161 |   // La foto satelital llega a Unity como piso.
  162 |   await expect
  163 |     .poll(
  164 |       async () =>
  165 |         (await recibidosDelPuente(page)).some(
  166 |           (m) => m.metodo === "piso" && /^data:image\//.test(String(m.datos.imagen ?? "")),
  167 |         ),
  168 |       { timeout: 60_000 },
  169 |     )
  170 |     .toBe(true);
  171 |   await page.waitForTimeout(3000);
  172 |   await foto(page, "satelite-alcance");
  173 |   filas.push({ prueba: "danos-entorno-satelite", segundos_reconstruir: s, gpu });
  174 | });
  175 | 
  176 | test("Presentar con el Unity real: la carambola", async ({ page }) => {
  177 |   test.setTimeout(600_000);
  178 |   const s = await reconstruido(page, "carambola-lluvia");
  179 |   const gpu = await en3d(page);
  180 |   // Presentar se abre con su botón; `presentar-caso` es la vista que aparece (como en cesvi.spec).
  181 |   await page.getByTestId("modo-presentar").click();
  182 |   await expect(page.getByTestId("presentar-caso")).toBeVisible({ timeout: 30_000 });
  183 |   // Presentar con el Unity real: Unity esconde su leyenda (la pone la web).
  184 |   await expect
  185 |     .poll(
  186 |       async () =>
  187 |         (await recibidosDelPuente(page)).filter((m) => m.metodo === "leyenda").at(-1)?.datos
  188 |           .visible,
  189 |       { timeout: 30_000 },
  190 |     )
  191 |     .toBe(false);
  192 |   await page.waitForTimeout(4000);
  193 |   await foto(page, "presentar-1");
  194 |   for (let k = 2; k <= 4; k++) {
  195 |     await page.keyboard.press("ArrowRight");
  196 |     await page.waitForTimeout(3000);
  197 |     await foto(page, `presentar-${k}`);
  198 |   }
  199 |   filas.push({ prueba: "presentar", segundos_reconstruir: s, gpu });
  200 | });
  201 | 
  202 | /**
  203 |  * El paisaje árido de punta a punta (René, 2026-11-26): un caso nuevo narrado en la carretera a Bahía
  204 |  * de Kino (Sonora), con las calles y la cobertura de OpenStreetMap en vivo. La lectura va grabada
  205 |  * (`data/cesvi/grabaciones/pruebas/arida-bahia-kino.json`): no gasta API.
  206 |  */
  207 | test("paisaje árido: un caso nuevo en la carretera a Bahía de Kino", async ({ page }) => {
  208 |   test.setTimeout(600_000);
  209 |   const lista = JSON.parse(
  210 |     readFileSync(resolve(RAIZ, "data/cesvi/pruebas/narraciones.json"), "utf8"),
  211 |   ) as {
  212 |     ejemplos: { narracion: string; grabacion: string; lugar: { lat: number; lon: number } }[];
  213 |   };
  214 |   const caso = lista.ejemplos[0]!;
  215 |   const grabada = JSON.parse(
  216 |     readFileSync(resolve(RAIZ, "data/cesvi/grabaciones", caso.grabacion), "utf8"),
  217 |   ) as { salida: unknown };
  218 |   await page.route("**/api/cesvi/escena", (r) =>
  219 |     r.fulfill({
  220 |       contentType: "application/json",
  221 |       body: JSON.stringify({ metodo: "claude", salida: grabada.salida }),
  222 |     }),
  223 |   );
  224 |   await page.goto("/cesvi");
  225 |   await page.getByTestId("ir-caso-nuevo").click();
  226 |   await irAPaso(page, 2);
  227 |   await page.getByTestId("narracion").fill(caso.narracion);
  228 |   await page.getByTestId("leer-narracion").click();
  229 |   await expect(page.getByTestId("escena")).toBeVisible({ timeout: 60_000 });
  230 |   await irAPaso(page, 3);
  231 |   const lista3 = page.getByTestId("lista-escena");
  232 |   await expect(lista3).toBeVisible({ timeout: 60_000 });
  233 |   const guia = page.getByTestId("cerrar-guia");
  234 |   if (await guia.isVisible().catch(() => false)) await guia.click();
  235 |   // El lugar por sus coordenadas, y el choque donde queda el mapa.
  236 |   const marcar = page.getByTestId("marcar-choque-1");
  237 |   if (await marcar.count()) {
  238 |     await marcar.click();
  239 |     await page.getByTestId("escena-buscar").fill(`${caso.lugar.lat}, ${caso.lugar.lon}`);
  240 |     await page.getByTestId("escena-buscar").press("Enter");
  241 |     const opcion = page.getByTestId("opcion-lugar").first();
  242 |     if (await opcion.isVisible({ timeout: 10_000 }).catch(() => false)) await opcion.click();
  243 |     const mapa = page.getByTestId("mapa-facil");
  244 |     await expect(mapa).toHaveAttribute("data-listo", "si", { timeout: 60_000 });
  245 |     await page.waitForTimeout(2000);
  246 |     const caja = (await mapa.boundingBox())!;
  247 |     await mapa.click({ position: { x: caja.width / 2, y: caja.height / 2 } });
  248 |     const asi = page.getByTestId("choque-asi");
  249 |     if (await asi.isVisible({ timeout: 3000 }).catch(() => false)) await asi.click();
  250 |   }
  251 |   // Lo que propone La escena, aceptado; dónde quedaron, junto al choque.
  252 |   for (let k = 0; k < 12; k++) {
```