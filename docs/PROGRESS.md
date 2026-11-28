# Bitácora de Croquis

Este archivo permite que cualquier sesión retome el trabajo sin contexto previo.
Reglas de trabajo: `CLAUDE.md`. Especificación: `PLAN.md`.

## Estado actual

> **El estado en dos páginas está en [`docs/ESTADO.md`](ESTADO.md).** Esta sección conserva, además, la historia de cada tramo: lo vigente es el primer bloque («Ahora») y lo que diga `ESTADO.md`.

- **Ahora: plan final v4** (René, 2026-11-07; `docs/cesvi/PLAN-CESVI.md`). CESVI pidió el 3D en Unity, puntos intermedios del choque, objetos que se mueven y un terreno que afecta la física. Trabajan dos frentes en paralelo, con bitácora propia: [`docs/progress/U.md`](progress/U.md) y [`docs/progress/W.md`](progress/W.md). Este archivo queda como índice, y lo que sigue abajo es historia del plan v3 (`docs/historial/PLAN-CESVI-v3.md`).
  - **Ronda 2 con personas (René, 2026-11-16):** Opus hizo el bloque A (A2, A3, A4, A5 y A7: #248) y la pasada B de correcciones (`docs/cesvi/ronda-2/pasada.md`), y dejó C planeado sin gastar API (`docs/cesvi/ronda-2/narraciones.md`). Fable hizo A1 («El trazo» y un solo mapa por caso: #256), A6 («La incógnita», el visor con pestañas «3D» y «2D», una sola barra y el selector de cámaras: #257) y C (cinco narraciones de ejemplo con su lectura guardada y el guion de la demo: #258); el registro, con las decisiones y los límites, está en `docs/cesvi/ronda-2/fable.md`. Falta ver el visor nuevo y los ejemplos en el 3D real de Unity y repetir el ensayo de la demo.
  - **El peso real de cada despliegue (René, 2026-11-17, tarde; ADR 0120 §6):** Vercel guardaba unos 2 GB por despliegue. Medido sobre `vercel build` en Linux: de 303.4 a 103.7 MB (los 205 reportes ya no se prerenderizan al construir). El CI («Peso del despliegue») falla si pasa de 200 MB o una función de 50 MB. Hasta confirmar el peso en Vercel no se fusiona a `main` nada que despliegue: los cambios del sitio esperan juntos en `fix/peso-despliegue`.
  - **Uso de Vercel y demo local (René, 2026-11-17; ADR 0120):** ninguna prueba ni medición baja ya de Vercel Blob (`e2e/base.ts`; la RTX usa una copia del build del release `visor-web-64b29e877ba9c856`); Vercel solo construye cuando el merge toca el sitio (`tools/vercel/construir.mjs`); cada despliegue pesa 67.0 MB en vez de 72.3 MB; plan B preparado sin activar (+109.6 MB por despliegue, sin Blob); y `CORRER-DEMO-LOCAL.bat` sirve Croquis en `localhost:3000` sin Vercel (`LEEME-DEMO-LOCAL.md`). Tabla de uso en `docs/ESTADO.md`.
  - **Tráiler, correcciones (René, 2026-11-17):** lápiz 3D con trazo de grafito, vehículos con los modelos reales en tinta, el título de la evidencia sobre zona limpia, música sin silencio al final y el logo que se escribe con una cosa por letra. Previo nuevo solo a 1920×1080, en `trailer-salida/`; los finales esperan las tomas de la RTX y el visto bueno de René.
  - **Tráiler (René, 2026-11-16):** construido en `apps/trailer` (ADR 0119): 28 s, música original en código y los tres formatos. Hay previos en `trailer-salida/`; para los archivos finales faltan las tomas reales del 3D, que ahora salen de la tanda 4 de la RTX (`croquis-tomas-trailer.zip`). Detalle en `docs/progress/U.md`, «Tráiler».
  - **Blob (René, 2026-11-16):** se borraron los tres builds de Unity que no usaba nadie (`65a5fa36d412b7ea`, `02d4f79a263600ed` y `70bc796cd73a3464`). Lo que queda está en `eval/results/blob_inventario.json`.
  - **Mientras regresa Fable (René, 2026-11-16):** la tanda 4 de la RTX está lista: referencias completas, fps web y de escritorio de baja a ultra con el daño y la cámara de personas, y las 15 fotos promo sin AXA (release `rtx-t4`, unas 2 h 40 min). El arranque del 3D quedó medido por partes, con la estimación del iframe, en `docs/ESTADO.md`. La base técnica del tráiler, en `apps/trailer` (ADR 0118). `laboratorio_axa.json` se regeneró con la cifra vigente, y el verificador de cifras ya revisa todo el repo.
  - **W9 · T6.5 (2026-11-15):** las 12 relecturas de R12b grabadas (0.1845 USD reales). La relectura dice también los números descartados, y solo se usa si rechaza menos y no trae menos datos verificados: con eso ninguna cifra de la E-R4 cambia. Gasto de W9: 0.538 de 20 USD. Detalle en [`docs/progress/W.md`](progress/W.md), «W9».
  - **W9 · T6.6 (a) (2026-11-15):** «reporte» en vez de «dictamen» en los prompts, medido en 18 reportes (0.8686 USD reales; los 2 restantes no cabían bajo 1 USD): rechaza menos (números fuera 61 → 43) pero trae menos números verificados (126 → 117), y por reporte salen 6 mejores, 6 iguales y 6 peores. No mejora: no se hace (b) y los prompts no cambian. Gasto de W9: 1.4066 de 20 USD. Detalle en [`docs/progress/W.md`](progress/W.md).
  - **Tope de Claude (René, 2026-11-15):** `CROQUIS_LLM_DAILY_BUDGET_USD` = 10 USD en Vercel (Production). `/api/version` dice el tope con que quedó cada despliegue. Costo real medido de la secuencia de la demo (caso nuevo, una importación y dos relecturas): unos 0.20 USD.
  - **Carambolas (2026-11-15, aprobado por René):** 20 de 31 en prueba y 40 de 55 en desarrollo (antes 21 y 43). Cambió con el #119 (2026-10-24), no con la Tanda 3; los archivos oficiales no se regeneraban desde el 23 de octubre. Detalle en [`docs/progress/W.md`](progress/W.md), «Carambolas medidas otra vez».
  - **Hallazgo del 2026-11-15 (al probar el build nuevo): un mejor ajuste puede quedar fuera de su rango, y el caso de ejemplo con poste cambió de cifra con W8.**
    - En producción el caso de ejemplo con poste muestra «B · Camaro 102 km/h, rango 72–99»; el 12 de noviembre era «A · Jetta 60.62». Medido con la misma escena y el solver de cuatro fechas (`eval/results/caso_poste_historia.json`): cambió con W8 (ADR 0135), no con la Tanda 3.
    - Hecho (ADR 0141): cuando el mejor ajuste queda fuera del p10–p90, va un límite con las dos cifras y una nota junto a la cifra. Ningún número cambia; AXA queda igual.
    - Detalle y lo que queda a decisión de René en [`docs/progress/W.md`](progress/W.md), «Hallazgo del 2026-11-15».
  - **Auditoría del 2026-11-15 · Tanda 5 (cierre, con U7), hecha en lo que no depende del build ni del colaborador:**
    - README nuevo y [`docs/ESTADO.md`](ESTADO.md); `physics.md` §10–12 al día con el código; tabla del embudo del corpus en `data.md`.
    - Dos e2e nuevas: la reversa y «Claude no disponible».
    - E8 de nuevo: Chromium 156.0.8078.4, Firefox 157.0 y WebKit 27.2; solver idéntico en 14 de 14 escenas y horneado en 14 de 14 (cumple).
    - Detalle en [`docs/progress/W.md`](progress/W.md), «Tanda 5».
    - **Falta:** el ensayo del guion de la demo y lo de `ESTADO.md`, «Qué falta».
  - **Auditoría del 2026-11-15 · Tanda 4 (proceso y seguridad), hecha:**
    - **Páginas (#231):** `/demo`, `/relato`, `/visor`, `/croquis`, `/publico` e `/historia` llevan a la portada (también en `/en`), sin borrar su código; `/recorrido` se queda con un aviso de versión anterior; el manifiesto y la imagen para redes ya no dicen «a partir de un relato»; `robots.txt` y `sitemap.xml`.
    - **Encabezados de seguridad (#232):** `nosniff` y `Referrer-Policy` en todas las rutas; la política de contenido va en modo de solo reporte (avisa en la consola, no bloquea).
    - **Tope de gasto de Claude (#232, ADR 0140):** se reserva lo más que puede costar cada lectura antes de llamar y al terminar queda cobrado lo real, también si la respuesta no sirve; el día corta a la medianoche de México; las rutas exigen JSON y origen propio; cada ruta tiene su límite por hora; importar acepta hasta 100,000 caracteres. Detalle en [`docs/progress/W.md`](progress/W.md), «Tanda 4».
    - **Protección de `main` (I5):** un ruleset de GitHub («main protegida») exige los cinco checks de CI y bloquea el force-push y el borrado; las ramas se borran solas al fusionar su PR.
    - **Dependencias (I8):** alertas de seguridad activadas; Dependabot agrupa parches y versiones menores en un PR por ecosistema.
    - **Falta:** fusionar los PR agrupados de Dependabot cuando lleguen en verde; volver obligatoria la política de contenido cuando el recorrido completo pase sin avisos; borrar las ramas remotas ya fusionadas (lista explícita, con el visto bueno de René).
  - **Auditoría del 2026-11-15 · Tanda 2 (lo que el perito ve en el 3D), hecha (#230, ADR 0117; build `e06bdd73b0ce3706` publicado el 2026-11-15):**
    - **Qué cambió:** el visor de Unity deforma la carrocería con el perfil de daño del solver (antes no lo aplicaba); el 3D tiene barra de reproducción (pausar, deslizador, ¼× ½× 1×, «Ir al impacto», «Ver todo», «Repetir»); la leyenda ilustrativa va siempre.
    - **En producción:** los controles y el daño. El build se compiló en la laptop (7.1 min, tarea de Windows) y pasó la e2e de cámaras antes de publicarse; el anterior sigue en Blob. Capturas de AXA en `docs/cesvi/u8/capturas/`.
    - **Falta:** las fotos de promoción con el daño (paquete del colaborador) y volver a medir los fps con este build.
    - **Dónde está el detalle:** [`docs/progress/U.md`](progress/U.md), «U8».
  - **Auditoría del 2026-11-15 · Tanda 3 (números defendibles), en `main` (#227 y #229; ADR 0138 y 0139):**
    - **Qué cambió:** un solo formateador (la reconstrucción en enteros; el método de CESVI con dos decimales), un índice de cifras publicadas con verificador, y la restitución, la razón de impulso y el arrastre sorteados en el rango. La hipótesis visible se llama «La más cercana al daño medido» y dice qué parte de la energía de la deformación explica; el límite de cobertura del rango va con los límites que ve el perito.
    - **Medido:** el mejor ajuste no se mueve; solo cambian rangos (`eval/results/w8/t3_comparacion.json`). AXA: V2 57 km/h (55–78), V1 15 km/h (1–21).
    - **Dónde está el detalle:** [`docs/progress/W.md`](progress/W.md), «Auditoría del 2026-11-15 · Tanda 3».
    - **Falta:** la corrida del colaborador (E-R4 completa, carambolas y cobertura de 200 casos).
  - **Auditoría del 2026-11-15 · Tanda 1 (confianza inmediata):**
    - **Qué cambió:** el logo sale de `assets/brand/marca.json` en todas partes, con el color del sistema (#223); el redactor conserva las cifras de la narración en el flujo de CESVI; la portada dice «91 de 156»; el dictamen avisa que el entorno del 3D es procedural y no trae identificadores internos; `generate:check` de la web pasa; el repositorio público queda autorizado (ADR 0137).
    - **Medido:** 748 cifras dejan de borrarse en 240 de los 671 reportes, y las placas anotadas de Relatos-MX se borran igual (96 de 98), en `eval/results/redactor_cifras.json`.
    - **Dónde está el detalle:** [`docs/progress/W.md`](progress/W.md), «Auditoría del 2026-11-15 · Tanda 1»; el plan, en `docs/auditoria/2026-11-15-fable.md`.
    - **Siguiente:** `generate:check` de la web en `ci.yml`, fusionar la reversa declarada y la Tanda 3 (se detiene con el antes y el después de AXA).
  - **W8 · T3.3, la reversa (2026-11-14, ADR 0136):**
    - **Qué cambió:** el sentido de marcha va aparte del rumbo y de la maniobra (contrato #219), así que un vehículo puede retroceder dando vuelta; la velocidad en reversa que no da el perito es un supuesto con fuente (5.68 km/h, de 3.06 a 9.07; NHTSA, DOT HS 811 024) y no los 40 km/h de un vehículo que avanza; aviso si la reversa sale más rápida que la más rápida medida (23 km/h); sin posiciones del perito, quien retrocede llega de espaldas al otro.
    - **Lo que no se movió:** AXA (56.87 km/h, 54.79–78.39), las 205 narraciones de prueba, la E-R4 y las carambolas dan exactamente lo mismo (`eval/results/w8/t3_3_comparacion.json`).
    - **Dónde está el detalle:** [`docs/progress/W.md`](progress/W.md), secciones «T3.3»; `eval/results/t3_3_reversa.json` y `eval/results/cesvi_r4_reversa.json`.
    - **T3.5, E-R4 v4 (2026-11-15):** las lecturas y las reglas de la v3 con el solver de hoy. Da lo mismo que la v3 en todos los ejes, en desarrollo y en la prueba, y añade el eje de la reversa. Publicada junto a v1–v3 en `eval/results/cesvi_r4_v4_comparacion.json`; la página y la portada toman la v4.
    - **La reversa en la versión declarada (2026-11-15, ADR 0136, decisión 7):** una reversa que declara un conductor sin decir su velocidad va a 5.68 km/h y no a la de la reconstrucción. En AXA la velocidad de A en la versión declarada pasa de 15 a 5.68 km/h; ninguna fila de «Qué cambia entre versiones» cambia de estado y la reconstrucción física sigue en 56.87 km/h (54.79–78.39).
    - **Siguiente:** W8 queda cerrada. W9 está autorizada por René con un tope de 20 USD en total (2026-11-15) y va al final, después de las tandas de la auditoría.
  - **W5, el terreno entra en la física (2026-11-10, C3 y O4):**
    - **Qué cambió:** pendiente por el relieve real, fricción por zona, topes con pérdida de energía y de contacto, y la pose sobre el terreno, en Python y en TS con paridad. En la escena fácil, «¿Cómo es el terreno?». En Reconstrucción, el perfil de elevación y los cruces de tope.
    - **Dónde está el detalle:** [`docs/progress/W.md`](progress/W.md), sección W5; ADR 0131; `docs/physics.md`, «Terreno»; las mediciones del relieve, en `eval/results/w5_relieve.json`.
    - **Instalado:** `geotiff` 3.0.5 en `apps/web` (ADR 0001), para leer por rangos el modelo Copernicus GLO-30 en `/api/relieve`.
  - **U2, segunda pasada del escenario Unity (2026-11-10):**
    - **Qué cambió:** los 5 puntos (luz, calle mexicana, suelo, árboles impostores, autopista y cerros) están en `main`.
    - **Dónde está el detalle:** el resumen y las cifras, en [`docs/progress/U.md`](progress/U.md); las 20 capturas lado a lado, en `docs/cesvi/u2/segunda-pasada/lado-a-lado/`.
    - **Siguiente:** W3 ya está en `main` (#192), y siguen W4 y W4b.
  - **Resumen para René (U-pre, #181, en producción):**
    - **Qué quedó:** AXA abre con su escena colocada y da siempre lo mismo que `eval/results`: V2 71.56 km/h (68.02–92.81), +8.41 km/h y +13.32 % contra 63.15 (**desde W8, 2026-11-13: 56.87 km/h, 54.79–78.39, −9.94 %, con dos hipótesis; ver ADR 0135**). Ese número es el mismo en Reconstrucción, Contra CESVI, Presentar, el dictamen y el PDF. La mediana (75.2) queda como dato secundario con su nombre, y el histograma marca el mejor ajuste.
    - **Cómo probarlo:** en https://croquis-sage.vercel.app/cesvi abre AXA, ve a Reconstrucción, pulsa «Reconstruir» y sigue hasta Contra CESVI.
    - **Lighthouse en celular:** accesibilidad 100 en las dos páginas. Rendimiento 75 en `/cesvi` y 59 en la del caso: no cumple el ≥ 90 del prompt del rediseño. Se mide de nuevo con Unity (U6).
- **Antes: plan de cierre v3** (René, 2026-10-30; `docs/cesvi/PLAN-CESVI.md`). Ya no se agregan fases: siete tramos cerrados (T1–T7), cada uno contra su «listo cuando». Orden de Claude Code: **T2a → T1 → T3 → T6 → T5 → T2b → T7**; T4 (prueba con personas) lo corre René en paralelo con `docs/cesvi/prueba-personas.md`. La v2 del plan y `PROTOTIPO.md` están en `docs/historial/`.
  - **Tramo en curso: T1 (escenario 3D).** T1.1 (PR #151, ADR 0094) y T1.2 (PR #152, ADR 0095) están en `main`; T1.3 (PR #153, ADR 0096) también; T1.4 (PR #154, ADR 0097) también; T1.5 (PR #155, ADR 0098) también, aprobado por René; T1.3b (entorno, segunda pasada, ADR 0099) está hecho en la rama `feat/t1-3b-entorno`. **Orden que fijó René el 2026-11-03** (T1.2 y T1.3 aprobados como avance, pero el escenario aún no se ve como un juego actual; la meta es GTA o Forza): terminar T1.4, luego T1.5 y luego T1.3b (segunda pasada del entorno), con media ≥ 60 fps en las 4 escenas, todo programado primero y capturas, fps y Playwright al final de cada subtramo, «Resumen para René» al cerrar T1.5 y T1.3b. Ver «T1 — Escenario 3D» más abajo: capturas de antes y después en `docs/cesvi/t1/`, fps en `eval/results/e6_t1_*.json`.
  - **T2a (el `-Prueba` del colaborador):** pedido a René el 2026-10-30; el resultado llega en una rama `resultados/prueba-<fecha>`. Si falla, se arregla antes de seguir con T1 (fila en «Bloqueado»).
  - **T6.4 (los agentes respetan el orden de impactos)** quedó a medias en la rama `fix/agentes-orden-impactos` (commit `c8c8a08`, Python y TS cambiados, sin pruebas ni evaluación): se retoma en T6.
  - **Urgente (René, 2026-11-04, tarde): congelamientos del 3D en la MacBook M1**: hecho y en producción (PR #161, ADR 0104; René confirmó en la M1: WebGPU, media, dpr 1.5, 60 fps, precompilado listo). **Luego, cámaras tras el #161** (rama `fix/camaras-vivas`, ADR 0105): Conductor A/B en los ojos del conductor otra vez, la vista siempre cambia con el botón, la cinematográfica esquiva el poste, la línea de visión solo en cenital y libre, y las tareas largas de la carga con nombre y partidas. Pendientes en la sección «Cámaras tras el #161» más abajo.
  - **Después (René, 2026-11-04, tarde; orden fijado por él):** el rediseño «Laboratorio» de /cesvi (`docs/cesvi/entrante/laboratorio/`, a copiar a `docs/cesvi/rediseno/laboratorio/`) con los arreglos de uso A1–A5 (buscar el lugar con coordenadas y links y ruta `/api/lugar`, contador de la narración, reporte pegado → cargar como reporte, botones de inicio y archivo `.croquis`, sin mapa en el paso del hecho) y la colocación de vehículos rehecha (B); se despliega por partes: A1–A4 y B, luego tokens y layout, luego los actos. Antes de eso, T3.2 sigue a medias.
  - **La escena, rehecha desde cero (René, 2026-11-05; ADR 0110):** una pregunta a la vez, Croquis propone desde la narración y la persona confirma con un toque; reemplaza la colocación B. Rama `feat/escena-facil`. **Siguiente:** el rediseño «Laboratorio» en su orden (prompt §10): la maqueta en Presentar, las pantallas, el movimiento y los tooltips.
  - **R11 retomable (René, 2026-11-05; ADR 0109):** el botón de la computadora de la demo muestra avance, se retoma el mismo día, sube por paso y tiene `-SoloRender` y `-SoloMedicion`; las escenas llevan el escenario de T1 a Blender. Probado con `-Prueba` en la laptop, incluido el corte a la mitad. Listo para el colaborador (sección «R11: render retomable»).
  - **Laboratorio (René, 2026-11-04):** §0, A1–A5 y B en producción (PR #166); tokens, tipografía, barra de actos y transición en `feat/laboratorio-tokens` (ADR 0108). **Siguiente:** la escena generada (prompt §7), luego las pantallas en orden. Rutas por acto en `feat/laboratorio-rutas`.
  - **Vercel (René, 2026-11-05), antes de A1** (rama `fix/vercel-produccion`, ADR 0107): verificación de que producción sirve el commit de main, modelos y HDRI en Vercel Blob (35 % menos por despliegue) y 29 despliegues viejos borrados. Deploy Hook guardado por René; el merge del #164 se publicó solo. **Luego:** las llantas del caso de ejemplo del Jetta y el Camaro, y después A1.
  - **Fotos del dictamen (C1–C3) y calidad automática que baja (D)** (rama `fix/fotos-dictamen`, ADR 0106): las fotos esperan al visor, usan la cinematográfica y van sin marcadores de interfaz; los vehículos se apoyan en banquetas y relieve; si los fps quedan < 24 durante 5 s, la calidad baja un nivel y no vuelve a subir. **Siguiente:** A1–A5 y B, luego el rediseño «Laboratorio».
  - **Urgente (René, 2026-11-04), hecho y en producción:** el 3D en blanco en computadoras potentes (PR #158, ADR 0102) y la cámara del conductor en dos pasadas (PR #158 y #159). T1.3c (defectos de T1.3b, ADR 0103) está en la rama `feat/t1-3c`. T3.2 quedó a medias en `feat/t3-2-arrastre` (commit wip: referencias 1–9 regeneradas; faltan 10–13, inversión y agentes); se retoma después de T1.3c, con la nota para el resumen de T3: el rango nuevo de V2 en AXA (68.02–92.81) deja fuera el 63.15 de CESVI y el cálculo pasó de 4.8 s a 11 s (reajustes en paralelo en el worker si se puede sin perder estabilidad).
  - **Siguiente paso concreto (antes del pedido urgente):** T3.1 (muestreo estratificado; ver el plan de T3 en «Plan v3 — tramos de cierre») en la rama `feat/t3-numeros`; T1.3b está en `main` y espera la aprobación de René (capturas en `docs/cesvi/t1/t1.3b/`). Lo que pidió René para T1.3b el 2026-11-03 quedó así: árboles impostores (octaedros o tarjetas cruzadas) horneados en Blender de modelos CC0 (Poly Haven o ambientCG), 3–4 especies mexicanas (fresno, jacaranda, pirul, palmera), fuera las esferas sobre palitos; fachadas con textura PBR CC0 y colores de concreto pintado típicos de México, variedad de alturas y anchos, azoteas con tinacos, antenas y varillas, herrería, toldos, cortinas metálicas, letreros sin marca ni texto real; pasto y suelo con manchas, tierra y orillas secas (pasto instanciado cerca de la cámara en alta y ultra); cercas y postes con grosor real; señales de tránsito genéricas en ciudad; noche con más contraste, edificios sólidos y ventanas encendidas que se lean de lejos. Todo con licencia en `assets/ASSETS.md`; media ≥ 60 fps en las 4 escenas; capturas «t1.3b», fps y Playwright al final; «Resumen para René» al cerrar. T1.4 está en `main`; T1.5 en PR (capturas en `docs/cesvi/t1/t1.5/`).
- **Antes (2026-10-20 al 2026-10-29): prototipo y plan v2 para CESVI.** Lo que sigue en esta sección es la bitácora de ese periodo; sigue valiendo como historia de lo construido.
- **Prototipo para CESVI** (desde el 2026-10-20). Croquis es para los peritos de CESVI México; el alcance lo pone CESVI (`CLAUDE.md`). La especificación es `docs/cesvi/PROTOTIPO.md`, que manda sobre `PLAN.md` en lo que se contradigan.
  - **Orden:** Hito 1 (el caso A2010930 y sus cálculos en `/cesvi`), Hito 2 (el lugar y el croquis sobre el mapa) y Hito 3 (correspondencia, sugerencia y dictamen en PDF). Cada uno se despliega al terminar.
  - **CI:** para hacer merge solo cuentan lint, tipos, pruebas unitarias y una e2e por flujo principal en Chromium; lo demás corre a mano (ADR 0047).
  - **Datos de CESVI:** en `data/raw/cesvi/`, que git ignora (`.gitignore`: `data/raw/*`). El repositorio solo guarda datos derivados del caso, sin placas, VIN ni nombres.
- **`/cesvi` con el mensaje del plan v2 (2026-10-21, para la demo)** (rama `feat/cesvi-reconstruccion`, PR #78):
  - **Liga:** https://croquis-sage.vercel.app/cesvi (pide usuario y clave).
  - **Qué cambió:**
    - **Paso 4, «La reconstrucción»:**
      - se abre en la reconstrucción de Croquis, el nombre nuevo de la «versión de la evidencia»;
      - la versión declarada es una capa opcional, apagada al inicio: «Comparar con la declaración del conductor». Encendida, vuelven las pestañas, superponer, y en Trabajar las vistas y «Qué cambia entre versiones».
    - **Paso 7, «Croquis contra el dictamen»:**
      - **Tabla punto por punto** de lo que concluyó CESVI contra lo que obtuvo Croquis, con la diferencia en %:
        - modalidad: alcance contra alcance, coincide;
        - velocidad por deformación: 63.15 contra 63.90 km/h, +1.19 %;
        - velocidad por restos: 60.27 contra 60.27 km/h, +0.00 %;
        - dinámica del impacto: 15.89 m de restos en ambos.
      - **La diferencia de energía, explicada:** 225.454 con los datos impresos contra 220.190 del dictamen, +2.39 %.
      - **El perito concluye:** valida la comparación o escribe su conclusión.
      - **La comparación con la declaración** va abajo, plegada; la sugerencia sobre la declaración solo aparece si el perito la pide.
    - **Textos:** nada juzga al conductor. Esto vale para:
      - el paso 2 («Para la reconstrucción» y «Declaración del conductor · opcional»);
      - el paso 5 («Con la maniobra declarada, para comparar»);
      - las frases del recorrido;
      - el PDF y el Word: tabla «Reconstrucción de Croquis contra el dictamen original», la declaración solo si el perito encendió la comparación y sin veredicto;
      - el prompt del borrador de consideraciones (v2).
    - **Maqueta:** `docs/cesvi/rediseno/Paso7.html` con el título y la tabla nuevos.
    - **Sin 3D en esta demo.**
  - **Cómo probarlo:**
    1. Paso 4: se ve solo la reconstrucción (restos 15.89 m); encender «Comparar con la declaración del conductor» muestra la versión declarada.
    2. Paso 7: la tabla y la explicación de la energía; abrir «Comparación con la declaración del conductor · opcional»; escribir un nombre y «Aceptar y seguir».
    3. Paso 8: el PDF lleva la tabla.
  - **Pruebas:**
    - `packages/cesvi/src/contra-dictamen.test.ts` (los números de la tabla y un resumen sin juicios sobre el conductor);
    - la e2e `@flujo` de `/cesvi`, actualizada.
- **Hito 1 — el caso y sus cálculos** (rama `feat/cesvi-hito1`, ADR 0048 y 0049):
  - **Liga:** https://croquis-sage.vercel.app/cesvi (pide usuario y clave).
  - **Qué hay:**
    - el expediente del caso A2010930 sin placas, VIN ni nombres;
    - los cálculos con el método de CESVI (McHenry de 2, 4 y 6 medidas, EBS, velocidad por desplazamiento y la comparación con un umbral que fija el perito), cada fórmula con sus valores sustituidos y los datos editables;
    - la tabla «Reproducción del dictamen»;
    - la discrepancia de la energía explicada, las preguntas para CESVI y la segunda opinión con la rigidez de NHTSA.
  - **Cómo probarlo:** abrir la liga; en la tabla, 60.27 y 63.15 km/h coinciden y la energía difiere (+2.39 %); cambiar «D, separación de los restos» recalcula V3, y cambiar el umbral cambia si la diferencia es significativa.
  - **Pruebas:** `pnpm --filter @croquis/cesvi test` (las fórmulas con los números del caso y las citas contra el lote), `apps/web/src/proxy.test.ts` y la e2e `@flujo` de `/cesvi`.
  - **Qué necesito de René:**
    - pasar el usuario y la clave a quien vea la demo: están en `.env.local` (`CROQUIS_CESVI_USUARIO`, `CROQUIS_CESVI_CLAVE`) y en Vercel;
    - las preguntas para CESVI que muestra la página, empezando por el PDF original o la hoja de cálculo del dictamen.
- **Hito 3 — correspondencia, sugerencia y dictamen exportable** (rama `feat/cesvi-hito3`, ADR 0051):
  - **Liga:** https://croquis-sage.vercel.app/cesvi, sección «Correspondencia y dictamen» (pide usuario y clave).
  - **Qué hay:**
    - criterios de correspondencia de CESVI por vehículo, con nota;
    - diagrama de zonas de daño;
    - la sugerencia de Croquis con sus tres razones y la regla con que concluye; el perito la acepta, edita o rechaza, y queda quién y cuándo;
    - el borrador de las consideraciones con Claude, editable, con aviso de las cifras que no vienen de los cálculos;
    - el dictamen en PDF con la estructura de CESVI.
  - **Cómo probarlo:** en «Correspondencia y dictamen», escribir un nombre, aceptar la sugerencia, pedir el borrador y exportar el dictamen.
  - **Pruebas:** `packages/cesvi` (sugerencia y borrador con cliente falso), `apps/web/src/lib/dictamen-cesvi.test.ts` y la e2e `@flujo` hasta la descarga del PDF.
  - **Qué necesito de René:** nada nuevo. El borrador usa la llave y el tope de gasto de producción que ya están en Vercel.
- **Next.js 16.4.0 → 16.4.2 por seguridad (2026-10-22, rama `fix/next-security`):**
  - **Cómo se encontró:** `next build` se detuvo con un aviso de vulnerabilidad, y `pnpm audit --prod` lo confirmó.
  - **Lo que corrige 16.4.2** (y `eslint-config-next` 16.4.2 con él):
    - dos ejecuciones remotas de código sin autenticación: la optimización de imágenes con SVG (GHSA-2464-fhr4-w9xw) y las funciones `use cache` que devuelven arreglos tipados (GHSA-673q-mjm6-r5xr);
    - una denegación de servicio con Server Actions (GHSA-p3m5-59mp-jv5r).
  - **Resultado:** `pnpm audit --prod` ya no encuentra vulnerabilidades. Versión registrada en el ADR 0001.
- **Video demo narrado de `/cesvi` para CESVI (2026-10-22)** (rama `feat/video-demo`; no es prueba de CI):
  - **Dónde quedó:** `demo/video/croquis-cesvi-demo.mp4` (1920×1080 a 30 cuadros, H.264 y AAC estéreo a 48 kHz, 4.10 min) y los subtítulos en `demo/video/croquis-cesvi-demo.srt`. Los dos están fuera de git: el MP4 pesa 20.9 MB, más de 20 MB, y el `.srt` se regenera con el montaje.
  - **Qué muestra:**
    - la entrada con la marca;
    - los ocho pasos del recorrido, con el modo Trabajar y el tema;
    - «Caso nuevo» con un crucero (otra modalidad que el alcance de AXA);
    - el cierre: «Lo que sigue: el 3D de la reconstrucción y cualquier caso, no solo este».
  - **Guion:** `docs/cesvi/video/guion.md`, en 19 segmentos. Es el mismo texto de la voz y de los subtítulos; solo trae cifras que muestra el sistema.
  - **Voz:** Piper con la voz `es_MX-claude-high`, registrada en `assets/ASSETS.md`. Sin música.
  - **Las lecturas de Claude son las grabadas** (`hecho-A2010930.json` y la escena `cesvi-e814f085db`): el video no gasta API.
  - **Cómo regrabarlo completo** (PowerShell o Git Bash, desde la raíz):
    1. `pnpm --filter @croquis/web build`, y luego `pnpm --filter @croquis/web start` en otra terminal (servidor de producción en `http://localhost:3000`).
    2. `node demo/video/voz.mjs`: un WAV por segmento y su duración medida (`demo/video/salida/voz.json`). Solo hace falta si cambia el guion.
    3. `node demo/video/grabar.mjs`, con `PLAYWRIGHT_BROWSERS_PATH=D:\dev-cache\ms-playwright`: Chromium completo en headless nuevo, a 1920×1080. Cada segmento espera su voz más 1.3 s de lectura. Escribe `salida/recorrido.webm` y `salida/linea-de-tiempo.json`. Con `CROQUIS_VIDEO_RAPIDO=1` hace un ensayo rápido de las acciones, sin esperas; ese ensayo no sirve para el video.
    4. `node demo/video/montar.mjs`: pone cada voz donde empezó su segmento y escribe el MP4 y el `.srt`.
    5. `node demo/video/revisar.mjs` (desde el 2026-10-23): tres cuadros por segmento y un mosaico en `salida/revision/`. Revisa el texto en pantalla de cada segmento (`salida/textos.json`, lo anota `grabar.mjs`) y la voz: ningún identificador interno, y «dictamen» solo para lo que produce Croquis. Si encuentra algo, termina con error.
  - **Herramientas instaladas fuera del repositorio** (en D:, porque C: está casi lleno; las rutas se pueden cambiar con variables de entorno, ver `demo/video/comun.mjs`):
    - ffmpeg 9.0.2 essentials en `D:\dev-cache\tools\ffmpeg\` (`CROQUIS_FFMPEG_DIR`);
    - Piper 1.8.0 (piper-tts, en un venv de Python 3.12) en `D:\dev-cache\tools\piper-venv\` (`CROQUIS_PIPER`);
    - la voz en `D:\dev-cache\tools\piper-voices\es_MX-claude-high.onnx` (`CROQUIS_PIPER_VOZ`).
  - **Lo que arregló la grabación en «Caso nuevo»** (con su prueba en `e2e/cesvi-caso.spec.ts`):
    - las posiciones que coloca el perito no se veían en el mapa, porque faltaba la hoja de estilos de MapLibre;
    - ahora cada posición se ve con el número y el color del vehículo, y el impacto con borde punteado;
    - el clic pasa al mapa aunque caiga junto a otra posición.
  - **Lo que encontró y queda pendiente** (ver «Endurecimiento pendiente»): en una reversa, el solver no reconstruye al vehículo que retrocede.
  - **Regrabado el 2026-10-22** con el Chromium completo (`channel: "chromium"`): la vista previa del paso 8 muestra el PDF. El Chromium del shell headless no trae visor de PDF, y en él salía en blanco.
  - **Voz nueva y terminología de CESVI** (pedido de CESVI, 2026-10-22; rama `feat/voz-video`):
    - **Error que tenía el video que vio CESVI:** Piper leía el guion como ANSI en Windows. Cada letra con acento salía como basura: «narraci-A tilde 3-n», «dictatildemenes» (transcripción con Whisper de `hecho-ejemplo.wav` y `hecho-datos.wav`). Eso explica buena parte de lo poco natural. `voz.mjs` ahora pasa `PYTHONUTF8=1` a Piper.
    - **Comparación de voces locales** (`eval/voz_video.py` → `eval/results/voz_video.json`; el mismo fragmento de unos 20 s, en `demo/video/salida/muestras/`):
      - **Acento:** Kokoro con espeak «es» pronuncia en castellano («veloθidad», «kinθe»); con «es-419», con seseo («velosidad», «kinse»). Para CESVI va «es-419».
      - **Inteligibilidad** (WER de Whisper small en español; mide qué tanto se entiende, no qué tan natural suena):
        - Kokoro `ef_dora`: 3.2 %, y sale igual en cada síntesis;
        - Piper `es_MX-claude-high`, ya con el arreglo: 3.2, 4.8 y 8.1 % en tres corridas (muestrea ruido, así que cada corrida suena distinta);
        - Kokoro `em_alex` y `em_santa`: 9.7 % («Cesbí», «asilverado»).
    - **Decisión:** el video se regrabó con Kokoro `ef_dora` (`CROQUIS_VOZ=kokoro:ef_dora`, la opción por omisión).
      - **Por qué:** es una voz distinta de la que CESVI oyó, igual o más inteligible, con licencia Apache-2.0 y entrenada sin clonar voces (`assets/ASSETS.md`).
      - **La naturalidad no se puede medir sin oído humano:** decide René (ver «Bloqueado»).
    - **`voz.mjs` elige la voz con `CROQUIS_VOZ`:**
      - `kokoro:<voz>` (`demo/video/kokoro.py`);
      - `piper`;
      - `azure:<voz>`, la REST de Azure Speech con `AZURE_SPEECH_KEY` y `AZURE_SPEECH_REGION` de `.env.local` (en `.env.example`). No está probada: falta la cuenta.
    - **El video regrabado:** `demo/video/croquis-cesvi-demo.mp4` dura 3.19 min (antes 4.10 min, porque Kokoro habla más rápido) y pesa 17.8 MB, con su `.srt`. Pantalla, voz y subtítulos dicen «reporte de CESVI»; «dictamen» solo aparece en el paso 8. Revisé un cuadro del paso 7 y transcribí los segmentos con cifras: 63.15, 47 más 800 y 1.19 % se leen bien.
    - **Herramientas instaladas** (fuera del repositorio, en D:):
      - kokoro-onnx 0.6.1, soundfile y faster-whisper 1.2.1 en `D:\dev-cache\tools\kokoro-venv\` (Python 3.12; `CROQUIS_KOKORO_PYTHON`);
      - los modelos de Kokoro v1.0 en `D:\dev-cache\tools\kokoro-voices\` (`CROQUIS_KOKORO_MODELOS`);
      - Whisper small en `D:\dev-cache\hf` (`HF_HOME`), solo para la evaluación.
- **Versión real para CESVI (desde 2026-10-21):** el plan es `docs/cesvi/PLAN-CESVI.md`; `docs/cesvi/PROTOTIPO.md` queda como historial.
  - **El prototipo desplegado se queda como está** para la demo con CESVI de esta semana. La versión real se trabaja en ramas y entra a `main` solo con la e2e del prototipo en verde.
  - **Plan v2 (2026-10-21):** René lo cambió el mismo día. El centro es la reconstrucción con física y su 3D a partir de lo que narra el perito; los dictámenes sirven para demostrar que Croquis reproduce lo que CESVI ya analizó, y la comparación con la declaración del conductor queda como complemento opcional (R7). `CLAUDE.md` cambió con él: el visor 3D se reactiva.
  - **Orden:** R0 → R1 → R2 → R3 → R6 → R4 → R5 → R7 → R8 → R9 → R10 → R11.
    - **R6 (carambolas) va antes de R4** (René, 2026-10-21): la evaluación de R4 debe cubrir los 104 dictámenes con 3 o más vehículos y los 144 con más de un impacto (`eval/results/cesvi_corpus_extraccion.json`).
    - **R10** (calidad visual del 3D) y **R11** (video cinematográfico con Blender) van al final.
  - **Cómo quedan las fases C de la v1:**
    - **C0:** pasa a R0. Falta lo nuevo: la descripción de los hechos sin conclusiones, con su revisión de fuga, y lo que concluyó CESVI, estructurado.
    - **C1:** es el módulo de verificación CESVI de R2, con su reproducción (E-C1) ya corrida.
    - **C2–C8:** se reacomodan en R1–R9.
  - **E-R4 contra el título del reporte** (pedido de René, 2026-10-23; rama `feat/r4c-titulo`, ADR 0071; regla congelada en `37b1ffa` antes de mirar la prueba, prueba medida una sola vez):
    - **Prueba congelada** (`eval/results/cesvi_r4c_titulo_prueba.json`):
      - **Contra el título del reporte** (156 de 205 con título comparable):
        - v2: 55.8 %; v1: 48.7 %;
        - línea base «siempre alcance»: 37.2 %;
        - modalidades físicas: 61.6 % (v2), contra 42.0 % de línea base.
      - **Contra la etiqueta de R0**, como siempre (190 de 205):
        - v2: 39.5 %; v1: 34.2 %;
        - línea base: 35.3 %.
    - **Desarrollo:** contra el título, 55.0 % (línea base 33.4 %), 347 de 459 comparables.
    - **Por modalidad, v2 contra el título:**
      - alcance: 72.4 % de 58;
      - lateral: 68.6 % de 35;
      - volcadura: 66.7 % de 9;
      - objeto fijo: 52.9 % de 17;
      - frontal: 50 % de 6;
      - salida del camino: 14.3 % de 7;
      - «otra»: 11.1 % de 18;
      - reversa: 0 de 5.
    - **La regla** (`packages/cesvi/src/titulo-reporte.ts`): la primera cláusula de la frase tras «modalidad de», con reglas en orden. Un título genérico («colisión», «choque») no se compara.
    - **Lectura:**
      - **Contra lo que CESVI escribió en el título,** Croquis gana 18.6 puntos a su línea base. Contra la etiqueta de R0, 4.2.
      - **Siguen débiles:** salida del camino, «otra» y reversa.
  - **Fase actual (2026-10-23): /cesvi V2** (pedido de René con las maquetas `docs/cesvi/rediseno/V2-*`, ADR 0080). Todo caso por igual, incluido AXA: la misma interfaz, los mismos 8 pasos y la misma barra con nombres. Va por partes, cada una con su PR (rama `feat/cesvi-v2`):
    - **Hecho el 2026-10-23 (V2-1 a V2-4, ADR 0080):**
      - el marco, el paso 3 guiado y lo visual (#106);
      - AXA en la misma interfaz, con sus paneles propios;
      - las cinco e2e `@flujo` en verde.
    - **El video demo se regrabó el 2026-10-23 para la interfaz V2.**
      - **Guion y script nuevos:** la lista; AXA en los 8 pasos (el punto de impacto con las poses propuestas, los finales con su flecha, expandir, la reconstrucción y su 3D, la declaración, la correspondencia, los números y la reproducción del reporte con 63.15, 60.27 y 2.39 %); el caso nuevo.
      - **Comando de siempre:** voz Kokoro `ef_dora`, 18 segmentos y 136.6 s de voz.
      - **Resultado:** 3.69 min y 15.6 MB, en `demo/video/croquis-cesvi-demo.mp4` (fuera de git).
    - **R10, las calles reales en el 3D de los casos** (ADR 0081, 2026-10-23):
      - el 3D dibuja la red de OpenStreetMap alrededor del impacto, en el marco de la escena, en lugar de la recta de la plantilla;
      - se piden al marcar el impacto y el 3D las agrega cuando llegan (la física no las espera: la primera consulta a Overpass tardó 42.7 s en local);
      - con la atribución ODbL en la leyenda.
    - **R10, los objetos del lugar** (ADR 0081): árboles, postes y bardas de OpenStreetMap entran al 3D como objetos con fuente «mapa». En México casi no están mapeados (AXA: 0; el cruce de Toluca: 0; Reforma, CDMX: 7), así que el 3D muestra lo que hay.
    - **La entrada de los peritos y las fuentes legibles** (René, 2026-10-23, ADR 0083):
      - **Lo que René vio:** la portada de producción sin «Entrar a Croquis».
      - **Lo que había en producción** (navegador nuevo, 2026-10-23, antes del arreglo): el botón blanco «Entrar a Croquis» → `/cesvi` en el centro y «Cuenta qué pasó» como secundario. La barra de navegación no lo tenía.
      - **La causa:** el service worker servía el HTML de la portada desde su precarga. La versión nueva espera a que se cierren todas las pestañas de la anterior, así que un navegador que ya había abierto Croquis seguía viendo la portada vieja.
      - **El arreglo:**
        - las páginas salen de la precarga: el HTML va primero a la red (sin internet, la copia guardada);
        - la versión nueva del service worker se activa sola y toma las pestañas abiertas (`skipWaiting`, `clientsClaim`); lo estático del despliegue anterior queda aparte para las pestañas que aún lo usan;
        - «Entrar a Croquis» también en la barra («Enter Croquis» en inglés);
        - las fuentes con su etiqueta legible en `/cesvi` («del reporte» en lugar de `dictamen_importado`).
      - **Pruebas:**
        - unitarias: toda fuente del contrato tiene etiqueta;
        - e2e `@flujo`: de la portada a la lista de casos;
        - en el flujo de AXA: ningún identificador de fuente en pantalla;
        - sin red: lo visitado abre su copia.
      - **Verificación en producción** (2026-10-23, `https://croquis-sage.vercel.app`, después del despliegue de #110). Una pestaña de Chromium con perfil persistente, abierta y controlada por el service worker anterior antes del despliegue:
        - **antes:** la barra sin «Entrar a Croquis» (el centro sí lo tenía);
        - **el despliegue** se detectó porque `sw.js` cambió de huella (`54b4f3fd8e` → `b896735431`);
        - **recargas 1 y 2** (a los 3 s y a los 40 s del cambio): todavía la portada anterior, servida por el service worker anterior mientras el nuevo se instalaba;
        - **recarga 3** (a los 71 s): «Entrar a Croquis» en la barra y en el centro (→ `/cesvi`). Al hacer clic en el botón de la barra se abrió `https://croquis-sage.vercel.app/cesvi` con la lista de casos;
        - **las cachés después:**
          - la precarga ya no tiene páginas HTML (162 entradas, ninguna página);
          - `croquis-paginas` tiene las 16 páginas de la demo y lo visitado;
          - `croquis-estaticos-previos` tiene 18 trozos del despliegue anterior.
        - **Desde esta versión,** el HTML va primero a la red: una sola recarga basta después de cada despliegue.
    - **El video demo se regrabó el 2026-10-23 sin el 3D** (René: todavía no se le enseña a CESVI), con las fuentes legibles y «Entrar a Croquis», con el comando de siempre (voz Kokoro `ef_dora`).
      - **Resultado:** 3.96 min y 14.3 MB, en `demo/video/croquis-cesvi-demo.mp4` (fuera de git). Voz: 143.1 s en 19 segmentos; grabación: 240.3 s.
      - **El guion** (`docs/cesvi/video/guion.md`):
        - **El paso 4** ya no dice «y su 3D»: la reconstrucción se ve en el mapa, con cada vehículo moviéndose como lo calcula Croquis.
        - **Una sola frase** cerca del cierre, en su propio segmento (`en-desarrollo`): «La reconstrucción en 3D está en desarrollo».
        - **El cierre** (voz y pantalla) dice «con su reconstrucción y su dictamen», sin «en 3D». La entrada («El perito narra el hecho. Croquis lo reconstruye.») se queda: la reconstrucción se ve en el mapa.
      - **La grabación** no abre «Ver la reconstrucción en 3D» ni la pestaña «3D», ni en AXA ni en el caso nuevo.
      - **Revisión automática** (`revisar.mjs`), de los 19 segmentos, en pantalla y en la voz:
        - **Vista 3D:** ningún segmento la abre. `grabar.mjs` anota cada clic por segmento y si el 3D estaba a la vista o su pestaña seleccionada (`salida/vistas.json`).
          - Ningún clic abrió el 3D, y en ningún segmento estuvo a la vista.
          - Para comprobar que la regla funciona, se le agregó a una copia del registro un clic en `ver-3d` y el 3D a la vista: falla con las dos.
        - **Identificadores internos:** ninguno, ni las fuentes del contrato con guion bajo ni nada con forma de identificador.
        - **«dictamen»:** 45 apariciones distintas, todas el dictamen de Croquis: el paso 8, la barra, «Siguiente: el dictamen», la voz del paso 8 y del cierre, y la leyenda «el dictamen es del perito».
      - **Lo que encontró la grabación anterior:** en el paso 7, la pregunta a CESVI sobre la energía decía «la hoja de cálculo del dictamen», cuando se refiere al reporte de CESVI.
        - **Arreglo:** ahora dice «del reporte» (`packages/cesvi/src/discrepancia.ts`), y la regla de `revisar.mjs` atrapa ese caso.
        - **El prompt de lectura del corpus** (`corpus.ts`) sigue diciendo «dictamen» para los reportes. No se ve en pantalla, y cambiarlo invalidaría las respuestas grabadas. Queda en «Endurecimiento pendiente».
      - **Revisión a ojo:** 57 cuadros (tres por segmento), en tres hojas, más seis cuadros seguidos del tema.
        - **En los pasos 4 a 8,** la tarjeta del escenario muestra el mapa, y los vehículos se mueven entre cuadros.
        - **En AXA,** la Tacoma dice «1,431.083 kg · del reporte».
        - **El tema oscuro** se ve entero hacia los 3.6 s de su segmento.
        - **En el paso 4 se ven, sin abrirse,** el botón «Ver la reconstrucción en 3D» y la pestaña «3D» del escenario: son parte de la interfaz.
    - **R11, el video cinematográfico** (2026-10-23, ADR 0085, rama `feat/r11-blender`):
      - **«Exportar a Blender»:** es el botón de la escena glTF del panel «Exportar» del visor, en `/visor` y en el 3D de `/cesvi`.
        - **La escena** lleva todas las cámaras del visor animadas (la cinematográfica es la principal) y el ambiente del visor: el sol del lugar y la hora, la noche y la niebla.
        - **Al lado del botón** está «Script de Blender», y en «Ver detalle», el comando.
      - **El script** `tools/blender/croquis_render.py` (Blender 5.2 o posterior):
        - **qué hace:** arma la escena con el cielo físico y el sol del visor, y renderiza con EEVEE o Cycles a MP4 o PNG;
        - **la leyenda** de reconstrucción de apoyo va en cada cuadro;
        - **lo que se puede elegir:** la cámara, la resolución, las muestras, un tramo en segundos y la tarjeta de video;
        - **el API** se verificó en Blender 5.2.3 mismo, y la convención del sol del cielo se midió (`eval/results/r11_cielo_blender.json`: 0°, 89° y 269° para 0°, 90° y −90°).
      - **Cómo probarlo:**
        1. En el 3D de un caso, «Exportar a Blender» y «Script de Blender».
        2. En la carpeta de los dos archivos: `blender -b --factory-startup -P croquis_render.py -- croquis-escena-propia.glb`. Las opciones están al principio del script.
      - **Lo que arregló el render de verdad** (en la exportación, con pruebas):
        - **colores blancos:** los materiales con color de nodos (asfalto, llantas) salían blancos;
        - **restos como cubos de un metro:** salían inmóviles en el punto de impacto, porque `Matrix4.decompose` da escala 1 a una matriz de escala cero;
        - **manchas negras en Cycles:** salían sobre la calzada, porque las caras que se enciman en el mismo plano chocan entre sí con la luz.
      - **Render de prueba en la laptop** (`eval/r11_render_laptop.mjs`, `eval/results/r11_render_laptop.json`): la escena de AXA exportada desde la app (5.47 MB).
        - **EEVEE** (480×270, 16 muestras, 61 cuadros): 227.4 s. Blender, 1,414 MB en su pico (17.6 % de la RAM).
          - **La máquina:** de 69.7 % a 96.9 %. EEVEE usa la memoria compartida de la gráfica integrada: en total, unos 2.1 GB de Blender (27 %).
          - **Blender cumple el 70 %, pero la máquina quedó a 3 % del límite,** porque ya estaba al 70 % antes de empezar (Claude Code y el sistema).
        - **Cycles** (320×180, 8 muestras, 10 cuadros): 39.8 s. Blender, 755 MB (9.4 %); la máquina, de 67.3 % a 76.9 %.
        - **La primera medición de Cycles** se detuvo 96 min a la mitad, con el equipo suspendido; se descartó. La medición ahora mantiene despierto el equipo mientras dura (se restaura solo).
        - **Los cuadros, revisados a ojo en los dos motores:** el asfalto con sus rayas, el punto de impacto, los vehículos, los restos de su tamaño y la leyenda en cada cuadro.
      - **Instalado:** Blender 5.2.3 LTS portátil en `D:\dev-cache\tools\blender\blender-5.2.3-windows-x64\` (zip oficial, SHA-256 verificado contra `blender-5.2.3.sha256`).
      - **Pruebas:**
        - las cámaras y el ambiente en el glTF;
        - la cinematográfica a menos de 5 cm de la del visor;
        - los colores planos y los restos animados;
        - 12 pruebas del script con pytest;
        - la e2e de la exportación (no bloquea) revisa las cámaras, el ambiente y que el script se sirva.
      - **Límites** (ADR 0085): el asfalto sale liso (sin el grano procedural) y el piso mojado no se reproduce; de noche no hay focos de la calle; la cámara no lleva profundidad de campo; los vehículos son los del visor hasta R10.
    - **R10, modelos realistas de Sketchfab: candidatos** (2026-10-24, antes de descargar). Búsqueda con el API de Sketchfab (`/v3/search` y `/v3/models`), solo descargables. La licencia se verificó en el detalle de cada modelo (`license.slug`): `by` (CC-BY 4.0) o `cc0`; nada de NC, ND, SA ni de pago. Se descartó todo lo que trae una marca o copia un modelo real reconocible (regla 5).

      | Clase     | Candidato                                                                     | Autor                      | Licencia | Caras                                        | Por qué                                                                                                                                                                                               |
      | --------- | ----------------------------------------------------------------------------- | -------------------------- | -------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
      | Sedán     | **Kiri '10** (elegido)                                                        | Daniel Zhabotinsky         | CC-BY    | 13,035                                       | «Simple generic economy class sedan»: sedán compacto moderno sin rasgos de un modelo real. Texturas PBR, y el mismo autor y estilo que casi todas las clases.                                         |
      | Sedán     | Kiri '94 (alternativa)                                                        | Daniel Zhabotinsky         | CC-BY    | 14,646                                       | Genérico, pero de los noventa.                                                                                                                                                                        |
      | Sedán     | Generic passenger car pack (descartado)                                       | Comrade1280                | CC-BY    | 69,312 (el paquete; menos de 8 mil por auto) | Genérico a propósito, pero con muy poco detalle para R10.                                                                                                                                             |
      | Hatchback | **Sigil '07** (elegido)                                                       | Daniel Zhabotinsky         | CC-BY    | 16,963                                       | Hatchback deportivo genérico, sin un modelo real reconocible.                                                                                                                                         |
      | Hatchback | Ace '11, Compact '07, Milano '95, Lasley '67, Asti Stradale '89 (descartados) | Daniel Zhabotinsky         | CC-BY    | 18–21 mil                                    | Copian modelos reales: Chevrolet Sonic, Smart, Fiat Punto, Mini y Lancia Delta.                                                                                                                       |
      | SUV       | **Urban '10** (elegido)                                                       | Daniel Zhabotinsky         | CC-BY    | 16,577                                       | «Simple generic economy class SUV inspired by european urban design». Las proporciones recuerdan a una SUV urbana europea; se le quita la insignia de la parrilla y el texto de la placa en Blender.  |
      | SUV       | 2010s Compact SUV (alternativa)                                               | MaG80                      | CC-BY    | 14,318                                       | Genérica, pero con materiales planos que se ven de juguete.                                                                                                                                           |
      | SUV       | Lowpoly Generic SUV, Suv de vdv77 y Orange SUV (descartados)                  | mk2design, vdv77, Chenzoss | CC-BY    | 8–30 mil                                     | Traen la parrilla de BMW, copian un Lada Niva o un Ford Bronco.                                                                                                                                       |
      | Pickup    | **Lightbody '90 MD Pickup** (elegido)                                         | Daniel Zhabotinsky         | CC-BY    | 27,092                                       | Pickup de trabajo genérica (chasis comercial), un tipo muy común en México.                                                                                                                           |
      | Pickup    | Conquer '89 Pickup y Doutrive '78 (alternativas)                              | Daniel Zhabotinsky         | CC-BY    | 21–25 mil                                    | Genéricas, pero más viejas.                                                                                                                                                                           |
      | Camión    | **LCT 3000 '07** (elegido)                                                    | Daniel Zhabotinsky         | CC-BY    | 15,846                                       | «Generic Japanese-made small-cabin truck»: camión de caja con cabina sobre el motor.                                                                                                                  |
      | Camión    | LCT 3000 '95 (alternativa)                                                    | Daniel Zhabotinsky         | CC-BY    | 18,947                                       | La misma idea, más viejo.                                                                                                                                                                             |
      | Moto      | **Red motorcycle** (elegido)                                                  | Chenzoss                   | CC-BY    | 38,645                                       | Moto de trabajo de 125 cc, la más común en México. Muchas marcas la hacen con el mismo diseño, así que no es un modelo reconocible. Si trae texto en las calcomanías del tanque, se quita en Blender. |
      | Moto      | Enduro bike (alternativa)                                                     | Zaborchik                  | CC-BY    | 42,681                                       | Moto de campo genérica.                                                                                                                                                                               |
      | Moto      | Las demás (descartadas)                                                       | varios                     | —        | —                                            | Conceptos, ciencia ficción, caricatura, decorados de carreras o copias de Honda, Ducati, Vespa, JAWA o Moto Guzzi.                                                                                    |
      - **La moto cambió al revisarla:** «Red motorcycle» trae una sola malla con la iluminación horneada en un atlas, el emblema azul en el tanque y los colores de un modelo real. Se usó la alternativa, «Enduro bike» (Zaborchik, CC-BY 4.0), sin texturas ni emblemas. El original descartado quedó en `data/raw/sketchfab/descartados/`.

    - **R10, vehículos realistas de Sketchfab: hecho** (2026-10-24, ADR 0086, rama `feat/r10-modelos`):
      - **El pipeline:** `uv run croquis-assets vehicles download|build|check`.
        - Verifica la licencia de cada modelo en el API antes de descargarlo y fija su SHA-256 en `assets/pipeline/sketchfab.lock.json`.
        - Lo prepara en Blender 5.2.3: quita placas y emblemas y deja la estructura del visor.
        - Hace tres versiones con gltf-transform: alta y ultra (KTX2 de 1024 y Draco), ligera para media (KTX2 de 512) y para Blender (WebP).
      - **Limpieza (regla 5):** de cada modelo de Daniel Zhabotinsky se quitaron 3 o 4 objetos: las placas (una decía «KCS 2207 Michigan») y los emblemas (en el camión, «KOROMO», «LCT» y una calcomanía). La lista va en `vehiculos.json`. Las vistas de frente y de atrás de los modelos procesados se revisaron a ojo: sin texto ni emblemas.
      - **Tamaños** (completa / ligera / Blender):
        - sedán: 1.62 / 0.55 / 1.29 MB;
        - hatchback: 1.64 / 0.56 / 1.32 MB;
        - SUV: 1.63 / 0.54 / 1.30 MB;
        - pickup: 1.92 / 0.66 / 1.42 MB;
        - camión: 1.66 / 0.55 / 1.31 MB;
        - moto: 0.22 / 0.21 / 0.22 MB.
      - **En el visor:**
        - **Qué versión baja:** la completa en alta y ultra, la ligera en media; en baja, el paramétrico, sin descargar nada.
        - **Pintura y materiales:** la pintura toma el color del caso; vidrios, llantas, rines, plásticos e interior conservan los del modelo; los faros encienden de noche.
        - **Daño:** el de la zona narrada se hornea sobre la carrocería subdividida a 10 cm; el parabrisas se agrieta y los restos y las defensas se desprenden igual que en el paramétrico.
        - **Clases sin modelo:** van, combi, autobús, tractocamión, bicicleta y scooter siguen paramétricas.
      - **Atribución CC-BY:** en la leyenda del 3D, en el dictamen cuando lleva cuadros del 3D y en la leyenda de cada cuadro del video de R11.
      - **R11:** el script de Blender cambia los materiales de los modelos por los de la versión WebP, que toma del repositorio o del sitio.
      - **Capturas de antes y después** para René en `docs/cesvi/r10/vehiculos-*.jpg`:
        - el antes es producción y el después, esta rama;
        - escenas `alcance`, `lateral_interseccion`, `motociclista` y `nocturno_lluvia`, en alta y ultra, con la cámara cinematográfica y la del daño;
        - `vehiculos-comparacion-*.jpg` pone las dos una sobre otra.
        - **Lectura:** con la cámara del daño se ve el cambio (de cajas a autos con carrocería, rines, espejos y faros, con su deformación). Con la cinematográfica, a la distancia de la toma, se nota poco.
      - **Carga en Chromium sin tarjeta de video** (e2e `vehiculos-modelos.spec.ts`, no bloquea): 4 s en media y unos 30 s en alta, porque alta dibuja cada cuadro por software. En la computadora de la demo se mide en E6.
      - **Instalado** (registrado también en ADR 0086):
        - KTX-Software 4.4.2 en `D:\dev-cache\tools\ktx` (instalador oficial, SHA-256 verificado, sin elevar permisos; no cambió el PATH; dejó su desinstalador en la cuenta del usuario);
        - `@gltf-transform/cli`, `core`, `functions` y `extensions` 4.5.1 como dependencias de desarrollo.

    - **El video demo ya se le entregó a CESVI** (René, 2026-10-24): no se regraba ni se toca salvo que René lo pida.
    - **R10 con modelos de Sketchfab:** en `main` (PR #116, 2026-10-24) y en producción, con los modelos y los decodificadores servidos.
    - **El botón de la computadora de la demo** (2026-10-24, ADR 0087, rama `feat/demo-computadora`):
      - **Qué es:** `EJECUTAR-EN-COMPUTADORA-DEMO.bat`, en la raíz, llama a `tools/demo/computadora-demo.ps1`. La guía para el colaborador es `LEEME-COMPUTADORA-DEMO.md`.
      - **Lo que hace, paso por paso, y si uno falla sigue con los demás:**
        1. revisa Git y Chrome;
        2. baja Blender 5.2.3 portátil de blender.org una vez, con su SHA-256 verificado contra el publicado;
        3. renderiza AXA y la carambola en calidad completa (Cycles con tarjeta de video, si no EEVEE);
        4. mide E6 con `/medicion?auto=1` de producción en un perfil propio de Chrome;
        5. guarda los datos de la máquina;
        6. sube todo a la rama `resultados/computadora-demo-<fecha>`.
      - **`/medicion?auto=1`:** empieza sola y descarga el JSON al terminar; tiene su e2e (`medicion-auto.spec.ts`, no bloquea).
      - **Las escenas** (`demo/escenas-r11/`):
        - **la carambola** canónica;
        - **AXA**, de `tools/demo/escena-axa.mts`:
          - la lectura grabada del reporte;
          - las posiciones de la versión de la evidencia (restos a 15.89 m), orientadas con el rumbo de MEX 15D (14.3°) en el punto ilustrativo;
          - las dos calzadas del tramo de OSM ya versionado;
          - el solver de producción.
          - V2 sale a 63.89 km/h, igual que en el paso 7 (63.90 contra 63.15 de CESVI).
        - Las dos se exportaron del visor en alta, con los modelos de R10.
      - **Arreglos que salieron al probarlo:**
        - **la niebla de Blender:** el nodo tenía mal el nombre y un volumen que dispersa el sol deja el cuadro en blanco. Ahora es `FogExp2` en el compositor, con la profundidad, como three.js;
        - **`redVialFrom` dejaba fuera las carreteras rectas** que cruzan el área sin dos vértices dentro. Ahora entran recortadas; Toluca gana un tramo de Benito Juárez, y las salidas doradas se regeneraron (solo cambia esa calle).
      - **Prueba completa en la laptop** (2026-10-24, a pedido de René; ADR 0087):
        - con `-Prueba` en producción y límite de RAM de 85 % (la laptop ya estaba en 70 %), los 7 pasos salieron bien en 1 min 35 s, con RAM máxima de 78 %;
        - la primera corrida destapó dos fallas, ya arregladas: el script no volvía a la rama de antes y subía videos a medias. También mostró que EEVEE y la medición en alta no caben en 85 %; por eso `-Prueba` usa Cycles en CPU y la medición en baja;
        - la e2e de `/medicion?auto=1` pasó contra producción.
    - **Comentarios de René (2026-10-24), en su orden:**
      1. **Punto 1, los vehículos encimados en el 3D de AXA:** hecho (ADR 0089, rama `fix/contornos-reposo`).
         - **Medición** (`uv run croquis-eval contornos`), desde 0.04 s después de cada impacto hasta el reposo:
           - **antes** (`eval/results/contornos_antes.json`): AXA se traslapaba 1.82 m; con la caja sin deformar, cinco escenas canónicas, con `nocturno_lluvia` en 0.26 m también en el reposo;
           - **después** (`eval/results/contornos.json`): ningún traslape (lo que queda es redondeo, ~10⁻¹⁵ m).
         - **Causas y arreglos:**
           - **AXA no traía zonas del impacto:** el solver ponía los dos frentes, y por eso los dos centros, en el mismo punto. Ahora `especDeExpediente` toma la cara del primer daño de cada vehículo y lo dice en los límites.
           - **El contacto secundario** deshacía el encaje del impacto a 1 m/s, con la caja deformada. Ahora usa la caja sin deformar, que contiene lo que dibuja el 3D, y lo deshace en 0.04 s, en Python y en el port TS, con paridad.
           - **Posiciones finales encimadas del perito:** aviso en los pasos 3 y 4 con «Separarlos», que propone moverlos lo mínimo, más 10 cm.
         - **En la misma pantalla:**
           - **la leyenda** del 3D en `/cesvi` es la de CESVI («Reconstrucción de apoyo · el dictamen es del perito»), en pantalla y en lo que exporta el visor; `/visor?…&leyenda=cesvi` la usa para la escena de AXA del video;
           - **el texto de arriba** ya no queda debajo de la caja del paso en la vista expandida, y el rótulo de CESVI ya no tapa los controles del 3D;
           - **la calidad en la laptop de René** (Chrome, Intel UHD, 1440×800 a 1.5×): la automática va entre media y alta y nunca baja a baja, así que siempre hay modelos (en media, los ligeros de R10). Lo que se veía como cajas: al cambiar de nivel, la escena volvía a los paramétricos mientras llegaba la otra versión. Ahora se queda con los modelos que ya tiene.
         - **Las escenas del botón** (`demo/escenas-r11/*.glb`) se volvieron a exportar con `tools/demo/exportar-escenas.mjs`. **AXA:**
           - B queda en reposo detrás de A, como supone el método de los restos de CESVI;
           - la reconstrucción da V2 a 41.01 km/h y V1 a 39.95 km/h, y el dictamen da 63.15 km/h (ver «Endurecimiento pendiente»);
           - la comparación del paso 7 (el método de CESVI) no cambia.
      2. **Punto 2, las preguntas del hecho:** hecho (rama `feat/preguntas-hecho`).
         - **Una pregunta = un dato:**
           - «tipo de vehículo y masa» pasa a dos preguntas: el tipo (Sedán, Hatchback, SUV, Pickup, Camión, Moto, Otro) y la masa;
           - «qué vehículos y en qué orden» pasa a «¿Qué vehículos chocaron primero?» (con un solo vehículo, «¿Contra qué chocó?», con el tipo de objeto).
         - **Cada pregunta trae su control:**
           - opciones para la zona de contacto, el tipo de vehículo y los vehículos del impacto;
           - número con su unidad para la masa (kg) y los restos (m);
           - sí o no para el impacto que supone Croquis («No, fue otro» lo quita y pregunta cuáles chocaron);
           - «Colocarlo en el mapa» para la posición final;
           - «No sé» va siempre aparte.
         - **«Usar valor típico»** en la masa usa la de su clase, con fuente: la masa media de prueba de NHTSA de E2 (8 clases, con el número de pruebas) y, para la moto, las fichas de fabricante (`packages/cesvi/src/data/masas-tipicas.json`, `data/SOURCES.md`). Queda como supuesto.
         - **Pruebas:**
           - toda pregunta de las 10 lecturas grabadas, y de un expediente al que le falta todo, tiene un control además de «No sé» y pide un solo dato (95 pruebas);
           - la masa típica coincide con E2;
           - cada respuesta deja de estar pendiente;
           - la e2e del caso nuevo contesta el tipo de vehículo y ve el valor típico.
      3. **Punto 3, colocar en el mapa:** hecho (ADR 0090, rama `feat/colocar-mapa`).
         - **Bandeja** con X1, V1, V2…: se arrastran al mapa, dicen en vivo a cuánto quedan del impacto y, al soltarlos, se alinean con la calle más cercana. «Voltear 180°» los da vuelta.
         - **Anillo de giro:** atan2 absoluto 1:1, imán de 15° (Shift libre), Q/E ±5°, botones ±15° y 180°, con captura del puntero y `requestAnimationFrame`. El expediente cambia solo al soltar.
         - **Fantasmas:** las poses que propone Croquis quedan como supuesto, punteadas, con «Aceptar» por vehículo.
         - **Guía animada** de 3 pasos la primera vez, con «No volver a mostrar».
         - **Medición** (`eval/giro-mapa.mjs` → `eval/results/giro_mapa.json`): en la laptop de René, contra producción, 59.9 cuadros por segundo mientras se gira (meta ≥ 30) y 0.281 ms por actualización del anillo.
         - **La e2e del caso nuevo** arrastra V2 de la bandeja, lo gira con el anillo a 90° y acepta el fantasma de V1, todo con el mouse.
      4. **Punto 4, la portada nueva:** hecho (rama `feat/portada-cesvi`).
         - **`/` y `/en`** siguen `docs/cesvi/rediseno/Portada.html` en su orden y con sus textos: el encabezado («Reconstruye el hecho. Defiende el dictamen.»), «El problema», «La prueba» con la tabla de AXA y las cifras, «Cómo funciona», «Nada se inventa / Siempre da lo mismo / La firma es tuya», las preguntas de peritos y el cierre.
         - **Tipografía y colores:** los del sistema de diseño (las fichas de marca son los colores de la maqueta). Las fuentes Anybody y Geist de la maqueta no se usan, por la regla de no copiar tipografías.
         - **Las cifras** se calculan al compilar (`apps/web/src/lib/portada-cesvi.ts`, con prueba contra cada fuente):
           - 671 de `eval/results/cesvi_corpus_extraccion.json`;
           - 205 de `data/cesvi/r4/pagina.json`;
           - 58.3 % y 37.2 % de `eval/results/cesvi_r4c_titulo_prueba.json` (v3);
           - 60.27, 63.15, 63.90 y +1.19 % del caso de AXA (`reproducir`);
           - la modalidad, de `modalidadInferida`.
         - **La animación del encabezado** es la reconstrucción de AXA en 2D, calculada con el solver de producción al compilar: las trayectorias se dibujan y los vehículos se encuentran en la X naranja. Con «reducir movimiento», queda quieta.
         - **Aparece suave al bajar,** pero se ve completa sin JavaScript (solo se esconde lo que está debajo de la pantalla al cargar).
         - **«Entrar a Croquis»** en la barra, el encabezado y el cierre.
         - **La portada de antes** pasa a `/publico` y `/en/publico`, con liga en el pie.
         - **Un cambio a la maqueta:** su ejemplo «ΔV de V2 15 km/h · 13–20» de «Firma el dictamen» no tiene fuente en el caso. En su lugar va la velocidad por restos de AXA, que sí la tiene.
         - **e2e** (`home.spec.ts`, la de flujo): las cifras contra sus archivos, la tabla y la escena; «Entrar a Croquis» desde la barra, el encabezado y el cierre lleva a `/cesvi`, también en inglés; el pie lleva a `/publico`. Las e2e de la portada de antes ahora abren `/publico`.
    - **Verificado en producción** (2026-10-24, https://croquis-sage.vercel.app, con Chrome en la laptop de René a 1440×800 y escala 1.5):
      - **Portada (punto 4):**
        - el encabezado dice «Reconstruye el hecho. Defiende el dictamen.»;
        - las cifras son 671, 205 y 58.3 %;
        - la tabla de AXA da Alcance contra Alcance (coincide), 60.27 contra 60.27 (0.00 %) y 63.15 contra 63.90 (+1.19 %);
        - el cierre lleva a `/cesvi`;
        - `/en` está en inglés;
        - el pie lleva a `/publico`, la portada de antes.
      - **Preguntas (punto 2),** con la narración de ejemplo (la lectura grabada en lugar del API): 8 preguntas, cada una con su control además de «No sé». El impacto supuesto con sí o no; el tipo de V1 y de V2 con sus siete opciones; la masa y los restos con número; las posiciones finales con «Colocarlo en el mapa».
      - **Colocar (punto 3):**
        - la guía sale la primera vez;
        - X1 arrastrado de la bandeja deja dos fantasmas, y «Aceptar V1» acepta el suyo;
        - la distancia en vivo dice «a 48.3 m del impacto»;
        - el anillo deja a V2 en 90°;
        - giro a 59.9 cuadros por segundo.
      - **AXA en `/cesvi` (punto 1):**
        - al soltar V1 y V2 encimados sale «V1 y V2 quedaron encimados en su posición final (3.75 m)», y «Separarlos» lo quita;
        - el 3D lleva la leyenda de CESVI, las calles de OpenStreetMap y los modelos (Lightbody), en calidad automática media;
        - en la vista expandida, la caja del paso ya no tapa el texto.
    - **Resumen para René (portada v3, 2026-10-25): ya está en la URL principal** (#133, https://croquis-sage.vercel.app).
      - **Verificado en producción el 2026-10-25:**
        - `/` y `/en` cargan sin errores de consola;
        - el video corre: `toma-1.mp4` en escritorio y `toma-1-movil.mp4` en celular;
        - los tres «Entrar a Croquis» de cada idioma llevan a `/cesvi`;
        - el pie lleva a `/publico` (`/en/publico` en inglés), que responde.
      - **Capturas en `docs/cesvi/portada-v3/`:** la portada, «La prueba» y «Cómo funciona», en escritorio (1440 × 900) y en celular (Pixel 7).
      - **Qué revisar tú:**
        - las cuatro tomas de fondo: nocturno_lluvia, la carambola, poste y AXA, de noche y con la cámara del daño;
        - los tres textos ajustados («Lo ubicas en el lugar real», la narración de AXA tal cual, «entra como supuesto y queda marcado»);
        - los huevos de pascua: escribe «croquis», o da triple clic al logo, o doble clic en 60.27.
      - **Cuando lleguen los renders de Blender** de la computadora de la demo, sustituyen a estas tomas («Endurecimiento pendiente»).
    - **Portada v3 (2026-10-25, rama `feat/portada-v3`, ADR 0092):** la referencia es `docs/cesvi/rediseno/Portada-v3.html`, copia de la que dejó René en `docs/cesvi/entrante/`.
      - **Qué es:**
        - `components/portada-v3/`, con la estructura, los textos, las tipografías, los colores, las animaciones y los huevos de pascua de la referencia;
        - reemplaza a la portada de CESVI en `/` y en `/en`;
        - `/publico` sigue con la portada de antes, enlazada desde el pie.
      - **Fondo:** la propia reconstrucción de Croquis, de noche, en calidad alta, con los vehículos de R10 y la cámara del daño (`demo/portada/grabar-tomas.mjs`):
        - cuatro tomas de 7.2 s: nocturno_lluvia, la carambola, poste y AXA con «cuadra con el daño medido»;
        - en MP4 H.264, de escritorio y de celular, más un póster por toma (`apps/web/public/portada/tomas.json`);
        - pesos: escritorio 430, 198, 235 y 354 KB; celular 164, 77, 86 y 111 KB;
        - la carambola y AXA son de día en sus escenas: para la toma solo cambia la iluminación;
        - se grabaron una a una, con el exportador de video del visor y ffmpeg;
        - el pie dice «Todo lo que ves es una reconstrucción calculada por Croquis».
      - **Botones:** los tres «Entrar a Croquis» llevan a /cesvi y «Cómo funciona» baja a su sección. No hay enlace a los 205 reportes.
      - **Cifras:**
        - salen al compilar de `eval/results` y de AXA; si falta una, el build falla;
        - el «63.15 → 63.51» es una ilustración de un dígito transpuesto, marcada en el código (`capturaMalCopiada`).
      - **Textos ajustados al mínimo** para que sean ciertos hoy:
        - «Croquis lo ubica en el lugar real» pasa a «Lo ubicas en el lugar real»;
        - la narración de ejemplo es la de AXA tal cual, y se marcan modalidad, vía y ubicación: la lectura no extrae el sentido de circulación;
        - «no lo rellena por su cuenta» pasa a «lo que decidas no dar entra como supuesto y queda marcado así».
      - **Tipografías:**
        - Anybody, Schibsted Grotesk, Martian Mono y Caveat, todas OFL, con `next/font`;
        - `CLAUDE.md` se actualizó con tu aclaración, y las fuentes están registradas en `assets/ASSETS.md`.
      - **Movimiento reducido:** sin video, solo el póster. **En celular:** el video de 640 y la primera toma antes que las demás.
      - **Pruebas:**
        - `components/portada-v3/textos.test.ts`: las cifras, la ilustración, la narración y las tomas;
        - la e2e `@flujo` de `e2e/home.spec.ts`: carga sin errores de consola, los tres botones a /cesvi, inglés, `/publico` y el póster con movimiento reducido.
    - **Resumen para René (AXA, 2026-10-25, el multiarranque): el colaborador ya puede correr el botón.**
      - **El resultado ya no depende de la semilla.** La inversión arranca desde puntos fijos (los mismos en todos los casos), agrupa las soluciones por modo y se queda con la de menor costo (ADR 0091, Python y TS con paridad).
        - Con las 20 semillas de antes, AXA da siempre lo mismo: V2 a 71.56 km/h y V1 a 25.32.
        - Con otra semilla de la evidencia, V2 se mueve 0.77 km/h (de 71.18 a 71.95).
      - **La solución elegida no es la de ~63** (`eval/results/axa_multiarranque.json`):
        - V2 a 71.56 km/h (p10–p90 63.19–95.96) contra 63.15 del reporte por deformación: **+8.41 km/h (+13.32 %)**;
        - V1 a 25.32 km/h (3.73–27.03); sale del impacto a 43.38 km/h contra 60.27 por restos (**−16.89 km/h, −28.02 %**);
        - no se ajustó nada para coincidir.
      - **Ya no hay dos hipótesis en AXA.** Con el mejor ajuste, V2 alcanza la deformación medida y termina a menos de 3 m de su reposo supuesto. Las dos hipótesis de antes salían de un ajuste atascado en un mínimo local. Si otro modo quedara dentro del margen de costo, el paso 4 lo mostraría como hipótesis, con su costo.
      - **El rango** sale de las entradas (medidas, fricción, masas y reposo supuesto) alrededor de la solución elegida, ya no de la dispersión entre semillas. Lo muestran el paso 6, el 3D, las tarjetas y el dictamen.
      - **Tiempo en esta laptop** (Chromium, el Web Worker de producción, `eval/results/axa_tiempo_navegador.json`): el resultado completo pasa de 7.13 s a 4.83 s; la reconstrucción que dibuja el visor llega en 54 ms.
      - **Vuelto a exportar** con la solución elegida (rama `fix/axa-multiarranque`):
        - `demo/escenas-r11/axa.json` y `axa.glb` (16.7 MB);
        - la toma de AXA de la portada (`apps/web/public/portada/toma-4*`).
      - **Cómo lo corre el colaborador:** `git pull` y doble clic en `EJECUTAR-EN-COMPUTADORA-DEMO.bat`; la guía es `LEEME-COMPUTADORA-DEMO.md`.
      - **El rango de V2** lo ensancha sobre todo su reposo, que es un supuesto declarado (±10 m): el reporte no lo da y no se pide (regla del 2026-10-26).
    - **La diferencia de AXA (2026-10-24, rama `fix/axa-diagnostico`, PR #130, ADR 0091):** René pidió resolverla antes de R12a. La reconstrucción daba V2 a 41.01 km/h contra 63.15 km/h del reporte (−35.1 %).
      - **Diagnóstico:**
        - `eval/cesvi_axa_diagnostico.mts`, con el resultado en `eval/results/axa_diagnostico.json`; el del código anterior está en `axa_diagnostico_antes.json`;
        - incluye las entradas, la sensibilidad, los métodos, la comprobación física, los arranques, el paso 6 y las dos hipótesis.
      - **Tres errores, corregidos:**
        1. las C y L del frente de la Tacoma iban duplicadas en su costado;
        2. llegaba solo la profundidad máxima, pareja, y no el perfil C1–C4 ni la rigidez del reporte;
        3. la deformación no entraba a la inversión, porque solo se usaba si los dos vehículos la tenían medida.
      - **Regla general (René, 2026-10-24): lo medido pesa más que lo supuesto.**
        - La deformación medida es una restricción: una banda p10–p90 que fuera de ella pesa 10 veces su σ.
        - Un reposo que el perito marca como supuesto en el paso 3 es evidencia blanda, con ±10 m.
        - Un solo factor global (`PRIORIDAD`), nunca por caso.
        - Si el daño y el reposo supuesto no caben juntos, el paso 4 muestra «Cuadra con el daño medido» y «Cuadra con el reposo supuesto» con sus números, y el perito elige. Lo elegido pasa al paso 6, al 3D y al dictamen.
      - **AXA ahora,** como la reconstruye la app y con su semilla, con la masa de V1 de la ficha técnica de la Silverado 2500 HD 2007 de cuatro puertas (2,562.1 kg, data/SOURCES.md):
        - **Con el reposo de V2 como dato,** el paso 6 da 58.15 km/h (56.48–60.17) contra 63.15 (−5.00 km/h, −7.92 %). Los restos de V1 al salir del impacto dan 41.76 contra 60.27 (−18.51 km/h, −30.71 %).
        - **Con el reposo de V2 marcado como supuesto,** antes del multiarranque había dos hipótesis («cuadra con el daño medido», 63.17 km/h, y «cuadra con el reposo supuesto», 41.73). Con el multiarranque hay una sola: V2 a 71.56 km/h (63.19–95.96; +8.41 km/h, +13.32 %), dentro de 3 m de su reposo supuesto (resumen de arriba).
      - **Por qué los métodos difieren aun sin errores:** el 63.15 es la equivalencia de barrera de la energía de V2 con su masa sola, y el 60.27 hace deslizar a los dos juntos con a = 0.9; el solver calcula la velocidad a la que circulaba, por momento y trayectorias, con llantas que ruedan después del impacto. El reporte no da el reposo de V2 (entra como supuesto del método de restos, ±10 m) ni la masa de V1 (se toma de su ficha técnica, como supuesto).
      - **Antes y después de la regla:**
        - 13 de 13 escenas canónicas dan lo mismo, y la paridad Python/TS sigue en verde (`eval/results/inversion_prioridad.json`);
        - E-R4 con la inversión da idéntico en los 205 (`cesvi_r4_inversion_antes.json` y `_despues.json`): las narraciones no colocan a los vehículos en el mapa.
      - **Completitud de los 671 reportes de C0** (rama `feat/cesvi-completitud`, `eval/results/cesvi_completitud.json`):
        - ninguno trae todo lo que hace falta para reconstruir sin supuestos (0 de 671);
        - el más completo es cesvi-31bfdf3ac3, al que le faltan el punto de impacto y la fricción;
        - AXA queda segundo, y le falta justo la masa de V1 y el reposo de V2;
        - se sigue con AXA y sus dos hipótesis.
    - **R12a, los conductores como agentes (2026-10-25, rama `feat/r12a-conductores`, ADR 0088):**
      - **Qué hace:** antes del impacto, cada conductor percibe (al de adelante, si lo ve con la luz y el clima de la escena), decide (lo que diga el perito, lo que reconstruyó la evidencia o reaccionar a las luces de freno) y actúa (frenar, volantear un carril o seguir).
      - **Contrato 2.2.0:** `vehiculos[].conductor` (tiempo de reacción, decisión e instante, con fuente y rango). Sin `conductor`, nada cambia: las 13 escenas canónicas dan el mismo resultado que antes, salvo la versión del resultado (1.11.0, por el bloque `agentes`).
      - **Dónde:** `solver/croquis_solver/agents.py` (referencia) y `packages/solver-ts/src/agents.ts` (port), con el bloque `agentes` en el resultado completo de los dos.
      - **Listo cuando, medido** (`eval/results/r12a_agentes.json`):
        - **un caso del corpus:** AXA con los conductores como agentes y sin hipótesis da el mismo contacto que la reconstrucción (t = 0, 39.82 km/h relativa), igual en Python y en TS;
        - **una hipótesis que cambia el resultado como dice la física:** si A frena 0.5 s antes, el alcance pasa de 38.51 a 24.51 km/h relativa (−14.00 km/h, −36.36 %) y ocurre 0.29 s después; si volantea en vez de frenar, toca a 50.99 km/h (+12.48 km/h, +32.40 %);
        - **una carambola con la reacción en cadena:** C frena en −2.5 s, B lo ve y frena en −1.4 s, A ve a B y frenaría en −0.3 s, pero alcanza a B antes, a 24.38 km/h relativa contra 10.00 sin la hipótesis (p10–p90 de 21.81 a 25.78 con el tiempo de reacción en su rango).
      - **Pruebas:** `solver/tests/test_agents.py` (los tres criterios, que sin `conductor` no hay agentes y que el mismo caso da lo mismo) y `packages/solver-ts/src/agents.test.ts` (paridad en las cuatro escenas de `fixtures/agentes`).
      - **Cómo probarlo:** `uv run python eval/r12a_agentes.py` y `pnpm --filter @croquis/solver-ts exec vitest run src/agents.test.ts`.
    - **El multiarranque de la inversión (2026-10-25, rama `fix/axa-multiarranque`, ADR 0091):**
      - **Qué cambió:**
        - arranques fijos (el inicial, los del daño y 8 de Halton), 6 evaluaciones cada uno, los 3 mejores modos afinados;
        - dos soluciones son modos distintos solo si hay una loma entre ellas; las de un margen de 0.5 de costo van como hipótesis;
        - el ΔV por daño, con 2000 muestras y semilla fija;
        - el rango, con región de confianza y conjunto activo desde la solución elegida;
        - resultado 1.12.0 (`multiarranque` y `alternativas`).
      - **Escenas canónicas y de inversión** (`eval/results/inversion_multiarranque.json`, contra `main`):
        - 9 de 15 dan las mismas estimaciones;
        - las 6 que cambian encuentran un mínimo de menor costo (los números, en ADR 0091);
        - cambian banderas en 4: `lateral_interseccion` y `axa_alcance` pierden una; `motociclista` y `volcadura` ganan `velocidad_vs_evidencia`;
        - ninguna trae alternativas dentro del margen.
      - **E-R4 con la inversión:** idéntico en las 205 narraciones.
      - **CI:** en Python, el multiarranque hace más lenta la referencia, y regenerar los resultados versionados en una sola prueba pasó de los 10 min de CI. Ahora es una prueba por resultado, y CI corre `pytest -n auto` con `pytest-xdist` 3.8.0 (MIT, instalado con `uv add --group dev`; ADR 0001).
      - **Escena de prueba nueva:** `fixtures/inversion/axa_reposo_lejano`, para que la paridad siga cubriendo las dos hipótesis.
      - **Pruebas:**
        - `solver/tests/test_inversion.py`: arranques fijos, agrupar por modo, el margen y que la solución no dependa de la semilla;
        - `packages/cesvi/src/reconstruccion.test.ts`: un modo dentro del margen va como hipótesis con su costo y sus números;
        - la paridad TS/Python de todos los resultados versionados.
    - **R12a en el paso 6 (2026-10-25, rama `feat/r12a-interfaz`, ADR 0088):**
      - **Qué hace:** en «Los números», «Probar una hipótesis sobre un conductor».
        - El perito elige el conductor, qué hace (frenar, volantear o seguir), cuántos segundos antes del impacto y, si lo sabe, su tiempo de reacción.
        - Croquis simula a todos los conductores en un Web Worker propio y muestra el contacto con la hipótesis y sin ella, con sus números, la diferencia en km/h y en % (solo si el contacto es entre los mismos vehículos), la reacción en cadena y el p10–p90 por el tiempo de reacción.
      - **Cómo probarlo:**
        - en `/cesvi`, un caso reconstruido, paso 6;
        - por ejemplo, la carambola de la e2e: «V3 frena 2.5 s antes» da V2 reaccionando en −1.40 s y V1 en −0.30 s.
      - **Verificado en producción (2026-10-26):** AXA colocado como en la app (`tools/demo/caso-axa-colocado.mts` y `tools/demo/verificar-r12a.mjs`), sin errores en la página. Capturas en `docs/cesvi/r12a/`.
        - El paso 4 reconstruye V2 a 71.6 km/h (63.2–96.0) y V1 a 25.3 (3.7–27.0).
        - En el paso 6, «V2 frena 1.5 s antes del impacto» da sin contacto, a 7.25 m como mínimo. Sin la hipótesis, V2 alcanza a V1 en 0.00 s a 46.24 km/h relativa, el impacto de la reconstrucción.
      - **Pruebas:**
        - `packages/cesvi/src/conductores.test.ts` (5);
        - `apps/web/src/components/cesvi/caso/conductores.test.tsx` (2);
        - la e2e `@flujo` de la carambola, que ahora termina en el paso 6.
    - **Regla de los supuestos (René, 2026-10-26; ADR 0091; rama `fix/supuestos-declarados`):**
      - **Lo que un reporte no trae no existe y no se pide.** Los reportes de CESVI son casos de ejemplo (muchos los elaboró CESVI). Se quitaron de «Bloqueado» las tres filas que le pedían datos a CESVI: el reposo de V2 y las huellas de AXA, la tabla de rigideces A y B y los PDF originales.
      - **Entra como supuesto declarado,** con su justificación y su incertidumbre en el rango:
        - supuesto del método de CESVI;
        - ficha técnica (`data/SOURCES.md`);
        - valor típico de su clase, con su fuente;
        - supuesto del solver.
      - **Una sola lista** (`packages/cesvi/src/supuestos.ts`) va a:
        - el paso 6 («Supuestos declarados»);
        - el 3D (una línea, y el texto del visor ya no dice «valores por omisión»);
        - la bitácora (el Físico escribe con qué supuestos reconstruyó);
        - el dictamen (tabla en la reconstrucción).
      - **En AXA:**
        - la masa de V1 por la ficha de la Silverado 2500 2007 (2,448.5–2,675.7 kg; ±5 % en el rango);
        - el reposo de V2 por el método de restos de CESVI (±10 m);
        - las posiciones iniciales (rumbo ±20°);
        - la fricción (μ 0.55–0.8);
        - las llantas que ruedan después del impacto, con un arrastre de 0.35 de la fricción (fijo; varía con μ).
      - **«No sé» a una pregunta del Físico** deja en la bitácora el supuesto que queda, con su nombre.
      - **Verificado en producción (2026-10-26, #143):** AXA en el paso 6 muestra la tabla con la masa de V1 por ficha técnica, el reposo de V2 por el método de restos (±10 m), las posiciones iniciales, la fricción y las llantas que ruedan; la bitácora del Físico nombra los supuestos. Captura en `docs/cesvi/supuestos/paso6-supuestos.png`; las de R12a y R12b se volvieron a tomar.
      - **Las preguntas del Físico** ya no dicen «hace falta la medida»: si no la hay, queda el supuesto.
      - **Pruebas:**
        - `packages/cesvi/src/supuestos.test.ts` (4; ninguna frase dice «pendiente» ni «falta pedir»);
        - `apps/web/src/lib/dictamen-caso.test.ts` (la tabla en el dictamen);
        - la e2e `@flujo` de AXA, que revisa el supuesto de la ficha técnica en el paso 6.
    - **R12b, agentes especialistas con pizarra (2026-10-26, rama `feat/r12b-pizarra`, ADR 0093):**
      - **Qué hace:** el caso tiene una pizarra (`packages/cesvi/src/pizarra.ts`) con ocho agentes y un coordinador que, en cada paso, le da el turno al primero que tiene algo que hacer. Los agentes son el Lector IA, el Verificador de citas, el Validador, el Preguntador, el Físico, el Verificador CESVI, el Comparador y el Redactor.
        - **Coordinación real:** el Verificador de citas rechaza los datos que no están en la narración y le pide al Lector releer, con esas citas. Cuando la física no cuadra, el Físico le pide evidencia al Preguntador: la posición final o las huellas de frenado.
        - **La IA solo lee:** los números los calculan el solver y el método de CESVI.
      - **Listo cuando, medido:**
        - **E-R4:** 205 de 205 narraciones con los mismos números, antes y después (`eval/results/r12b_r4_igual.json`). El Verificador pidió releer en 2; sin relectura grabada se siguió con lo verificado.
        - **La bitácora sale en el dictamen,** en la trazabilidad, y en el paso 4.
        - **Mismo caso, misma bitácora:** lo prueba `pizarra.test.ts`.
      - **Verificado en producción (2026-10-26):** AXA colocado como en la app (`tools/demo/verificar-r12a.mjs`), sin errores en la página. Captura en `docs/cesvi/r12b/paso4-bitacora.png`.
        - La bitácora del paso 4: el perito abre el caso y pide reconstruir; el Físico escribe V2 a 71.56 km/h (63.19–95.96) y V1 a 25.32; el Verificador CESVI, la EBS de V2 a 63.90 km/h; el Comparador, que la modalidad coincide con la de CESVI.
        - **Corregido al verificar** (#141): en un caso que abre con su escena ya leída, el Lector intentaba leer y dejaba un falso «No se pudo leer la narración».
      - **Resumen para René (R12, 2026-10-26): PLAN-CESVI queda completo.**
        - **R12a:** en el paso 6, «Probar una hipótesis sobre un conductor». En AXA, «V2 frena 1.5 s antes» da sin contacto (a 7.25 m como mínimo), contra el alcance a 46.24 km/h relativa sin la hipótesis.
        - **R12b:** los módulos del caso son agentes sobre una pizarra, con su bitácora en el paso 4 y en el dictamen. E-R4 da los mismos números en las 205 narraciones.
        - **Qué necesito de ti:** la rama `resultados/computadora-demo-<fecha>`, para integrar los videos de R11 y E6.
      - **Cómo probarlo:**
        - en `/cesvi`, un caso nuevo: «Leer la narración», reconstruir y abrir «Bitácora de los agentes» en el paso 4;
        - el dictamen la lleva al final, en la trazabilidad.
      - **La bitácora se guarda con el caso** (2026-10-26, rama `feat/bitacora-con-el-caso`; «Endurecimiento pendiente»):
        - «Guardar en este equipo» y el archivo descargado la llevan en el campo opcional `bitacora` (los archivos de antes abren igual, con la bitácora vacía);
        - al reabrir, la pizarra sigue después de lo guardado, con la numeración que sigue;
        - de un archivo editado a mano se quedan solo los mensajes con forma de mensaje.
        - Pruebas: `caso-guardado.test.ts` (2) y `pizarra.test.ts`; revisado en local abriendo un caso guardado con bitácora.
      - **La hipótesis elegida se guarda con el caso** (2026-10-26, rama `feat/hipotesis-con-el-caso`; «Endurecimiento pendiente», ADR 0091):
        - el campo opcional `hipotesis_elegida` del archivo y de «Guardar en este equipo»; al reabrir y reconstruir se aplica si esa hipótesis sigue existiendo;
        - elegir una hipótesis queda en la bitácora («Elige la hipótesis «…»»), así que va en la trazabilidad del dictamen.
        - Prueba: `caso-guardado.test.ts` (una clave que no es de hipótesis se ignora).
      - **Pruebas:**
        - `packages/cesvi/src/pizarra.test.ts` (7);
        - `apps/web/src/lib/dictamen-caso.test.ts` (la bitácora en el dictamen);
        - la e2e `@flujo` del caso nuevo, que ahora revisa la bitácora en el paso 4.
    - **Siguiente paso concreto:**
      - PLAN-CESVI queda completo (R0 a R12b); sigue la prioridad alta de «Endurecimiento pendiente»;
      - cuando aparezca la rama `resultados/computadora-demo-<fecha>`, integrar los videos de R11 y E6 en alta y ultra («Bloqueado»).
    1. **V2-1, marco:**
       - **la barra:** los nombres de los 8 pasos siempre, «← Casos», la barra de avance arriba y los pasos futuros cerrados hasta completar lo obligatorio;
       - **los botones:** «Siguiente: el hecho →», desactivado y diciendo qué falta (`lib/pasos-caso.ts`, con pruebas);
       - **el mapa:** una tarjeta lateral en los pasos que no son de mapa, más grande en el lugar y la reconstrucción, «Expandir» a pantalla completa con el panel flotante y «Contraer · Esc»;
       - **dónde abre el mapa:** en el lugar del caso, o pide buscarlo;
       - **los reportes de la reproducción** toman el impacto de las conclusiones de CESVI (fuente `dictamen_importado`); el paso 7 usa la comparación medida en E-R4;
       - **la portada:** «Entrar a Croquis».
    2. **V2-2, el paso 3:**
       - la lista guiada (punto de impacto, dónde quedó cada vehículo, lo opcional aparte);
       - el elemento activo con dos pasos;
       - el rumbo con una flecha sobre el mapa (escribirlo es opcional);
       - los modos «Colocar», «Mover mapa» y «Medir» (en «Colocar» el mapa no se arrastra; Espacio lo mueve);
       - del punto de impacto, Croquis propone las poses de impacto con las zonas de contacto y la dirección de la calle, generalizando `proponerVersiones` a N vehículos.
    3. **V2-3, más visual:**
       - tarjetas con la silueta de cada vehículo vista desde arriba;
       - el anillo de avance;
       - «+ Agregar masa» en lugar de «falta»;
       - el detalle técnico en «Ver detalle».
    4. **V2-4, AXA en la misma interfaz:** su expediente (`expedienteDelRecorrido`) y lo que solo él tiene (la versión declarada, la reproducción de los cálculos del reporte, la comparación fila por fila) como paneles de sus pasos. Sale el recorrido propio; se reescribe su e2e y se regraba el video.
    5. **e2e:**
       - colocar en el paso 3 sin arrastrar el mapa;
       - expandir y contraer;
       - «Siguiente» no avanza sin lo obligatorio.
    - **Luego, R10.**
  - **Antes (2026-10-23): R10, la calidad visual del 3D; primera parte hecha** (ADR 0077, rama `feat/r10-calidad-visual`):
    - **Efectos en alta y ultra:** TRAA, profundidad de campo en la cámara cinemática y desenfoque de movimiento en el impacto; en ultra, además, reflejos en pantalla. Baja y media no cambian.
    - **Capturas de antes y después** en `docs/cesvi/r10/`.
    - **Resultado:** el cambio se nota poco. Lo grande de R10 (vehículos realistas, escenario, la escena nocturna) espera la fuente de los modelos («Bloqueado»).
    - **La noche con alumbrado** ahora ilumina igual con o sin el campo aparte. La escena `nocturno_lluvia` sigue oscura a propósito: es la visibilidad de la lluvia fuerte de noche (ADR 0077).
    - **HDRI: no se usa** (ADR 0077). El cielo físico del lugar y la hora del hecho ya da la luz y los reflejos; un HDRI traería otro sol.
    - **Siguiente paso concreto sin René:** el escenario del lugar real en alta y ultra (banquetas, camellones, vegetación y postes de OpenStreetMap), sobre el modelo de vía de F8d.
    - **/cesvi unificado** quedó en `main` (#102, ADR 0079): la lista de casos y todo caso en el mismo recorrido; las cinco e2e `@flujo` en verde.
    - **El video demo se regrabó** el 2026-10-23 con el comando de siempre (`voz.mjs`, `grabar.mjs` y `montar.mjs`, voz Kokoro `ef_dora`) y ya sigue el flujo nuevo: AXA desde la lista y el caso nuevo en el recorrido. Dura 3.47 min (19.7 MB) y está en `demo/video/croquis-cesvi-demo.mp4`, fuera de git como antes.
    - **El cierre del guion** dice ahora lo que ya hay («todo caso en el mismo recorrido…, con su 3D y su dictamen») en lugar de «lo que sigue: el 3D».
    - **Siguiente paso concreto:** R10 (rama `feat/r10-calidad-visual`, con los efectos de cine a medias: `packages/viewer/src/cinematic-fx.ts`; siguen TRAA, SSR, profundidad de campo y desenfoque en `PostEffects`, ADR 0077) y regrabar el video demo con el comando de siempre.
    - **Plan de la unificación:**
      1. **`/cesvi` es la lista de casos:** «Caso nuevo», «Cargar un reporte», los casos guardados en este equipo (`localStorage`) y los de ejemplo (AXA A2010930 y los reportes de la reproducción).
      2. **Rutas nuevas:**
         - `/cesvi/casos/a2010930` (AXA);
         - `/cesvi/casos/nuevo`;
         - `/cesvi/casos/importar`;
         - `/cesvi/casos/reporte/[id]`;
         - `/cesvi/casos/guardado/[id]`.
           Las viejas (`/cesvi/caso`, `/cesvi/importar`, `/cesvi/reproduccion/[id]`) redirigen en `next.config.ts`.
      3. **La misma barra del recorrido** (pasos, Presentar / Trabajar, tema) en un componente compartido, para AXA y para los casos de expediente.
      4. **Los casos de expediente usan los 8 pasos del recorrido:**
         1. el caso (o la carga del reporte);
         2. el hecho (narración y preguntas);
         3. el lugar (mapa, colocar);
         4. la reconstrucción (solver, 3D, carambolas, declaración);
         5. los daños;
         6. los números (verificación CESVI y velocidades);
         7. contra el reporte de CESVI (solo si hay reporte: `comparar()` de E-R4);
         8. el dictamen y guardar el caso.
            El mapa se queda montado todo el recorrido; los cuadros del 3D se capturan una vez para el dictamen.
      5. **AXA** conserva todo lo que muestra hoy en sus 8 pasos.
      6. **«Reproducción de reportes»** se queda como página de evidencia; cada reporte abre su caso.
      7. **e2e:**
         - AXA desde la lista;
         - caso nuevo hasta el dictamen;
         - importar un reporte y abrirlo en el recorrido.
  - **Antes (2026-10-23): la prioridad alta de «Endurecimiento pendiente», después R10.** R9 quedó en `main` (#97, ADR 0073) y espera la revisión visual de René («Bloqueado»). Los puntos 1 (las calles del mapa en el croquis del dictamen, ADR 0074), 2 (la validación guardada con el caso, ADR 0075) y 4 (las modalidades flojas, R4d, ADR 0076) están hechos. El punto 3 espera los PDF originales («Bloqueado»). **Siguiente paso concreto:** R10, la calidad visual del 3D.
  - **R9** (pase de diseño de lo nuevo de R0–R8, endurecimiento y lo que diga CESVI). R8 quedó lista el 2026-10-23 (rama `feat/r8-dictamen`, ADR 0072); R7 y R4b, el 2026-10-22. La voz del video quedó aprobada por René el 2026-10-23.
    - **Siguiente paso concreto:** el pase de diseño con las maquetas de `docs/cesvi/rediseno/`, el modo Presentar / Trabajar y los temas, en este orden:
      1. el visor 3D en el recorrido;
      2. la lista de casos;
      3. cargar un reporte;
      4. reproducción de reportes;
      5. carambolas;
      6. comparación;
      7. dictamen.
         Al terminar, pedir a René la revisión visual.
    - **Resumen de R9 para René** (ADR 0073; pendiente: su revisión visual):
      - **Qué quedó:**
        - **«Caso nuevo», «Cargar un reporte» y «Reproducción de reportes»** van ahora en el marco del recorrido:
          - la barra con la marca y la navegación entre las cuatro pantallas;
          - Presentar / Trabajar;
          - el tema recordado por modo (claro al trabajar, oscuro al presentar);
          - la leyenda de reconstrucción de apoyo.
        - **«Caso nuevo» al presentar** oculta los controles de edición (preguntas, herramientas del mapa, entradas de la declaración y del dictamen). Muestra la narración como texto, los resultados, el 3D, la comparación y las descargas. El mapa sigue al tema.
        - **«Reproducción de reportes»:**
          - la modalidad contra el título del reporte (55.8 %) y contra la etiqueta de R0 (39.5 %), lado a lado;
          - los otros ejes en tarjetas;
          - la lista compacta con la columna del título, filtros por modalidad y por si coincide, de 40 en 40.
        - **«Cargar un reporte»:** zona para elegir o arrastrar el archivo.
        - **El recorrido de AXA:** «Ver la reconstrucción en 3D» en el paso 4 abre, a pantalla completa, la versión de la evidencia con el solver.
      - **Pruebas:**
        - 5 unitarias nuevas: el marco, y el caso del recorrido en 3D;
        - las cinco e2e `@flujo` en Chromium, en verde, con el 3D del recorrido y los filtros de la reproducción.
      - **Cómo revisarlo:** en `/cesvi/caso`, `/cesvi/importar`, `/cesvi/reproduccion` y en el paso 4 de `/cesvi`:
        1. cambia entre Presentar y Trabajar y el tema;
        2. en «Caso nuevo», usa la narración de ejemplo y reconstruye antes de pasar a Presentar.
      - **Qué necesito de René:** la revisión visual. Con sus comentarios se cierra R9 y se empieza la prioridad alta de «Endurecimiento pendiente» (las calles del mapa en el croquis del dictamen).
    - **Plan de R9** (rama `feat/r9-diseno`, ADR 0073). Las capturas del estado de partida (2026-10-23) muestran:
      - **El recorrido de `/cesvi`** tiene el sistema (grafito, barra con la marca, Presentar / Trabajar, tema recordado).
      - **«Caso nuevo», «Cargar un reporte» y «Reproducción de reportes»** salen en claro fijo (`data-tema="claro"`), sin barra, sin modos y sin forma de ir de una a otra.
      - **«Reproducción de reportes»** es una tabla de 205 renglones sin jerarquía.
      - **Pasos:**
        1. **Marco común** (`MarcoCesvi`) para las tres pantallas nuevas:
           - la barra del recorrido con la marca;
           - navegación entre el recorrido, «Caso nuevo», «Cargar un reporte» y «Reproducción de reportes»;
           - Presentar / Trabajar y el tema recordado por modo (`preferencias-cesvi`);
           - la leyenda de reconstrucción de apoyo al pie.
        2. **«Caso nuevo»** en los dos modos:
           - **Trabajar** (por omisión: es la herramienta de trabajo) con todo lo que se edita.
           - **Presentar** sin los controles de edición: la narración, lo que leyó Croquis, la reconstrucción, el 3D, la comparación y el dictamen.
        3. **«Reproducción de reportes»** con jerarquía:
           - la modalidad contra la etiqueta de R0 y contra el título del reporte, lado a lado (ADR 0071);
           - filtros por modalidad y por si coincide;
           - renglones compactos con enlace al caso.
        4. **«Cargar un reporte»** con el selector de archivo del sistema, y el caso de «Reproducción» en el marco.
        5. **El 3D en el recorrido de AXA:** la reconstrucción del solver con las posiciones del perito del paso 4.
        6. **Pruebas:** las e2e de cada flujo siguen en verde. Una prueba unitaria de la navegación del marco. Capturas de antes y después para la revisión de René.
  - **Resumen de R8 para René** (ADR 0072):
    - **Qué quedó:** en «Caso nuevo», después de reconstruir, el panel «Dictamen».
      - **El perito escribe su conclusión,** valida con su nombre y descarga el PDF o el Word, con el mismo contenido.
      - **Lo que lleva el documento:**
        - la narración;
        - los vehículos y los daños;
        - las velocidades con su rango p10–p90 (y al impacto p10–p50–p90);
        - lo que la reconstrucción no cubre;
        - el croquis a escala, dibujado con las trayectorias del solver;
        - tres cuadros del 3D (antes del impacto, en el impacto y en reposo) si abrió el 3D;
        - la verificación con el método de CESVI y lo que le falta;
        - la comparación con la declaración si la usó;
        - la trazabilidad: método, huella de las entradas, quién validó y cuándo.
      - **Sin validar,** sale como borrador.
      - **Con la casilla,** en el orden de los reportes de CESVI: título con la modalidad, objetivos, fundamentos, características, observación de daños, lugar, consideraciones, conclusiones y validación.
    - **Pruebas:**
      - 5 unitarias del contenido;
      - la e2e `@flujo` de «Caso nuevo» valida, pide la estructura de CESVI y descarga el PDF (con el croquis y los tres cuadros del 3D como imágenes) y el Word.
    - **Cómo probarlo:** en `/cesvi/caso`:
      1. reconstruye y abre el 3D;
      2. escribe una conclusión y tu nombre, y pulsa «Validar»;
      3. descarga el PDF o el Word.
    - **Límites** (ADR 0072):
      - el croquis es el dibujo a escala, sin las calles del mapa;
      - no hay borrador de consideraciones con Claude;
      - la validación no se guarda con el caso.
    - **Qué necesito de René:** nada nuevo.
  - **Resumen de R7 para René** (ADR 0070):
    - **Qué quedó:** en «Caso nuevo», después de reconstruir, el panel plegado «Comparar con la declaración del conductor · opcional».
      - **El perito pega la declaración** y elige qué vehículo conducía el declarante.
      - **Claude la lee** con los vehículos del caso: maniobras, velocidad declarada, caras de contacto y dónde quedó. Cada dato va con su cita revisada contra el texto.
      - **Croquis simula esa versión** con el mismo solver: mismo lugar y punto de impacto, sin las posiciones finales del perito.
      - **«Qué cambia entre versiones»** muestra, por vehículo:
        - la velocidad declarada contra el rango que fija la evidencia;
        - la posición final;
        - la zona de contacto;
        - la dirección de la deformación;
        - la altura.
      - **En el 3D** la versión declarada va como fantasma sobre la reconstrucción, o «Comparar lado a lado».
      - **La sugerencia** sale solo si el perito la pide, y él la confirma o la descarta. Habla de compatibilidad de los daños y la evidencia con la versión, no de personas.
    - **El caso de la e2e** (el de ejemplo, con la declaración sintética del conductor del Camaro):
      - dice que lo golpearon en el costado **izquierdo**, y los daños de V2 están a la derecha;
      - declara 40 km/h, y la evidencia fija de 17.9 a 24.4 km/h;
      - Croquis muestra las tres diferencias, con su fuente.
    - **Pruebas:**
      - 7 unitarias de la lectura, la escena declarada, la comparación y la sugerencia;
      - la e2e `@flujo` de «Caso nuevo» compara la declaración en 3D (fantasmas y lado a lado) y descarta la sugerencia.
    - **Gasto de API:** 0.0146 USD (la lectura grabada de la e2e).
    - **Cómo probarlo:** en `/cesvi/caso`:
      1. usa la narración de ejemplo, coloca a los vehículos y reconstruye;
      2. abre el panel y pega una declaración;
      3. «Leer y comparar», y luego «Ver la reconstrucción en 3D».
    - **Límites** (ADR 0070):
      - la versión declarada conserva la geometría del impacto de la evidencia;
      - el croquis 2D no la dibuja;
      - una declaración por vez.
    - **Qué necesito de René:** nada nuevo.
  - **Plan de R7** (rama `feat/r7-declaracion`, ADR 0070):
    1. **Lectura de la declaración** (`declaracion-caso-v1`). El perito pega la declaración y dice qué vehículo conducía el declarante. Claude la lee con las filas del corpus, con los vehículos del caso en el mensaje:
       - la maniobra de cada vehículo;
       - la velocidad declarada;
       - la cara de contacto;
       - dónde dice que quedó.
       - Cada cita y cada número se revisan contra el texto, como en R1.
    2. **La versión declarada** (`especDeclarada`): la escena de la reconstrucción con lo que declara el conductor (maniobras, velocidades y caras de contacto), sin las posiciones finales del perito. El solver la simula hacia adelante.
    3. **«Qué cambia entre versiones»** (`compararDeclarada`), fila por fila, con su fuente:
       - velocidad declarada contra la reconstruida;
       - posición final;
       - zona de contacto esperada contra la observada;
       - indicadores de correspondencia de daños: dirección, zona y altura.
    4. **Sugerencia:** solo si el perito la activa. Él la confirma o la descarta. Sin culpas y sin decir quién miente.
    5. **«Caso nuevo»:** un panel opcional después de la reconstrucción. La versión declarada entra al visor como hipótesis: superpuesta (fantasmas) o lado a lado, con lo que ya tiene el visor (F7).
    6. **Pruebas:**
       - unitarias de la lectura, la escena declarada y la comparación;
       - la e2e `@flujo` carga una declaración, con su lectura grabada, y la compara en 3D.
    - **Costo de API:** solo la lectura grabada de la e2e (~0.03 USD).
    - **Riesgos:**
      - un conductor que nombra los vehículos de otra forma («la camioneta», «el taxi»): por eso la lectura recibe los vehículos del caso;
      - una declaración sin velocidad: la versión declarada usa la de la reconstrucción y lo dice.
  - **Resumen de R4b para René** (rama `feat/r4b-mejora`, ADR 0069; reglas congeladas en `29b67ab` antes de leer la prueba, medida una sola vez):
    - **Prueba congelada, v1 contra v2** (`eval/results/cesvi_r4b_comparacion.json`; 205 narraciones, 190 con modalidad concluida):

      | Eje                                  | v1         | v2         | Línea base                 |
      | ------------------------------------ | ---------- | ---------- | -------------------------- |
      | Modalidad (todas)                    | 34.2 %     | 39.5 %     | 35.3 % («siempre otra»)    |
      | Modalidades físicas (sin «otra»)     | 52.8 %     | 59.3 %     | 37.4 % («siempre alcance») |
      | Sin inferir                          | 36         | 10         | —                          |
      | Zonas de contacto (exhaustividad)    | 69.2 %     | 71.2 %     | —                          |
      | Zonas de contacto (precisión)        | 59.7 %     | 61.3 %     | —                          |
      | Primer impacto                       | 63.7 %     | 68.1 %     | —                          |
      | Secuencia completa                   | 49.6 %     | 51.1 %     | —                          |
      | Posiciones finales que tiene Croquis | 53.4 %     | 50.0 %     | —                          |
      | Velocidades por deformación          | 0 de 5     | 0 de 5     | —                          |
      | Reconstruidas y en 3D                | 205 de 205 | 205 de 205 | —                          |

    - **Por modalidad en la prueba** (exhaustividad v1 → v2; entre paréntesis, de lo que predice la v2, cuánto acierta):
      - **Volcadura:** 20 % → 60 % (40 %).
      - **Objeto fijo:** 35.3 % → 52.9 % (30 %).
      - **Alcance:** 73.9 % → 78.3 % (63.2 %).
      - **Frontal:** 66.7 % → 83.3 % (35.7 %).
      - **Lateral:** 68 % → 64 % (28.1 %).
      - **Salida del camino:** 20 % → 10 % (33.3 %).
      - **Reversa:** 0 → 0 de 9 (predice 1, falla).
      - **«Otra»:** 0 % → 3 %; predice «otra» 3 veces y acierta 2.
    - **Qué subió y qué no:**
      - **Sube:**
        - la modalidad física, que gana 21.9 puntos a su línea base;
        - volcadura y objeto fijo;
        - los casos sin inferir (de 36 a 10);
        - un poco la secuencia y las zonas.
      - **No sube:**
        - la modalidad con «otra» apenas pasa la línea base (+4.2 puntos);
        - lateral y salida del camino bajan;
        - las posiciones finales bajan 3.4 puntos;
        - la reversa y las velocidades se quedan en cero.
      - **En desarrollo la v2 daba 45.5 % y 65.1 %.** En la prueba da 39.5 % y 59.3 %: las reglas de un vehículo se ajustaron con 136 casos de desarrollo y generalizan peor de lo que prometían.
    - **Por qué no más** (medido en desarrollo y en los textos):
      - **«Otra»:** es el 35 % de la prueba, y la etiqueta de R0 mezcla hechos sin choque con choques que el título del propio reporte nombra (auditoría, `eval/results/cesvi_r4b_auditoria_otra.json`).
        - En la prueba, de 67 «otra», 11 son hechos sin choque, 30 llevan título de choque (18 laterales o perpendiculares, 7 alcances…) y 25 no se pueden clasificar.
        - Croquis solo predice «otra» con evidencia de un hecho sin choque, para no regalar aciertos.
      - **Reversa:** las narraciones de R0 no dicen que alguien retrocedía (0 de 16 en desarrollo), porque R0 quitó la dinámica y las declaraciones.
      - **Velocidades:** las narraciones casi no traen el ancho dañado L; sin L no hay McHenry, y Croquis no lo inventa.
    - **Carambolas** (E-R6 v2, `eval/results/cesvi_r4b_carambolas_{desarrollo,prueba}.json`):
      - en la prueba ocurren 21 de 31 impactos posteriores (v1: 2 de 32);
      - en desarrollo, 43 de 55 (v1: 5 de 56);
      - las 33 escenas de la prueba son válidas y van en 3D.
      - **Qué mide:** el impacto ocurre porque Croquis coloca al vehículo en la trayectoria del que lo golpea, como supuesto. Se mide que la secuencia narrada se reproduce, no que las posiciones sean las reales.
    - **Medidas a sus campos:**
      - **Corpus de C0** (671 reportes):
        - daños con C: de 4 a 8;
        - daños con C y L: de 1 a 2;
        - vehículos con masa: de 31 a 42, todas en kg;
        - rigidez: de 1 a 2.
      - **E-R5 en la prueba** (`eval/results/cesvi_r4b_importar.json`):
        - listos para reconstruir: 205 de 205 (v1: 204);
        - masa: 3.4 % de los vehículos (v1: 2.4 %);
        - C y L: 0 %.
      - **El techo lo pone el dato:** 8 de 671 reportes traen C1 y C2 con números en su texto.
    - **Reversa:**
      - el solver ya avanza en reversa con el frente en su lugar (Python y TS, escena canónica `reversa`, paridad en las 13);
      - la lectura marca la maniobra narrada y la escena la pasa.
    - **Gasto de API de R4b:** 11.25 USD.
      - C0 v4: 2.668 USD;
      - piloto: 0.2453 USD;
      - desarrollo: 5.6738 USD;
      - prueba: 2.6626 USD.
    - **Cómo probarlo:**
      - `/cesvi/reproduccion` muestra la v2;
      - en «Caso nuevo», una narración que diga «el vehículo A retrocedía» reconstruye la reversa;
      - una carambola sin posiciones coloca al tercero y su impacto ocurre.
    - **Qué necesito de René:** decidir si E-R4 debe medirse también contra el título del reporte, además de la etiqueta de R0. La auditoría dice que la etiqueta «otra» de R0 no es lo que CESVI escribió en 30 de 67 casos de la prueba. Cambiar la etiqueta sería cambiar la medición, así que no lo hice sin preguntar.
  - **Lo que se hizo en R4b** (plan y bitácora):
    - **Por qué:** E-R4 v1 no sostiene «Croquis llega a lo mismo que CESVI». En la prueba, la modalidad queda en 34.2 % contra 35.3 % de la línea base «siempre otra». Además:
      - reversa: 0 de 9;
      - objeto fijo: 35.3 %;
      - salida del camino y volcadura: 20 %;
      - velocidades por deformación: 0 de 5.
    - **Reglas del juego:**
      - Se ajusta solo con desarrollo.
      - Las reglas se congelan en un commit antes de leer y medir la prueba, que se mide una sola vez.
      - Se publican v1 y v2 lado a lado: los resultados de v1 se quedan como están.
    - **Lo que ya se midió en desarrollo antes de cambiar nada** (los textos crudos y las narraciones de R0):
      - **Medidas:** los reportes casi no las traen en el texto. De 671, 8 tienen C1 y C2 con números, 47 masas en kg y 6 la rigidez; 80 remiten a imágenes que el Markdown perdió. De 459 narraciones de desarrollo, 9 traen C1… con números. El techo de las velocidades por deformación lo pone el dato, y se va a reportar así.
      - **«Otra» en las conclusiones de R0:** en desarrollo, 131 de 459. Muchas tienen otro título en el propio reporte («ALCANCE», «COLISIÓN PERPENDICULAR», «IMPACTO LATERAL POR MANIOBRA EN REVERSA»). Solo una parte son hechos sin choque entre vehículos: incendio, inundación, corte de circulación, bache, desprendimiento de piezas.
      - **Reversa:** el solver gira la trayectoria 180° y el cuerpo la sigue, así que el vehículo choca con el frente. Además, `especDeExpediente` no pasa la maniobra y todo va como «recto».
      - **Carambolas:** sin posiciones del perito, la disposición es la genérica, y 7 de 88 impactos posteriores ocurren (E-R6, sobre todo el corpus).
    - **Plan:**
      1. **Medidas a sus campos:**
         - lectura de cada Ck como el último número de su tramo («C1 = 85 – 45 = 45 cm = 0.45 m» → 0.45 m);
         - las entradas de los cálculos (C, L, masa, A y B) pasan a los campos del vehículo y del daño;
         - prompts `escena-narracion-v2` y `corpus-cesvi-v4`, con masa y rigidez en el vehículo y las medidas en el daño;
         - se vuelven a leer con C0 v4 solo los reportes cuyo texto trae medidas.
      2. **Reversa:**
         - el solver separa el sentido de marcha del rumbo del frente (Python primero, luego el port TS, con pruebas de paridad);
         - la lectura marca la maniobra del vehículo y la escena la pasa;
         - el que retrocede se coloca delante del punto de impacto.
      3. **Modalidad:**
         - reglas para objeto fijo, salida del camino, volcadura y reversa, ajustadas con todas las lecturas de desarrollo;
         - «otra» solo con evidencia positiva de un hecho sin choque (incendio, inundación, bache…), y se publica la precisión de esas predicciones para que no regale aciertos;
         - una auditoría (solo informativa) de la etiqueta «otra» de R0 contra el título del reporte.
      4. **Carambolas:** colocar a los vehículos con el orden de los impactos, las caras de contacto y los detenidos que dice la narración, en lugar de la disposición genérica. E-R6 v2 se mide en desarrollo y prueba por separado, y v1 se recalcula en esa misma partición.
      5. **Reporte:** congelar, leer la prueba con v2, medir una vez y publicar v1 y v2 por modalidad contra las líneas base (ADR 0069).
    - **Costo estimado de API** (antes de enviar se estima con el contador de tokens y se anota el real):
      - desarrollo con `escena-narracion-v2`: 459 narraciones a ~0.018 USD (lo que costó cada lectura de prueba en v1), ~8.2 USD;
      - prueba: 205 narraciones, ~3.7 USD;
      - C0 v4 de los reportes con medidas: unos 60 a ~0.028 USD, ~1.7 USD.
      - **Total:** ~14 USD, debajo del tope de 30 USD.
    - **Gasto real, conforme se envía:**
      - C0 v4 (`pnpm --filter @croquis/cesvi corpus medidas 3`): 48 reportes, 2.668 USD (estimado 2.70 USD, lo que costó su lectura anterior, al doble por ir sin lotes).
      - Piloto de `escena-narracion-v2`: 9 narraciones de desarrollo, 0.2453 USD.
      - Desarrollo con `escena-narracion-v2`: 450 narraciones en lote (`msgbatch_01ESoqS5Fv5tmMDeY6bv3WN3`), 5.6738 USD (estimado 9.02 USD).
      - Prueba con `escena-narracion-v2`: 205 narraciones en lote (`msgbatch_01GpMggjpeKgQYYjnn74iZsW`), 2.6626 USD (estimado 4.11 USD).
    - **Lo que mostró el piloto:**
      - **Medidas:** se leen con el resultado de la cuenta (C1 0.44 m…).
      - **Reversa:** ninguna de las 3 narraciones de reversa trae la maniobra. En desarrollo, 0 de 16 narraciones de reversa dicen que alguien retrocedía: R0 quitó la dinámica que concluye CESVI y las declaraciones, y ahí venía la reversa.
        - La pista «estacionamiento» no sirve: aparece en 4 de 16 reversas, 1 de 112 alcances, 8 de 63 laterales y 12 de 131 «otra».
        - **Consecuencia:** en E-R4 la reversa no se puede identificar con la entrada de la prueba. R4b arregla lo que usa el producto: si el perito narra que un vehículo retrocedía, la lectura lo marca y el solver lo reconstruye bien.
  - **Historial:** R4b, R4, R5 y R6 quedaron cerradas el 2026-10-22, y R3 también; R0, R1 y R2, el 2026-10-21. C0 y C1 de la v1 quedaron cerradas el 2026-10-21. El plan de C0 fue:
    - **Contrato v2:** `escena.schema.json` ampliado, con migración desde v1.3, Zod y Pydantic generados y un validador semántico (N vehículos, M impactos, versiones).
    - **Corpus estructurado** de los 671 dictámenes con Claude (salida estructurada, caché, semilla), validado contra el esquema, con partición congelada del 30 % y etiquetas de la conclusión revisadas en una muestra.
    - **Mediciones:** las proporciones del §2 en `eval/results/cesvi_corpus.json`; desde ahí se pueden citar.
    - **Costo:** antes de correr el corpus se estima y se anota aquí. Si pasa de 30 USD, se pregunta a René.
  - **Terminología de CESVI** (pedido de CESVI tras ver el video, 2026-10-22; rama `feat/terminologia-reporte`):
    - **La regla:** lo que tiene CESVI es el «reporte»; el «dictamen» es lo que produce Croquis (paso 8, PDF y Word). «Declaración» sigue siendo lo que dice el conductor. Está en `docs/cesvi/glosario.md`.
    - **Qué cambió:**
      - **`/cesvi`:**
        - paso 7: «Croquis contra el reporte de CESVI»; en la barra, «Contra el reporte»;
        - «Reproducción del reporte», «Fuente: reporte de CESVI»;
        - los avisos («el reporte de CESVI no da coordenadas…») y la validación del perito.
      - **El resto de la aplicación:**
        - `/cesvi/caso`: «como en un reporte de CESVI»;
        - `/cesvi/reproduccion`: «Reproducción de reportes»;
        - `/cesvi/importar`: ya decía reporte.
      - **PDF y Word:** «Reproducción de los números del reporte de CESVI» y «Reconstrucción de Croquis contra el reporte de CESVI».
      - **El prompt de las consideraciones:** pasa a `consideraciones-v3`, que no llama dictamen al reporte; su texto sale en el dictamen.
      - **Guion del video, maquetas de `docs/cesvi/rediseno/`, `PLAN-CESVI.md` y `CLAUDE.md`:**
        - R4 es «Croquis reproduce los reportes de CESVI»;
        - R5 es «Cargar un reporte»;
        - R8 es «Dictamen», porque es lo que sale de Croquis.
      - **Lo que no cambió:** el paso 8 sigue siendo «Dictamen», y los identificadores y nombres de archivos de datos siguen igual.
    - **Pruebas:**
      - `apps/web/src/lib/terminologia.test.ts` falla si la interfaz, el código del PDF y el Word, el paquete `cesvi`, el guion o las maquetas dicen «dictamen de CESVI», «dictamen original», «contra el dictamen» o «reproducción del dictamen»;
      - `dictamen-cesvi.test.ts` revisa el dictamen armado;
      - las e2e de `/cesvi`, `/cesvi/reproduccion` y `/cesvi/importar` pasan con los textos nuevos.
    - **Excepciones, con su razón en el glosario:**
      - **Los prompts versionados de Claude** (`SISTEMA_*`) no se ven y cambiarlos invalidaría E-R1 y E-R4.
      - **En «Reproducción de reportes»,** 46 de 205 narraciones (redactadas en R0 con el prompt congelado) dicen «el dictamen». Se muestran tal como las recibió Croquis.
  - **Resumen de R5 para René** (rama `feat/r5-cargar-dictamen`, ADR 0068):
    - **Qué quedó:** `/cesvi/importar` carga un reporte de CESVI en PDF, Markdown o texto.
      - **El texto se saca en el navegador:** el PDF con pdf.js; el archivo no sale del equipo.
      - **Claude lo lee dos veces:**
        - el expediente con la cita de cada dato;
        - la narración sin conclusiones y lo que concluyó CESVI.
      - **Cada cita se revisa contra el texto.**
      - **El expediente abre en «Caso nuevo»** para colocar a los vehículos y reconstruir, con la verificación CESVI y lo que concluyó CESVI al lado.
    - **Números medidos** (E-R5, `eval/results/cesvi_r5_importar.json`, los 205 de la prueba congelada con las lecturas de C0, que son la misma importación):
      - 204 de 205 quedan listos para reconstruir; el que falta no trae vehículos.
      - Citas en el texto: 98.4 %; números en su cita: 94.1 %.
      - Daños, impactos y modalidad: en más del 92 % de los reportes.
      - Con los datos que imprimen los reportes, Croquis reproduce 18 de 23 cálculos a 0.5 % (E-C1).
      - **Lo que falta:** las entradas de los cálculos casi nunca quedan en los campos del vehículo y del daño (1 de 3,312 daños trae C y L), así que la verificación CESVI y la inversión no las usan. Queda pendiente.
    - **Gasto de API:** 0.1206 USD (las lecturas grabadas del reporte de ejemplo).
    - **Cómo probarlo:**
      1. En `/cesvi/importar`, «Usar el reporte de ejemplo» o subir un PDF.
      2. «Leer el reporte»: aparecen el expediente, la verificación CESVI (63.90 km/h en el de ejemplo) y lo que concluyó CESVI.
    - **Pruebas:**
      - la importación y la lectura en el servidor (`packages/cesvi`);
      - la unión del texto de pdf.js;
      - la e2e `@flujo`, que sube un PDF generado en la prueba.
    - **Lo que el texto no trae** (las imágenes y fórmulas de los PDF) no existe para el caso: no se pide (regla del 2026-10-26).
    - **Siguiente:**
      - el cambio de terminología que pidió CESVI («reporte» contra «dictamen»);
      - la voz del video;
      - R7.
  - **Lo que se planeó para R5:**
    1. **`/cesvi/importar`:**
       - el perito sube un dictamen en PDF, Markdown o texto;
       - el texto del PDF se saca en el navegador con `pdfjs-dist`, que ya está en el proyecto.
    2. **`POST /api/cesvi/importar`:** Claude lee el texto dos veces, en paralelo y con el tope de gasto de siempre:
       - la lectura de C0: el expediente completo, con la cita de cada dato;
       - la de R0: la narración sin conclusiones y lo que concluyó CESVI.
       - **En el navegador** se revisa cada cita contra el texto (`expedienteDeSalida` y `narracionDeSalida`).
    3. **El perito revisa y reconstruye:** el expediente importado abre en «Caso nuevo» ya leído (mapa, preguntas, reconstrucción, 3D y verificación CESVI con las medidas del dictamen). Al lado va lo que concluyó CESVI.
    4. **E-R5,** con las lecturas de C0, que son la misma importación sobre el texto de los dictámenes:
       - qué tanto de la prueba congelada queda listo para reconstruir;
       - cobertura por campo;
       - citas y números verificables;
       - la exactitud de los campos de cálculo con la reproducción de E-C1.
       - **La exactitud contra los PDF originales sigue bloqueada** hasta que René los consiga.
    5. **e2e:** importar un dictamen (Markdown redactado, con lecturas grabadas) hasta reconstruirlo.
  - **Resumen de R4 para René** (rama `feat/r4-reproduccion`, ADR 0067):
    - **Qué quedó:**
      - **E-R4:** Croquis recibe solo la narración sin conclusiones de cada dictamen de la prueba congelada; la lee a escena como en «Caso nuevo», la reconstruye y se compara con lo que concluyó CESVI.
      - **Desarrollo antes que prueba:** las reglas se ajustaron con 80 dictámenes de desarrollo y se congelaron en un commit antes de medir la prueba, que se midió una sola vez.
      - **La página `/cesvi/reproduccion`:**
        - los 205 dictámenes de la prueba, con lo que concluyó CESVI y lo que obtuvo Croquis lado a lado;
        - lo que coincide y lo que no;
        - la reconstrucción en 2D y 3D.
    - **Números medidos** (`eval/results/cesvi_r4_reproduccion_prueba.json`, 205 dictámenes):
      - **Modalidad:** 34.2 % (65 de 190), contra 35.3 % de decir siempre «otra». Croquis no infiere «otra», que en los dictámenes es una clase de casos variados.
        - **Solo las modalidades físicas:** 52.8 % (65 de 123), contra 37.4 % de decir siempre «alcance».
        - **Por modalidad:** alcance 34 de 46, lateral 17 de 25, frontal 4 de 6, objeto fijo 6 de 17, salida del camino 2 de 10, volcadura 2 de 10, reversa 0 de 9.
      - **Zonas de contacto:** Croquis tiene 69.2 % de las de CESVI (216 de 312), con precisión de 59.7 %.
      - **Secuencia:** primer impacto 63.7 % (86 de 135); secuencia completa 49.6 %.
      - **Posiciones finales:** Croquis tiene 53.4 % (31 de 58).
      - **Velocidades:** hay 5 por deformación en la prueba y Croquis no calcula ninguna, porque esas narraciones no traen las medidas C y L ni la masa. La línea base de 61.62 km/h se equivoca en una mediana de 11.72 km/h.
      - **Reconstrucción:** los 205 se reconstruyen en 3D, con mediana de 359 ms.
      - **Gasto de API:** 3.6760 USD con lotes (estimado: 5.60 USD).
    - **Cómo probarlo:**
      1. Abrir `/cesvi/reproduccion` y entrar a un dictamen.
      2. Leer los dos lados.
      3. «Reconstruir» para ver el 2D y el 3D.
    - **Pruebas:**
      - `packages/cesvi/src/dictamenes-r4.test.ts`: reglas, comparación y líneas base;
      - la e2e `@flujo` de la página.
    - **Qué necesito de René:** nada.
    - **Siguiente:** R5, cargar un dictamen.
  - **Lo que se planeó para R4:**
    1. **Comparación** (`packages/cesvi/src/reproduccion.ts`): a partir de la escena que Croquis lee de la narración sin conclusiones (R0 → R1), contra lo que concluyó CESVI (R0):
       - **modalidad:** Croquis la infiere de la escena (vehículos, caras y dirección de los daños, objeto fijo) y de lo que dice la narración;
       - **zonas de contacto:** por vehículo y cara;
       - **secuencia de impactos:** participantes de cada impacto en orden;
       - **velocidades:** cuando el dictamen las calcula y Croquis puede calcularlas (verificación CESVI con las medidas, o la reconstrucción), con error absoluto y porcentaje;
       - **posiciones finales:** si Croquis las tiene por vehículo.
       - **Líneas base:** la modalidad más frecuente y la velocidad promedio, las dos tomadas de desarrollo.
    2. **Desarrollo antes que prueba:**
       - las reglas se ajustan con una muestra de dictámenes de desarrollo;
       - se congelan con un commit;
       - la prueba congelada (205) se lee y se mide una sola vez.
    3. **Lecturas con Claude** (la lectura de R1, con la API de lotes): el estimado de costo se anota aquí antes de enviar; si pasa de 30 USD, se pregunta a René.
       - **Estimado del 2026-10-22** (`cesvi_r4_reproduccion.mts estimar`: tokens de entrada contados con la API y salida media de las lecturas de R1):
         - desarrollo, 80 narraciones: 366,324 tokens de entrada, ~1.57 USD;
         - prueba, 205: 942,623 tokens de entrada, ~4.03 USD.
       - **Total:** ~5.60 USD, bajo el tope de 30 USD.
       - **La prueba se lee al mismo tiempo,** porque el lote tarda, pero se mide una sola vez, ya con las reglas congeladas.
    4. **Página «Reproducción de dictámenes»** (`/cesvi/reproduccion`): los casos de la prueba que Croquis reconstruye, con lo que concluyó CESVI y lo que obtuvo Croquis lado a lado (2D y 3D) y las diferencias en porcentaje, más una e2e.
    - **Riesgos:**
      - las narraciones casi nunca nombran la modalidad (3 de 205), así que la inferencia depende de las zonas;
      - sin posiciones medidas, la física no fija velocidades;
      - solo 17 dictámenes de la prueba tienen velocidades calculadas.
  - **Resumen de R6 para René** (rama `feat/r6-carambolas`, ADR 0066):
    - **Qué quedó:**
      - **El solver resuelve impactos en secuencia** (Python y TS, con paridad):
        - cada impacto entre vehículos posterior al primero ocurre cuando el par se toca, con el mismo impulso del primero;
        - el daño de cada impacto queda en su vehículo, y si un impacto declarado no ocurre, se dice;
        - resultado 1.9.0 y escena canónica nueva `carambola`;
        - las once escenas anteriores no cambian sus números.
      - **«Caso nuevo»:** los impactos 2..M de la narración pasan a la reconstrucción. El mapa marca X1, X2… y la reconstrucción lista cada impacto con su instante. Un vehículo que solo está en un impacto posterior empieza detenido donde lo colocó el perito (supuesto, se dice).
      - **3D:** cada daño se deforma desde el instante de su impacto.
      - **Línea de tiempo:** numera los impactos.
    - **Números medidos** (E-R6, `eval/results/cesvi_r6_carambolas.json`):
      - **Expedientes:** los 105 del corpus con 3 o más vehículos son escenas válidas, se reconstruyen con todos sus vehículos y quedan listos para el 3D.
      - **Impactos posteriores:** 88 llegan a la escena; sin posiciones del perito, ocurren 7. Los otros quedan dichos como «no ocurre»: la disposición genérica no junta a los vehículos.
      - **Tiempo por escena:** mediana de 7,314 ms y máximo de 34,371 ms (8 vehículos).
    - **Cómo probarlo:**
      1. En `/cesvi/caso`, pegar la narración de una carambola que diga el orden de los impactos (la de la e2e está en `data/cesvi/grabaciones/carambola/carambola-e2e.json`).
      2. Colocar a los tres vehículos en fila, en el impacto y en su posición final.
      3. «Reconstruir»: aparecen X1 y X2 en el mapa y en la lista. «Ver la reconstrucción en 3D» la muestra.
    - **Pruebas:**
      - `solver/tests/test_carambola.py` y su espejo `packages/solver-ts/src/carambola.test.ts`;
      - la paridad de las 12 escenas canónicas;
      - el morph target por impacto en el visor y los impactos numerados en la línea de tiempo;
      - el adaptador y `impactosEnMapa` en `packages/cesvi`;
      - la e2e `@flujo` de una carambola en `/cesvi/caso`.
    - **Gasto de API:** 0.0280 USD, la lectura grabada de la narración de la e2e.
    - **Qué necesito de René:** nada.
    - **Siguiente:** R4, la evaluación contra los dictámenes (ya puede cubrir los de más de un impacto).
  - **Lo que se planeó para R6:**
    1. **Solver (Python de referencia y port TS, con paridad):**
       - **Qué cuenta como impacto posterior:** los eventos de impacto entre vehículos que vienen después del primero en la escena.
       - **Cuándo ocurre:** en la fase posterior conjunta (ADR 0063), cuando los contornos de ese par se tocan acercándose. Se resuelve con el mismo impulso del primer impacto (`planar_impact`): restitución, fricción, delta-v, PDOF y energía.
       - **El daño de cada vehículo:** el primero va en `dano`, y los siguientes en `danos_posteriores`. El resultado sube a 1.9.0.
       - **Si un impacto declarado no ocurre,** una bandera lo dice.
       - **Escena canónica nueva:** `carambola`, un alcance en cadena con tres vehículos.
    2. **«Caso nuevo»:**
       - el adaptador del expediente pasa los impactos 2..M a la escena;
       - el mapa marca X1, X2…;
       - el 3D deforma cada zona golpeada;
       - la línea de tiempo muestra cada impacto en su instante.
    3. **E-R6:** los dictámenes del corpus con 3 o más vehículos, reconstruidos con el solver de producción: cuántos son válidos, cuántos se reconstruyen y cuántos de sus impactos ocurren. Va en `eval/results/cesvi_r6_carambolas.json`.
    4. **e2e:** una carambola en `/cesvi/caso`, hasta el 3D.
    - **Riesgos:**
      - el costo de integrar N vehículos juntos (pares × paso de 2 ms), sobre todo en Python con `dmath`;
      - sin posiciones del perito, la disposición de los vehículos de impactos posteriores es un supuesto y se marca así.
  - **Resumen de R3 para René** (rama `feat/r3-visor-3d`; ADR 0063, 0064 y 0065):
    - **Qué quedó:**
      - **El 3D en «Caso nuevo»:** después de «Reconstruir», «Ver la reconstrucción en 3D» abre el visor con la escena reconstruida. Las velocidades de la inversión van marcadas como supuesto, con su rango.
      - **El daño, donde lo narró el perito:** el tercio de la cara pasa a la zona horizontal CDC del impacto.
      - **El reloj del 3D mueve a los vehículos sobre el mapa 2D:** cada uno es un punto con su color y una flecha con su rumbo.
      - **Los vehículos ya no se atraviesan después del impacto:**
        - el solver integra juntos a los vehículos de un choque, con contacto secundario plástico (ADR 0063, resultado 1.8.0);
        - la referencia Python usa el mismo fdlibm que el port TS (ADR 0065).
    - **Números medidos:**
      - **Interpenetración** (`eval/results/r3_interpenetracion.json`, 8 pares en las 11 escenas canónicas):
        - **Antes:** 3 de 8 pares pasaban su aplastamiento, con un máximo de 1.438 m (`nocturno_lluvia`).
        - **Ahora:** 1 de 8, la moto de `motociclista` en t = 0, con 0.083 m. Es la configuración del impacto: a los 0.04 s ya no queda exceso (ADR 0063 explica por qué).
      - **Paridad:** los 66,733 números de los resultados canónicos son iguales en Python y TS, con las tolerancias de siempre (ADR 0065).
      - **Velocidades de impacto y delta-v:** no cambian en ninguna escena canónica (ADR 0063).
    - **Lo que cambió en los resultados** (ADR 0063, «Consecuencias»):
      - en `nocturno_lluvia`, A ya no atraviesa a la combi y recorre 18.78 m en lugar de 30.11 m;
      - en `glorieta`, B recorre 2.47 m en lugar de 2.98 m;
      - en `lateral_interseccion`, la inversión ya no puede llegar a las posiciones finales atravesando a B. Su ajuste queda en A 81.95 km/h, con la bandera `velocidad_vs_evidencia` (la declarada es de 35 a 55 km/h).
    - **Cómo probarlo:** en `/cesvi/caso`:
      1. «Usar una narración de ejemplo» y «Leer la narración».
      2. Acercar el mapa y colocar a V1 y V2 en el impacto y en su posición final.
      3. «Reconstruir» y luego «Ver la reconstrucción en 3D». Al reproducir, los puntos del mapa siguen al 3D.
    - **Pruebas:**
      - unitarias del contacto secundario (Python y TS);
      - la guardia y las tablas de bits de `dmath.py`;
      - la paridad;
      - la e2e de `/cesvi/caso`, que abre el 3D.
    - **Qué necesito de René:** nada. Las capturas y los fps del 3D en «Caso nuevo» se miden a mano antes de una demo con CESVI.
    - **Siguiente:** R6, las carambolas (N vehículos, M impactos en secuencia).
  - **Lo que se planeó para R3:**
    1. **El 3D en «Caso nuevo»:** el visor embebible (`VisorEscena`) con la escena reconstruida, con las velocidades que estimó la inversión, marcadas como supuesto con su rango. Cámaras libre, cenital, de conductor y cinemática.
    2. **El daño en la zona que narró el perito:** el tercio de la cara pasa a la zona CDC del impacto (hoy el visor deforma por lado, con el perfil del solver).
    3. **La línea de tiempo sincronizada con el 2D:** el reloj del 3D mueve a los vehículos sobre el mapa de «Caso nuevo».
    4. **La interpenetración:** una medida de cuánto se atraviesan las cajas de los vehículos en el impacto en las escenas canónicas, y la corrección para que no se atraviesen; con prueba.
    - **Calidad:** respeta los niveles de §7.8 (la laptop es el piso; alta y ultra no se recortan).
    - **Prueba:** la e2e de `/cesvi/caso` abre el 3D en Chromium. Capturas y fps se miden a mano antes de una demo.
  - **Resumen de R2 para René** (rama `feat/r2-reconstruccion`, ADR 0062):
    - **Qué quedó:**
      - **«Caso nuevo» reconstruye con física:** el solver de producción corre en el navegador sobre la escena del perito.
      - **Velocidades:** da cada velocidad con sus percentiles y la evidencia que la fija (p. ej. «posición final de V1»). Sin evidencia no inventa nada: lo dice y pide la evidencia que falta.
      - **Límites en pantalla:** por ejemplo, con más de un impacto calcula el primero, porque las carambolas son R6.
      - **Verificación CESVI al lado:** McHenry y EBS con la fórmula sustituida cuando hay medidas, masa y rigidez. Si falta un dato, dice cuál.
      - **El solver no cambió:** la paridad Python/TS sigue igual.
    - **Números medidos** (`eval/results/cesvi_r2_reconstruccion.json`):
      - 11 de 11 escenas (las 10 de R1 y el caso de AXA) válidas y reconstruidas con incertidumbre; mediana de 425 ms.
      - Ninguna fija velocidades sin posiciones del perito, como debe ser. Con posiciones, la prueba unitaria y la e2e las fijan con percentiles.
      - La verificación con el caso de AXA da 225.454 kJ y 63.90 km/h, lo mismo que C1.
    - **Cómo probarlo:**
      1. En `/cesvi/caso`, narración de ejemplo, «Leer la narración».
      2. Acercar el mapa y colocar a V1 y V2 en el impacto y al final, con su rumbo.
      3. «Reconstruir».
      - Pruebas: `pnpm --filter @croquis/cesvi test` y la e2e `@flujo` de `/cesvi/caso`.
    - **Qué necesito de René:** nada nuevo.
    - **Siguiente:** R3, el 3D de la reconstrucción.
  - **Lo que se planeó para R2:**
    - **Adaptador del expediente (contrato 2.0.0) a la escena del solver (v1):** `buildSpec` da la base válida con sus valores por omisión marcados; encima va la evidencia del perito como declarada:
      - posiciones de impacto y finales en metros desde el punto de impacto;
      - masas;
      - medidas C1–C6 y L como daño declarado;
      - huellas de frenado o derrape.
    - **Reconstrucción:** la inversión existente (velocidades con percentiles y qué fija la evidencia), Monte Carlo y trayectorias. El solver no se toca, así que la paridad Python/TS no se arriesga.
    - **Límites en pantalla:** lo que el solver no cubra (más de un impacto antes de R6, por ejemplo) se dice, no se simula a medias.
    - **«Caso nuevo»** (`/cesvi/caso`) muestra la reconstrucción con rangos y, al lado, la verificación CESVI (C1) con la fórmula sustituida cuando hay medidas.
    - **E-R2:** las 10 escenas de R1 (con lo que fija su evidencia) y el caso de AXA como expediente, contra sus números impresos.
    - **Riesgo:** sin posiciones ni medidas del perito, la evidencia no fija las velocidades; se dice así, sin inventar.
  - **Resumen de R1 para René** (rama `feat/r1-escena`, ADR 0061):
    - **Qué quedó:**
      - **«Caso nuevo» en `/cesvi/caso`:**
        - el perito pega su narración técnica y Croquis la ordena en la escena del contrato 2.0.0 (N vehículos, M impactos con zonas de contacto, objetos fijos, restos, huellas y la descripción de las posiciones);
        - Croquis pregunta solo lo que más cambia la reconstrucción, siempre con «No sé»;
        - el perito coloca a cada vehículo en el mapa con su rumbo.
      - **Fuentes:** lo que marca el perito lleva fuente `perito`; lo que supone Croquis, `supuesto`, hasta que el perito lo confirma.
      - **El caso de AXA sigue igual en `/cesvi`.**
    - **Números medidos** (`eval/results/cesvi_r1_escenas.json`):
      - **Escenas válidas:** 10 de 10 contra el esquema y el validador, de 10 modalidades distintas (narraciones de desarrollo de R0; respuestas grabadas, 0.34 USD).
      - **Impactos:** en 3 la narración dice qué entró en contacto, en 1 Croquis lo supone y pide confirmarlo, y en 6 lo pregunta.
      - **Masas:** ninguna narración las trae; se preguntan.
    - **Cómo probarlo:**
      - abrir `/cesvi/caso`, «Usar una narración de ejemplo» y «Leer la narración»;
      - confirmar el impacto, dar o no saber las masas;
      - elegir «V1 · posición final», escribir el rumbo y tocar el mapa;
      - «Descargar la escena (JSON)».
      - Pruebas: `pnpm --filter @croquis/cesvi test` y la e2e `@flujo` de `/cesvi/caso`.
    - **Qué necesito de René:** nada nuevo.
    - **Siguiente:** R2, la reconstrucción física desde la evidencia del perito.
  - **Lo que se planeó para R1:**
    - **Lectura de la narración a expediente (contrato 2.0.0):** reutiliza el extractor de C0 (filas planas, citas y números revisados contra el texto) con un prompt para la narración del perito. Da N vehículos con clase y masa, M impactos con zonas de contacto, objetos fijos, maniobras, restos, huellas y la descripción de las posiciones finales.
    - **Posiciones:** el contrato las pide con coordenadas, que pone el perito en el mapa (fuente `perito`). De la narración solo salen como descripción, para guiar dónde colocarlas; no se inventan coordenadas.
    - **Preguntas:** solo lo que más cambia la reconstrucción (participantes y zonas de contacto de cada impacto, masas, longitud de restos y huellas, posiciones finales), con «No sé».
    - **E-R1:** 10 narraciones de desarrollo de R0, de modalidades distintas, leídas con Claude. Las respuestas se graban para que CI no llame a la API, y se validan con el esquema y el validador semántico.
    - **Recorrido:** el paso «El hecho» muestra la escena (N vehículos, M impactos), y el mapa coloca a cada vehículo; e2e narración → mapa → escena.
    - **Riesgos:**
      - el mapa del prototipo es de dos vehículos (A y B) y hay que generalizarlo sin romper el caso de AXA;
      - en las carambolas, la asignación de zonas a impactos puede quedar ambigua, y entonces se pregunta.
  - **Resumen de R0 para René** (rama `feat/r0-narracion`, ADR 0060):
    - **Qué quedó:** por cada uno de los 671 dictámenes, en `data/cesvi/corpus/narraciones.jsonl`:
      - la narración de los hechos sin conclusiones, revisada contra fugas;
      - lo que concluyó CESVI (modalidad, zonas de contacto, secuencia de impactos, velocidades y posiciones finales), cada dato con su cita verificada contra el texto.
    - **Números medidos** (`eval/results/cesvi_narraciones.json`):
      - **Narraciones limpias:** 664 de 671; 3 con fuga (todas de desarrollo) y 4 de dictámenes que solo traen conclusiones.
      - **Prueba congelada:** las 205 narraciones están limpias, y 193 traen conclusiones estructuradas. De las otras 12:
        - 8 son dictámenes que no concluyen modalidad, zonas ni secuencia;
        - en 4 el OCR revolvió el texto y las citas no se pueden verificar.

        Están listadas con su motivo.

      - **Citas fuera del texto:** 90 de 2 513, descartadas. **Velocidades descartadas:** 10 de 97.
      - **Costo real:** 10.27 USD; estimado 11.06.
    - **Cómo probarlo:**
      - `pnpm --filter @croquis/cesvi test` (revisión de fuga, citas y conversión, sin la API);
      - `pnpm --filter @croquis/cesvi narracion armar` rearma desde la caché local, sin costo.
    - **Qué necesito de René:** nada nuevo.
    - **Siguiente:** R1, de la narración del perito a la escena.
  - **Lo que se planeó para R0:**
    - **Plan:**
      - **Por dictamen, dos campos más:**
        - la narración del perito sin conclusiones: hechos, lugar, daños, evidencias y medidas, con su revisión automática de fuga (sin cifras de velocidad o energía, métodos ni frases de conclusión);
        - lo que concluyó CESVI: modalidad, zonas de contacto, secuencia de impactos, velocidades y posiciones finales, cada dato con su cita revisada contra el texto.
      - **Código:** `packages/cesvi/src/narracion.ts` y `data/cesvi/scripts/narracion.mts`.
      - **Salida:** `data/cesvi/corpus/narraciones.jsonl` y `eval/results/cesvi_narraciones.json`.
    - **Estimado de costo (antes de correr):**
      - **Entrada:** 6 691 319 tokens (conteo de la API, gratis).
      - **Piloto de 5 dictámenes** con la API normal: 0.1412 USD, con 1 327 tokens de salida en promedio, sin fugas y sin citas fuera del texto.
      - **Los 666 restantes con la API de lotes: ~11.1 USD,** por debajo del tope de 30 USD; se envía con tope de 15 USD.
  - **Resumen de C0 para René** (rama `feat/c0-corpus`, ADR 0058):
    - **Qué quedó:**
      - **Contrato 2.0.0:** `expediente` opcional (N vehículos, M impactos, versiones, cálculos, criterios), migración identidad 1.3.0 → 2.0.0 en TS y Python, Zod y Pydantic generados y validador semántico X001–X009 con paridad. Relatos-MX conserva sus escenas congeladas en 1.3.0 y las valida migradas.
      - **Corpus estructurado de los 671 dictámenes:** `data/cesvi/corpus/expedientes.jsonl`, con las citas redactadas, y `particion.json` (prueba congelada del 30 %).
      - **Medición por palabras clave:** `eval/cesvi_corpus.mjs` → `eval/results/cesvi_corpus.json`. Dice si el dictamen _menciona_ el tema, no si lo analiza.
      - **Revisión ciega** de la etiqueta de la conclusión: `eval/cesvi_concordancia.mts` → `eval/results/cesvi_concordancia.json`.
    - **Números medidos** (`eval/results/cesvi_corpus_extraccion.json`, `cesvi_concordancia.json`):
      - **Válidos contra el esquema y el validador:** 668 de 671. Los 3 que no:
        - 2 dictámenes de un solo vehículo que no nombran contra qué fue el impacto (X004);
        - 1 que escribe la altura del daño como «110 y 130 metros» (no se corrige: sería inventar).
      - **Citas fuera del texto:** 406 de 15 800 (se descartan). **Números que no están en su cita:** 313 de 3 129 (se descartan).
      - **Datos personales tras redactar:** 0.
      - **Partición:** 205 de prueba y 466 de desarrollo.
      - **Estructura** (sobre los 668 válidos):
        - **Conclusión:** no se sostiene 332, se sostiene 157, parcial 103, sin juicio 65, sin conclusión 11.
        - **Vehículos e impactos:** 3 o más vehículos en 104; más de un impacto en 144; con declaración, 581.
        - **Modalidad principal:** alcance 186, lateral 126, otra 120, objeto fijo 81, volcadura 34, reversa 32, salida de camino 31, frontal 27, crucero 10, carambola 3, sin modalidad 18.
        - **Criterios analizados:** intercambio 476, forma 396, altura 385, magnitud 291, dirección 195, daño previo 115, lugar 111.
        - **Cálculos:** prueba de choque 18, bolsas de aire 15, desplazamiento 14, EBS 8, huellas de frenado 6, McHenry 3, cantidad de movimiento 3 y otros 114.
      - **Concordancia de la conclusión:**
        - **Acuerdo:** 35 de 47 (74.5 %), kappa de Cohen 0.68.
        - **Los desacuerdos** caen en la frontera entre parcial, no se sostiene y sin juicio.
        - **El segundo lector es Claude Code, no un perito.**
        - **Para las fases siguientes:** la etiqueta sirve para estratificar y describir, no como verdad de referencia fina.
      - **Costo real:** 18.47 USD; estimado previo: 18.29 USD con la API de lotes, debajo del tope de 30.
        - **Desglose:** piloto, 0.26 USD; lote de 666, 16.45 USD; relectura de 41 inválidos con el prompt v3, 1.76 USD.
    - **Las cifras del §2 del plan** ya se pueden citar, desde los dos resultados de arriba.
    - **Cómo probarlo:**
      - `pnpm --filter @croquis/cesvi test`: extractor, conversión, redacción y partición, sin la API;
      - `pnpm --filter @croquis/scene-schema test`: contrato y validador;
      - `pnpm --filter @croquis/cesvi corpus armar` rearma el corpus desde la caché local, sin costo; requiere `data/raw/cesvi/`.
    - **Qué necesito de René:**
      - **Opcional:** que un perito de CESVI etiquete la hoja ciega (47 conclusiones, `data/raw/cesvi/revision-ciega.md`, fuera de git) para medir el acuerdo con una persona.
    - **Siguiente:** C1 (hecha, abajo).
  - **Resumen de C1 para René** (rama `feat/c1-calculo`, ADR 0059):
    - **Qué quedó:**
      - **Motor** (`packages/cesvi/src/calculos.ts`): los métodos que usan los dictámenes, además de McHenry, EBS y desplazamiento:
        - frenado por huellas, derrape con fricción equivalente y frenado con arrastre;
        - velocidad crítica en curva (la forma de CESVI con 11.27 y la completa), radio por cuerda y flecha, y vuelco;
        - tiro parabólico, trabajo de fricción, velocidad por energías y energía cinética;
        - distancias de reacción y de frenado;
        - cantidad de movimiento colineal y en el plano;
        - comparación con un umbral.
        - Cada uno con su fórmula sustituida (`formulas.ts`).
      - **Rigidez por vehículo** (`rigidez.ts`): perito, dictamen, tabla de CESVI o E2. Siempre dice de dónde sale, y el respaldo sin pruebas va marcado como supuesto.
      - **Umbrales y pruebas de choque citados** en los dictámenes, con quién los cita (`data/cesvi/calculos/referencias.json`); Croquis no fija ninguno.
      - **E-C1:** `eval/cesvi_reproduccion.mts` con 148 fichas transcritas de 39 dictámenes (`data/cesvi/calculos/fichas.json`).
    - **Números medidos** (`eval/results/cesvi_reproduccion.json`):
      - **Métodos:** reproducen 79 de 98 recalculados dentro de 0.5 % (desarrollo 61 de 75, prueba 18 de 23).
      - **Las 19 que no,** con su motivo revisado contra el texto:
        - 7 con una fórmula distinta a la impresa (6 de ellas en dos dictámenes casi iguales);
        - 5 erratas del dictamen (tan en radianes, tan α impresa y no sumada, 4S² contra 2S², V sin cuadrado);
        - 3 de redondeo;
        - 3 sin explicar, entre ellas la energía de A2010930;
        - 1 sin la sustitución.
      - **No se pudieron recalcular 30:** 16 por datos que no se imprimen (sobre todo McHenry hecho con un programa), 6 por OCR, 4 con datos sin definir y 4 comparaciones sin número.
      - **Aritmética:** 20 de 20.
    - **Cómo probarlo:**
      - `pnpm --filter @croquis/cesvi test` (97 pruebas, con casos de desarrollo citados por ficha);
      - E-C1: `cd packages/cesvi && pnpm exec tsx ../../eval/cesvi_reproduccion.mts`.
    - **Qué necesito de René:**
      - la rigidez, si el reporte no la da: la de su clase (NHTSA, E2) como supuesto con su fuente (regla del 2026-10-26);
      - si se puede, preguntarle a CESVI por los hallazgos de las erratas (lista en ADR 0059).
    - **Siguiente (plan v2):** R0, que agrega al corpus la descripción sin conclusiones y lo que concluyó CESVI. Antes de procesarlo con Claude se estima el costo y se anota aquí.
- **UI unificada (2026-10-21)** (rama `feat/cesvi-ui-unificada`, ADR 0057; maquetas Paso4Trabajo, Paso8 y Paso2Claro):
  - **Liga:** https://croquis-sage.vercel.app/cesvi
  - **Qué hay:**
    - **Modos Presentar y Trabajar** con los mismos datos. Trabajar tiene herramientas de colocación, las vistas Declarada, Evidencia, Superponer y Lado a lado, el objeto elegido en metros desde el impacto (rumbo y fuente editables), «Restablecer posición» y deshacer.
    - **Línea de tiempo** con eventos y velocidades de 0.1×, 0.25× y 1×.
    - **«Qué cambia entre versiones»** en Trabajar y en el paso 7.
    - **Paso 2:** la frase bajo cada dato, la completitud, las casillas de lo que falta y «¿Qué falta?» con «por qué importa» y «No sé».
    - **Barra superior:** el estado de la IA y «Llenar a mano».
    - **Paso 8:** vista previa; PDF, Word, croquis PNG y caso JSON; qué incluir; trazabilidad; y «Antes de firmar».
    - **Tema claro y oscuro** con interruptor: claro al trabajar y oscuro al presentar, recordado por modo.
  - **Cómo probarlo:**
    1. En el paso 4, «Trabajar». Elegir «A · posición inicial / final» y cambiar «y desde el impacto»; probar «Lado a lado» y 0.25×.
    2. Interruptor ◐.
    3. En el paso 8, Word y Caso JSON.
  - **Pruebas:**
    - **Unitarias:** comparación, completitud, llenado a mano, «No sé», eventos y contraste del tema claro.
    - **E2E:** la del recorrido cambia de modo y de tema y exporta PDF, Word y JSON.
- **Ubicación ilustrativa y maqueta de «El hecho» (2026-10-21)** (rama `feat/cesvi-ubicacion-ilustrativa`, ADR 0056):
  - **Liga:** https://croquis-sage.vercel.app/cesvi
  - **Qué cambió:**
    - **Ubicación ilustrativa del km 47+800**, a pedido de René, para mostrar que funcionan las coordenadas: 26.20915, −109.05970, sobre la carretera federal 15 (MEX 15D), en el arroyo que va hacia el norte, a 47.0 km de Los Mochis. La genera `data/cesvi/scripts/ubicacion-ilustrativa.mjs` desde el tramo precargado.
    - **Dónde se dice que no es el lugar real:** en el paso 3, con la insignia «supuesto» y un aviso; en el punto marcado, con la insignia «ilustrativa»; y en el pie del croquis del PDF.
    - **La maqueta `docs/cesvi/rediseno/Paso2.html`:** la reescribió Croquis con la pantalla de «El hecho» y el ejemplo del caso, en el formato de las demás maquetas.
  - **Cómo probarlo:**
    1. En el paso 3, «Usar esta ubicación».
    2. Luego «Cambiar ubicación», escribir `26.22848, -109.05424` y «Mover el punto»: el aviso de ilustrativa desaparece.
    3. En el paso 8, el PDF dice el punto de impacto.
  - **Pruebas:**
    - **Unitarias:** la ubicación está sobre la MEX 15 del tramo; un punto movido ya no es la ilustrativa; el PDF la dice ilustrativa.
    - **E2E:** la del recorrido usa la ubicación ilustrativa y luego la mueve.
- **El hecho y el punto editable (2026-10-21)** (rama `feat/cesvi-hecho-y-lugar`, ADR 0055):
  - **Liga:** https://croquis-sage.vercel.app/cesvi
  - **Qué cambió:**
    - **Paso 2, «El hecho»:**
      - **Las entradas:** la descripción técnica del perito, la principal, arma la versión de la evidencia. La versión declarada del conductor, la secundaria, arma la declarada.
      - **La lectura:** con Claude y un prompt en lenguaje técnico de CESVI, que lleva el glosario de 114 términos con su frecuencia en los 671 dictámenes (`data/cesvi/glosario.json`; el texto de los dictámenes no se sube). Sin Claude, la hace con reglas sobre el mismo glosario.
      - **Los datos:** cada uno lleva su fuente (perito, conductor, expediente o supuesto) y su frase resaltada en el color de su vehículo. Si la frase no está en el texto, el dato se descarta. Un número que no está en su frase, se quita.
      - **Las preguntas:** son técnicas («¿Carril de A al momento del impacto?», «¿Cuántos metros de reversa?») y las contestadas se pueden cambiar.
      - **Sin palabras de la versión para el público** («relato», «Cuenta qué pasó», «tu dispositivo»).
    - **Paso 3:**
      - **«Cambiar ubicación»:** se arrastra la ✕, se toca el mapa o se escriben coordenadas, y los vehículos se mueven y giran con el punto.
      - **Calles al moverlo:** se traen al instante del tramo precargado y de los mosaicos, sin esperar a Overpass.
      - **Más controles:** «Quitar punto», «Restablecer posiciones», y deshacer y rehacer con botones y con Ctrl+Z, Ctrl+Shift+Z y Ctrl+Y en los pasos 3 y 4.
    - **Ejemplo del caso AXA:** una descripción técnica escrita por Croquis con palabras propias (`data/cesvi/casos/A2010930-hecho.json`; no copia el dictamen ni dice el carril). Su lectura con Claude y la de la declaración están grabadas, y se usan en CI.
  - **Gasto:** 0.0527 USD en grabar las lecturas.
  - **Cómo probarlo:**
    1. **Paso 2:** «Usar el ejemplo del caso», «Leer la descripción», contestar el carril y los metros de reversa.
    2. **Paso 3:** marcar el punto, «Cambiar ubicación» y mover el punto; luego Ctrl+Z, Ctrl+Shift+Z, «Quitar punto», «Deshacer» y «Restablecer posiciones».
  - **Pruebas:**
    - **Unitarias:** el glosario, las citas, la lectura con reglas, la validación, la interpretación con la grabación de Claude, el historial y el traslado del punto.
    - **E2E:** la del recorrido, ampliada. Llena la descripción técnica, mueve el punto, deshace y rehace con botones y teclado, y lo quita y lo restablece.
  - **La maqueta `docs/cesvi/rediseno/Paso2.html`:** no había versión nueva en el disco; René pidió que la hiciera Croquis (ADR 0056).
- **Rediseño visual de /cesvi (2026-10-21)** (rama `feat/cesvi-rediseno`, ADR 0054; maquetas en `docs/cesvi/rediseno/`):
  - **Liga:** https://croquis-sage.vercel.app/cesvi
  - **Qué cambió:**
    - **Tokens nuevos** en `assets/brand/tokens.json`: grafito, blanco y una sola señal (#FF5B2E). A es #5AA9FF y B es #FFC24B. La acción principal es un botón blanco con texto grafito. Una prueba revisa el contraste de 4.5:1 desde los tokens.
    - **Tipografía:** Geist para la interfaz y Geist Mono para cifras y rótulos (paquete `geist` 1.8.1, OFL, registrado en `assets/ASSETS.md` y en el ADR 0001). Anybody queda solo en el logotipo.
    - **Puntero:** una regla global en la capa base pone la mano en todo lo que se toca o se arrastra, y `not-allowed` en lo desactivado.
    - **Composición como en las maquetas:**
      - barra de pasos en una fila, con el caso y «Exportar» a la derecha;
      - pasos 3 y 4 con paneles de vidrio sobre el mapa; en el 4, leyenda arriba a la derecha y reproductor con línea de tiempo abajo;
      - pasos 1, 2, 5, 6, 7 y 8 en página: el 2, el 6 y el 7 siguen su maqueta, y el 1, el 5 y el 8 usan el mismo sistema;
      - en cada pantalla, una frase, «Ver detalle» y Anterior · Siguiente.
    - **A y B con su color y su etiqueta en todo el recorrido:** mapa, frases de la narración, daños, números, sugerencia y PDF.
    - **El mapa, como la maqueta:**
      - posición final sólida e inicial punteada;
      - trayectorias;
      - restos como banda rayada con su medida;
      - la X con resplandor;
      - la otra versión superpuesta (casilla «Superponer»).
    - **Marca:** la X pasa a #FF5B2E; el símbolo y el logotipo no cambian. Se regeneraron los SVG con `make_brand.py`; salvo la X, son idénticos a los anteriores. Íconos, favicon y manifiesto, con `pnpm marca`.
    - **`PROTOTIPO.md`:** ya dice que la demo es pública y sin datos personales.
  - **Cómo probarlo:** abrir la liga y recorrer los 8 pasos con →.
    - **Paso 2:** las frases van en el color de quien las dice; lo que falta, en señal.
    - **Paso 4:** reproducir, arrastrar la línea de tiempo, alternar Declarada · Evidencia y la casilla «Superponer».
    - **Paso 7:** «Aceptar y seguir» lleva al dictamen.
  - **Pruebas:** la e2e del recorrido en verde, adaptada a la composición nueva, y la prueba de contraste y colores. No hay capturas de referencia.
- **Ajustes al recorrido tras la revisión de René (2026-10-21)** (rama `feat/cesvi-ajustes-recorrido`, ADR 0053):
  - **Liga:** https://croquis-sage.vercel.app/cesvi, ahora pública: sin usuario ni clave.
  - **Qué cambió:**
    - **Acceso:** se quitaron `proxy.ts` y las variables `CROQUIS_CESVI_*` de Vercel (ADR 0049, reemplazado). El borrador con Claude sigue con el tope de gasto diario y el límite por hora.
    - **Paso 3:** marcar el impacto ya no espera a Overpass.
      - **De dónde salen las calles:** del tramo precargado de la MEX 15 Los Mochis–Navojoa, de OSM (`data/cesvi/casos/A2010930-tramo.json`, registrado en `data/SOURCES.md`), y de los mosaicos que el mapa ya cargó.
      - **Overpass:** llega después y solo agrega nombre, carriles y ancho.
      - **Sin Nominatim:** la cámara encuadra el tramo precargado.
    - **Paso 4:**
      - cada vehículo lleva su nombre («A · Silverado», «B · Tacoma») y su color fijo, en todo el recorrido y en el PDF;
      - cada punto tiene su etiqueta en dos columnas, con una línea al punto;
      - lo elegido se resalta y dice qué es y de qué versión;
      - hay una leyenda abajo a la derecha.
  - **Cómo probarlo:**
    1. En el paso 3, escribir `25.97385, -109.03543` (sobre la MEX 15) o tocar la carretera: las calles y los vehículos aparecen al instante.
    2. En el paso 4, tocar cualquier etiqueta o punto, arrastrar un punto y alternar las versiones.
  - **Pruebas:**
    - **E2E:** la del recorrido retiene Overpass y comprueba que el paso 3 dibuja las calles en menos de 1 s y que después llega el ancho de la vía. También revisa los nombres A y B, las etiquetas de cada marca, el resaltado y la leyenda.
    - **Unitarias:** `tramo.test.ts` (tramo y calles cercanas), `etiquetas-mapa.test.ts` (nueve puntos en el mismo lugar no se enciman) y `vehiculos-cesvi.test.ts` (nombres, y el mismo color en el CSS y el PDF).
  - **Medición en producción** (`node eval/cesvi_lugar.mjs`, 5 corridas con navegador nuevo, Overpass sin responder → `eval/results/cesvi_lugar.json`):
    - **Del clic a las calles, según la página:** mediana 396 ms, máximo 477 ms. Cumple la meta de menos de 1 s.
    - **Visto desde Playwright:** de 1122 a 1484 ms. Esa cifra suma lo que Playwright tarda en hacer el clic y en consultar la página; Chromium corre sin GPU (SwiftShader).
    - **Antes:** marcar el punto esperaba a Overpass, unos 45 s en producción (lo que se vio en la revisión).
  - **`docs/cesvi/PROTOTIPO.md`:** a pedido de René, ya dice que la demo es pública y sin datos personales (rama `feat/cesvi-rediseno`).
- **Hito 4 — el recorrido del perito** (rama `feat/cesvi-recorrido`, ADR 0052):
  - **Liga:** https://croquis-sage.vercel.app/cesvi (hasta el 2026-10-21 pedía usuario y clave).
  - **Qué hay:** `/cesvi` es ahora un recorrido de 8 pasos.
    1. El caso, con los vehículos vistos desde arriba y la declaración.
    2. Lo que entiende la IA: frases subrayadas, datos con su fuente y preguntas.
    3. El lugar: el mapa vuela al tramo y el perito marca el punto.
    4. Las dos versiones animadas, con la zona de restos.
    5. Los daños: dónde están contra dónde estarían.
    6. Los dos números en grande, con «Ver cálculo».
    7. La sugerencia con sus tres razones.
    8. El dictamen en PDF.

    Barra de pasos arriba, ← → con el teclado, una frase por paso y el detalle en un panel.

  - **Cómo probarlo:** abrir la liga y avanzar con →. En el paso 2, contestar «¿Cuántos metros de reversa?». En el paso 3, tocar el punto de impacto en el mapa. En el 4, alternar las versiones. En el 7, escribir un nombre y aceptar. En el 8, descargar.
  - **Pruebas:** `packages/cesvi/src/declaracion.test.ts` (con la respuesta grabada de Claude) y una sola e2e que recorre los 8 pasos.
  - **Gasto:** 0.0214 USD para grabar la lectura de la declaración con Claude.
  - **Qué necesito de René:** la ubicación del km 47+800, con coordenadas o una foto aérea (OSM no tiene marcas de kilómetro en el tramo); mientras, el perito marca el punto. La vista previa del PDF se ve en Chrome, Edge o Safari de escritorio.
- **Hito 2 — el lugar y el croquis sobre el mapa** (rama `feat/cesvi-hito2`, ADR 0050):
  - **Liga:** https://croquis-sage.vercel.app/cesvi, sección «El lugar y el croquis» (pide usuario y clave).
  - **Qué hay:**
    - mapa con MapLibre GL y mosaicos de OpenFreeMap;
    - búsqueda del lugar (Nominatim) o coordenadas, y el punto de impacto; Croquis importa las calles de OSM y toma el rumbo de la vía;
    - las dos versiones a escala: la de la evidencia (A termina a 15.89 m y los restos van del impacto a ahí) y la declarada (A retrocede «unos metros» y no hay desplazamiento);
    - herramientas para mover y girar cada vehículo en cada fase, mover el punto de impacto y los extremos de la zona de restos, medir distancias y llevar la separación medida al cálculo 2; cada posición dice su fuente.
  - **Cómo probarlo:** en «El lugar y el croquis», buscar el lugar o escribir coordenadas y tocar el punto de impacto. Cambiar entre las dos versiones: en la de la evidencia, R1–R2 mide 15.89 m; en la declarada, 0 m. Con «Usar esta distancia en el cálculo 2», V3 pasa de 60.27 km/h a 0 km/h en la declarada.
  - **Pruebas:** `packages/cesvi/src/versiones.test.ts` (geometría y versiones) y la e2e `@flujo` de `/cesvi`, con mapa y vía sintéticos.
  - **Qué necesito de René:** la ubicación del km 47+800 (coordenadas o una foto aérea); el dictamen no la da y está en las preguntas para CESVI. Mientras, el perito marca el punto a mano.
- **Incidente de estilos en producción (2026-10-20), resuelto:** el despliegue del PR #63 salió con el CSS de la plantilla de Next (fondo #0a0a0a, Arial, sin `--fondo` ni Anybody) aunque el código era el nuevo. No faltaba nada en git: el build de Vercel restauró la caché de un despliegue anterior a F11a, y el siguiente (PR #64) salió bien. En la laptop y en CI el build siempre estuvo bien.
  - **Comprobado en producción:** en `:root`, `--fondo` vale `#0b0d0f`, el texto va en Anybody y la portada y `/cuenta` se ven como en local.
  - **Para que no se repita:** `apps/web/scripts/css-check.mjs` corre dentro de `pnpm build` (en Vercel y en CI) y falla si el CSS generado no trae `--fondo`, los tokens de la marca, Anybody y las clases del sistema. Tarda milisegundos. Contra el CSS del despliegue malo falla en los 6 requisitos.
  - **Además:** producción construye sin caché (`VERCEL_FORCE_NO_BUILD_CACHE=1` en Vercel): cada despliegue tarda un poco más, pero no reutiliza nada de un build anterior.
- **F11a cerrada** (PR #63). **F11b (E9 con personas) en pausa** mientras dure el trabajo con CESVI; el kit de E9 sigue listo.
- **F11a — experiencia y diseño** (PLAN §11, iniciada el 2026-10-19; rama `feat/f11a-diseno`).
  - **Plan:** `docs/design/plan.md`, con la revisión contra lo genérico. Las decisiones van en el ADR 0045.
  - **Orden de trabajo:**
    1. base: tokens desde `assets/brand/tokens.json`, Anybody autoalojada, marca, íconos, imagen para redes, encabezado, pie e idioma;
    2. flujo guiado `/cuenta` y visor;
    3. portada con cámara por scroll, capa de croquis, revelado y control de velocidad;
    4. demo, recorrido, `/e9`, `/medicion` e historia;
    5. pruebas (e2e escritorio y celular, capturas, axe y movimiento reducido), crítica con capturas, revisión independiente, Lighthouse, LCP y CLS, y E6;
    6. despliegue y la nota «listo para E9».
  - **Interpretación registrada:** `/medicion` es una página para medir E6 en el navegador de la computadora de demo; PLAN §11.5 la nombra pero no la define.
  - **Necesita a René:** la prueba piloto informal con una persona, porque requiere a alguien real.
  - **Avance (2026-10-20, rama `feat/f11a-diseno`):**
    - **Hecho — base:** tokens generados desde `tokens.json`, Anybody autoalojada, marca copiada tal cual, íconos, favicon y manifiesto (`pnpm marca`, comprobados en `generate:check`), rutas `app/(es)` y `app/(en)/en` y el marco del sitio.
    - **Hecho — flujo y visor:** `/cuenta` con sus 4 pasos (`/relato` redirige a `/cuenta`), visor con lecturas, traza y pantalla dividida, croquis sobre papel, y los mensajes del sistema en inglés con su prueba de cobertura. Los paneles de resultados y el informe PDF son bilingües.
    - **Hecho — portada:** los 12 capítulos sobre la escena de Toluca (`components/portada/`), revelación del croquis al 3D, tiempo por scroll con telemetría, control de velocidad que recalcula en el navegador, hipótesis fantasma, cotas de las pruebas y comparador de E5. Cuadros fijos por capítulo e imagen para redes renderizados por el visor (`pnpm portada`, comprobados en `generate:check`). Movimiento reducido sin 3D.
    - **Hecho — demás páginas:** demo, `/e9`, recorrido e historia bilingües en el sistema; datos de las páginas en `{ es, en }` desde `eval/results`; `/medicion` (E6 en el navegador) con `eval/e6_navegador.mjs`. Exportaciones en inglés sin «semilla».
    - **Hecho — pruebas:** e2e de portada, flujo con los 5 eventos de E9, accesibilidad con axe en todas las páginas y pasos, capturas visuales de cada capítulo y paso (referencias en Linux), proyecto de celular, movimiento reducido, sin errores de consola y sin desplazamiento horizontal. Correcciones que salieron de ahí: nombre del enlace de idioma, regiones con desplazamiento enfocables y desbordamiento del croquis en el celular.
    - **Hecho — carga:** three.js y Zod fuera del JavaScript inicial, CSS dentro del HTML y `/cuenta` dibujado en el servidor (ADR 0045 §5).
    - **Hecho — revisión independiente:** 23 hallazgos; 21 corregidos y 2 que no se cambian, con su razón (`docs/design/plan.md` §11). Entre los corregidos: el service worker servía la portada al recargar `/en/…` y `/cuenta`, y la «í» de Anybody se leía «i» a tamaño de lectura (copia corregida con `scripts/fuente.py`).
    - **Hecho — CLS y carga:** la primera medición de Lighthouse dio CLS arriba de 0.1 en `/en`, `/historia`, `/croquis`, `/visor` y `/medicion`. Las causas eran la fuente que llegaba tarde y páginas dibujadas solo en el navegador (ADR 0045 §5):
      - **Fuente:** no se precarga, porque retrasaba el primer pintado. El respaldo tiene las medidas de Anybody en cada rol, los textos al 150 % esperan a Anybody, y los ejes van recortados.
      - **Portada:** el lema tiene renglones fijos y la leyenda del celular va en dos renglones.
      - **Páginas del navegador:** `/medicion` sale del servidor y `/visor` reserva su lugar.
      - **Medición:** `eval/f11_portada.mjs` espera hasta 120 s a que la página quede en reposo y repite las corridas que Lighthouse no termina, anotándolas.
    - **Hecho — la portada ya no se congela por los horneados** (ADR 0046): los horneados con Rapier ceden el hilo principal. La precompilación de materiales se midió y se descartó (`eval/results/f11_tareas_largas*.json`).
    - **Hecho — e2e completo** en escritorio y celular, por bloques, con el build de la fuente nueva. `eval/results/f9_precarga.json` está al día.
    - **Siguiente:**
      1. con la laptop conectada, volver a medir con Lighthouse `/en` y `/visor` (el build cambió desde que se midieron: sin precompilación); las otras 8 páginas ya están medidas con este código o con uno que no cambia la carga. Después, `node eval/f11_portada.mjs --unir`. E1 no cambia (la extracción no se tocó). E6 queda para René (ver «Bloqueado»);
      2. PR, CI con las referencias visuales nuevas, merge y despliegue en Vercel;
      3. nota «listo para E9».
- **Fase actual: F11** (ver PLAN §13). F10 quedó cerrada el 2026-10-18 (#42 a #46): E5 publicado (test corrido una vez) y la galería con fotos reales. F9 quedó cerrada el 2026-10-17 (#25 a #41): demo sin red, E7 y E8 en verde y todas las exportaciones. F8 se cerró el mismo día (#20 a #24, E6 cumple).
- **Pendientes físicos de F7:** hechos. El pendiente 1 (test CISS de Relatos-MX y prompt v2) quedó hecho el 2026-10-14 (PR #11, ADR 0012).
- **Rigidez lateral, hecha** (PR #12, ADR 0013). Sale de 1,265 pruebas de barrera móvil de NHTSA. En el test de E3, el error en costados baja de 11.04 a 8.51 km/h.
- **Rigidez trasera, hecha** (PR #13, ADR 0014). Sale de 136 pruebas FMVSS 301 con barrera rígida, modelos 1975–2004. En el test de E3, el error en traseros baja de 16.45 a 7.68 km/h; en conjunto, 8.85 km/h contra 8.19 de WinSMASH.
- **Inercia de guiñada medida, hecha** (PR #15, ADR 0015). Viene de la base de parámetros inerciales de NHTSA, 164 vehículos medidos: el error de la inercia baja de 10.0 % con la placa uniforme a 5.3 %.
- **Fase de las marcas, hecha** (rama `feat/f7-marcas-derrape`, ADR 0016). Contrato 1.1.0 con `evidencias[].fase`, resultado 1.5.0 y la evidencia nueva `marcas_despues` en la inversión.
- **Moto caída, hecha** (rama `feat/f7-moto-caida`, ADR 0017): arrastre medido de Peck et al. 2014, muestreado en Monte Carlo y en la inversión; resultado 1.6.0.
- **Fase de las marcas en la extracción, hecha** (rama `feat/f7-fase-extraccion`, ADR 0019): reglas y prompt v3, que pasa a producción.
- **F9, paso 1 hecho** (rama `feat/f9-optimizador`, ADR 0027): la inversión usa álgebra lineal (`linalg.py`) y optimizador (`lsq.py`) propios, en Python puro. Frente a SciPy en las 8 escenas con inversión: converge en 8, costo total 24.273 contra 28.5212 y 118 evaluaciones contra 152; mejor en 2, igual en 3 y peor en 3 (`eval/results/f9_optimizador.json`).
- **F9, paso 2 hecho** (rama `feat/f9-port-inversion`): el solver TS produce el resultado completo, con Monte Carlo, inversión y consistencia (`fullResult`). E7 lo compara entero: 68,557 números a 1e-6, más 217 de inversión y consistencia con diferencia máxima 0.01 (ADR 0027).
- **F9, paso 3 hecho** (rama `feat/f9-workers`, ADR 0028): la escena propia (del relato o el croquis, con «Ver en 3D») se reconstruye en el navegador. El Web Worker responde dos veces: primero la reconstrucción para dibujar y después el resultado completo para los paneles; el visor 3D se queda con la primera y la página no se congela. Lo cubren 3 pruebas e2e.
- **F9, paso 4 hecho** (rama `feat/f9-e8`, ADR 0029): E8 cumple. El resultado completo del solver y el horneado con Rapier (restos, volcaduras y ragdolls) son idénticos en Chromium, Firefox y WebKit en las 11 escenas (`eval/results/e8_determinism.json`); antes, con `Math` nativo, el solver coincidía en 8 de 11. Lo logra `dmath` (fdlibm en TS, igual a V8 bit a bit) y `dthree`; el solver completo cuesta ×1.22 en V8 (`e8_costo_dmath.json`), dentro del Web Worker. CI corre E8 en un trabajo propio.
- **F9, paso 5 hecho** (rama `feat/f9-offline`, ADR 0030): la demo funciona sin red. Serwist precarga 67 entradas (11.05 MB, `eval/results/f9_precarga.json`): trozos, cuerpos, texturas, el worker del solver y las páginas. La prueba e2e con la red cortada abre el inicio, el visor en alta (Rapier, ragdoll y texturas), el croquis con «Ver en 3D» (resultado completo en el worker) y el relato, que avisa que necesita red. En E6 (`e6_ab_sw_*.json`), sin costo medible en media; en baja con WebGPU, 0.10 ms por cuadro (85.5 contra 86.1 fps).
- **F9, paso 6a hecho** (rama `feat/f9-exports`, ADR 0031): cuadro PNG (720p, 1080p, 4K o el del visor) y escena glTF con animación, desde el panel «Exportar» del visor. La leyenda vive en `@croquis/scene-schema` y va dibujada y como texto del archivo. Las pruebas e2e abren cada archivo descargado.
- **F9, paso 6b hecho** (rama `feat/f9-video`, ADR 0031): video MP4 y WebM de toda la reconstrucción, dibujado cuadro por cuadro con WebCodecs y Mediabunny, con la marca en cada cuadro y en los metadatos. El respaldo con MediaRecorder se vuelve a fechar cuadro por cuadro.
- **F9, paso 6c hecho** (rama `feat/f9-croquis-export`, ADR 0031): el croquis se exporta en SVG, PNG y PDF desde el editor, con la marca, la semilla, el hash, la atribución de OSM, el norte y una barra de escala nueva.
- **F9, paso 6d hecho** (rama `feat/f9-informe`, ADR 0031): informe PDF desde el visor. Los paneles y el informe comparten sus textos (`lib/textos-resultado.ts`) y los datos inciertos se dicen en palabras. **F9 cerrada.**
- **F10, paso 1 hecho** (rama `feat/f10-inventario`): inventario de E5 en `docs/data.md` y en `eval/results/e5_inventario.json`. Hay 3,620 casos de NHTSA y 8,804 de CISS con perfil medido completo; los números por tipo están en el inventario. CISS ahora trae la posición del daño, con su convención comprobada.
- **F10, paso 2 hecho** (rama `feat/f10-particion`, ADR 0032): el método de E5 quedó escrito antes de medir y la partición está congelada (`eval/e5/particion.json`, SHA-256 `2a894e09…`).
- **F10, pasos 3 y 4 hechos** (rama `feat/f10-reproductor`, ADR 0033): el reproductor de E5 en TS y el ajuste de la forma y el ancho del daño por zona, solo con desarrollo. La malla del visor sigue al solver con una mediana por zona de 0.04 a 0.86 cm por estación. Cambian cinco grupos de zonas; en desarrollo, el error por punto en laterales de CISS baja de 4.99 a 4.67 cm (`eval/results/e5_desarrollo*.json`).
- **F10, paso 5 hecho** (rama `feat/f10-test`): el test de E5 se corrió **una vez** en `e74d971`, con todo fijo (`eval/results/e5.json`). Los números y su lectura honesta están en el README.
- **F10, paso 6 hecho** (rama `feat/f10-galeria`): la galería de E5 está en `docs/galeria-e5/README.md`. Tiene 9 pares de foto real y render de Croquis: 3 frontales, 3 laterales y 3 de poste. El frontal desplazado y el alcance no tienen foto verificable en el test. **F10 cerrada.**
- **F11, paso 1 hecho** (rama `feat/f11-recorrido`, ADR 0034): página de historia (`/historia`) y recorrido técnico (`/recorrido`), con datos generados desde `eval/results/` y una revisión en CI.
- **F11, paso 2 hecho** (rama `feat/f11-demo`, ADR 0035): la demo «Tú eres…» (`/demo`) usa seis relatos de ejemplo con la respuesta grabada de Claude. Las preguntas se contestan en el navegador, y la escena se abre en el croquis o en el visor 3D con hipótesis, sin servidor y sin red.
- **F11, paso 3 hecho** (rama `feat/f11-readme`): el README queda completo contra el checklist de PLAN §15. Lleva el subtítulo, el estado al día y las páginas nuevas, y se agregaron estas secciones:
  - mapa del repo con la documentación de respaldo;
  - pruebas;
  - datos y lo que no cubren;
  - IA responsable;
  - límites medidos y siguiente paso;
  - licencia y atribución (NHTSA, INEGI, OSM, Relatos-MX y assets).
- **F11, pasos 4 y 5 hechos** (rama `feat/f11-guiones`):
  - **Guiones** de los tres videos en `docs/guiones/`.
  - **Kit de E9 listo** para que René lo corra: protocolo, consentimiento, la página `/e9` que anota solo métricas en el dispositivo, y `uv run croquis-eval e9`.
- **F11, paso 6a hecho** (rama `feat/f8-grava`, ADR 0036): la grava suelta ya no se ve como camuflaje.
  - **Todas las calidades:** manchas chicas con bordes suaves y grano de piedra.
  - **Alta y ultra:** textura CC0 que solo se carga si la escena la usa.
  - **Costo** (E6 antes y después en `objeto_fijo_arbol`): 0.5 ms por cuadro en media y 0.27 ms en baja.
  - **Atribución corregida en `assets/ASSETS.md`:** el asfalto es de Dimitrios Savva y el pasto de Charlotte Baglioni.
- **F11, paso 6b hecho** (rama `feat/f8-camellon`, ADR 0037): el camellón se corta a nivel de calle en los pasos peatonales y las rayas centrales se interrumpen.
- **F11, paso 6c hecho** (rama `feat/f8-semaforo-peatonal`, ADR 0038): semáforo peatonal con el contrato 1.3.0. Queda fuera del esquema del LLM, así que los prompts v1–v3 y sus grabaciones no cambian.
- **F11, paso 6d hecho** (rama `feat/f8-osm-rayas`, ADR 0039): las calles de OSM llevan rayas cuando OSM trae `lanes`, y banquetas y guarniciones según la escena. Todo se corta en los cruces.
- **F11, paso 6e hecho** (rama `feat/f8-osm-produccion`, ADR 0040): calles de OSM en producción. El croquis trae las calles del cruce real a partir de coordenadas, con caché, límite por IP y tres instancias de Overpass.
- **F11, paso 6f hecho** (PR #56 y rama `feat/f11-osm-reintentos`, ADR 0040): prueba real de `/api/osm` en producción.
  - **Resultado:** llegó a Overpass y trajo las mismas 22 calles del extracto versionado; la repetición salió de la CDN (`eval/results/osm_produccion_v1_*.json`).
  - **Instancias públicas:** fallan a ratos. La principal encola y responde a los 41–43 s, y private.coffee no contesta (`osm_instancias_*.json`).
  - **Cambios en la ruta:** dos vueltas en 50 s, mail.ru primero, la principal con hasta 45 s, y la cabecera `X-Croquis-Overpass`.
- **F11, paso 6g hecho** (rama `feat/f8-paso-peatonal-nom`, ADR 0041): las calles de OSM llevan rayas de carril también en el croquis 2D. La geometría de rayas y cruces se movió del visor a `@croquis/croquis-2d`, así que los dos cortan en el mismo lugar.
- **F11, paso 6h hecho** (misma rama, ADR 0042): paso peatonal según la NOM-034-SCT2/SEDATU-2022, consultada en el DOF.
  - **Franjas:** de 40 cm, separadas 40 cm.
  - **Largo:** el de la Tabla 8 (6 m en calle primaria).
  - **Orillas:** siguen continuas (5.5.1), lo que cierra el pendiente del ADR 0037.
- **F11, paso 6i hecho** (rama `feat/f8-raya-alto`, ADR 0044): raya de alto (M-6) en los accesos que controla un semáforo o un alto, según `aplica_a` y las fases.
  - **Dónde:** a 1.20 m de la vía que cruza o del paso peatonal, en los carriles del sentido del vehículo.
  - **En qué escenas:** las de plantilla y las del mapa, en el croquis y en el visor.
  - **Límite:** en una recta no se dibuja.
  - **Referencias visuales:** se regeneraron en CI (Linux) las de `lateral_interseccion` e `interseccion_toluca` y se revisaron; las otras 22 salieron idénticas byte por byte.
- **F11, paso 6j hecho** (rama `feat/f11-prompt-v4`, ADR 0043): prompt v4 con el semáforo peatonal, medido con el criterio fijado antes.
  - **Resultado:** **no pasa a producción**. Lee el semáforo peatonal con F1 0.978 en los dos modelos, pero con Sonnet baja el F1 micro común de 0.9354 a 0.9328 en dev; dos corridas de v3 difieren 0.0054.
  - **Lo que se hizo:** lote `dev-007` (30 relatos, escrito y revisado por agentes que no vieron las reglas ni los prompts), glosario por versión (las huellas de v1–v3 no cambian) y E1 con la métrica común.
  - **Gasto:** 5.58 USD.
  - **Criterio con ruido:** queda fijado para el próximo cambio de prompt.
- **Pendientes menores:**
  - texturas triplanares, después de E9.
- **Siguiente paso concreto:** F11 queda en lo que depende de René: E9 (el kit está listo) y la computadora de demo (E6 en alta y ultra). Lo que queda sin René son pendientes menores: texturas triplanares (después de E9) y una v5 del prompt con el criterio con ruido del ADR 0043, si se quiere volver a intentar el semáforo peatonal.

- **E1 del prompt v2 en el primer test, hecho** (PR #14). Sonnet 0.875 → 0.919 y Haiku 0.852 → 0.896. Además, E1 ahora compara cada contrafactual con la repetición del mismo relato (McNemar por tipo): ningún tipo difiere del ruido, y las reglas cambian con el modelo del vehículo en 6 de 52 pares (ADR 0012 §10).
- **F8** cerrada el 2026-10-17 (PR #20 a #24). **F0** cerrado el 2026-10-10 (PR #1), **F1** el 2026-10-10 (PR #3), **F2** el 2026-10-13 (PR #4), **F3** el 2026-10-13 (PR #5), **F4** el 2026-10-13 (PR #6), **F5** el 2026-10-13 (PR #7), **F6** el 2026-10-14 (PR #8), **F7** el 2026-10-14 (PR #9; pendientes registrados); migración a Vercel el 2026-10-14 (PR #10); test CISS y prompt v2 el 2026-10-14 (PR #11).

### Almacenamiento de Vercel (2026-10-23, ADR 0078)

- **Antes:** 7.9 de 10 GB de Deployment Storage y 269 despliegues (193 vistas previas y 76 de producción).
- **Solo despliegan `main` y una rama `preview`** (`apps/web/vercel.json`); las ramas de trabajo ya no crean vistas previas.
- **Borradas 190 vistas previas viejas.** Se conservaron la producción actual y las 3 más recientes; quedan 79 despliegues y producción responde 200.
- **Medición de un despliegue**, antes y después de `outputFileTracingExcludes`:
  - funciones (suma por función): 141.5 → 140.6 MB;
  - archivos únicos: 23.7 → 23.5 MB;
  - estáticos: 21.2 MB de `.next/static` y 7.6 MB de `public/`.
    Los datos crudos ya no entraban; la exclusión evita que entren.
- **Despliegues de producción viejos** (René lo pidió el 2026-10-23): se borraron 72 con la API de Vercel. Se conservaron el actual (alias `croquis-sage.vercel.app`) y los 5 más recientes. Quedan 9 despliegues (6 de producción y 3 de vista previa) y producción responde 200.
- **Pendiente:**
  - las compilaciones de desarrollo de MapLibre (3.7 MB);
  - sacar pdfmake, docx y mediabunny de los trozos de SSR.

## Plan v3 — tramos de cierre (desde el 2026-10-30)

### Arranque (2026-10-30 y 2026-11-01, rama `docs/plan-v3-arranque`)

- **Plan:** `docs/cesvi/entrante/PLAN-CESVI-v3.md` (el original de René) copiado a `docs/cesvi/PLAN-CESVI.md`; la v2 y `PROTOTIPO.md` pasan a `docs/historial/`. `.claude/` (worktrees temporales de agentes) queda fuera de git; se borraron dos worktrees viejos (3 GB) y la rama `feat/cesvi-completitud`, ya fusionada.
- **Guion de T4:** `docs/cesvi/prueba-personas.md` (consigna, orden alterno de los dos casos, las dos narraciones impresas: el alcance de A2010930 y un lateral ficticio en Toluca centro, hoja de registro, pistas permitidas, qué se mide). Las hojas se pasan a `data/prueba-personas/P0X-A.json` con la plantilla `eval/prueba_personas/plantilla.json` y `node eval/prueba_personas.mjs` escribe `eval/results/prueba_personas.json` (medianas por paso, quiénes llegaron al PDF, los tres problemas más frecuentes por clave). Probado con la plantilla.
- **Capturas de T1:** `node eval/t1_capturas.mjs --etiqueta <antes|t1.1|…> --calidad media` abre las 4 escenas de referencia (AXA como escena propia desde `demo/escenas-r11/axa.json`, `lateral_interseccion`, `nocturno_lluvia`, `carambola`) con la GPU real a 1920 × 1080, captura la cámara cinematográfica y la del daño en t = 0.2 s en `docs/cesvi/t1/<etiqueta>/` y mide los fps con el protocolo de E6 (`eval/results/e6_t1_<etiqueta>_<calidad>.json`); el índice es `eval/results/t1_capturas.json`. `measureViewer` ahora espera también a los vehículos de Sketchfab (`__croquisVehicleModelsReady`): sin eso, el cambio de modelos caía dentro de la ventana y el promedio salía a 38 fps con mediana de 147.
- **Lo que muestran las capturas «antes»** (media, laptop, `docs/cesvi/t1/antes/`): plano verde liso hasta el horizonte, cielo plano sin nubes ni horizonte, luz sin reflejos del entorno, vía como franjas grises; de noche con lluvia la cinematográfica es casi negra y solo los faros marcan el asfalto; una captura de la carambola salió en negro (cuadro transitorio al llegar los modelos; se repitió bien con 3 s de espera).

### T1 — Escenario 3D a nivel de juego actual

**T1.1 — Cielo, luz y aire (2026-11-01, rama `feat/t1-1-cielo-luz-aire`, ADR 0094):**

- **Cielo:** de día sigue el de Preetham con el sol calculado; de noche hay domo nuevo con gradiente, estrellas fijas y resplandor de luna (`sky-scene.ts`), horneado en el mismo mapa cúbico. Antes de noche el fondo era un color plano.
- **Luz de ambiente y reflejos:** HDRI CC0 de Poly Haven (`dia`, `nublado`, `crepusculo`, `noche`, elegido por la hora y el clima), sin su sol (tope de radiancia: la primera prueba lavó la escena de día), normalizado a una radiancia media por cielo (`AMBIENT_TARGET`), prefiltrado (PMREM) y girado hacia el azimut del sol calculado (`sky.ts`: `hdriFor`, `hdriRotationY` con prueba de la convención de three.js). El sol directo y las sombras siguen siendo la luz direccional. Solo en media, alta y ultra; baja conserva el hemisferio. Pipeline reproducible `uv run croquis-assets hdri download|build|check` (lock por MD5, manifiesto con SHA-256 y el azimut del sol medido con un decodificador RGBE propio), registrado en `assets/ASSETS.md`; 5.5 MB en `apps/web/public/hdri/`, fuera de la precarga sin red (como los modelos).
- **Exposición por escena** (`exposureFor`): 1 de día, 1.1 en crepúsculo, 2.2 de noche con alumbrado, 2.6 sin él. El tone mapping ya era ACES (lo pone React Three Fiber); no se aclara el cielo: lo visible de noche sale de faros y alumbrado.
- **Aire:** la niebla toma el color del horizonte de cada escena (`fogColorFor`); la densidad sigue saliendo de la visibilidad declarada.
- **Luminarias procedurales** (`proceduralPoles`): con alumbrado declarado y sin postes en la escena, a un lado de cada vía cada 30–55 m según la clase (también sobre las calles del mapa), hasta 160 m de la acción y 40 postes; las más cercanas llevan el cono de luz real dentro del tope del nivel (media: 3 postes, antes 2), con el cono abierto a 68° y 45 m para que alcance la calzada entre postes. El grafo cuenta cuántas son (`luminariasProcedurales`) para la leyenda de T1.3.
- **Pendiente de este subtramo (anotado en el ADR):** sombras en cascada (CSM de three r186) para alta y ultra, que en la laptop no se pueden evaluar; la lluvia sigue de estelas (los charcos y las gotas sobre el piso van en T1.2).
- **Pruebas:** `sky.test.ts` (8), `night-lights.test.ts` (+3), `test_hdri.py` (4). Visor: 311 pruebas en verde; lint y tipos del visor y de la web en verde. (Una cadena de pruebas, tipos y compilación en segundo plano la detuvo Claude Code por falta de memoria de la laptop; se repitió paso por paso en primer plano.)
- **Diagnóstico nuevo y lo que encontró:** `node eval/t1_tirones.mjs --escena <x> [--diag '{"sinHdri":true}']` anota cuadro por cuadro cuánto tardó, qué instante dibujó (`window.__croquisT`), las tareas largas y los pipelines de WebGPU. Con el HDRI, AXA en media daba 13 fps de promedio con mediana de 72: cuadros de 1 a 10 s durante los primeros 15 s, cuando llegan los modelos de Sketchfab y la GPU integrada compila en el hilo principal sus decenas de materiales (ahora con el sombreador de la luz de ambiente); sin HDRI, 52 fps. El arreglo: cada grafo nuevo se precompila con `compileAsync` en segundo plano y se monta al terminar; el cuadro más lento bajó de 9.6 s a 0.15 s (ADR 0094 §6). Esto también mejora el visor sin T1.1: la llegada de los modelos ya congelaba la escena, menos.
- **fps en media, laptop** (`eval/results/e6_t1_antes_media.json` y `e6_t1_t1.1_media.json`, protocolo de E6: mediana de 3 navegadores nuevos, equipo libre; «antes» es `main` en `28406b1`, ya con los modelos de Sketchfab de R10):

  | Escena               | antes: promedio / mediana / p1 | T1.1: promedio / mediana / p1 |
  | -------------------- | ------------------------------ | ----------------------------- |
  | AXA                  | 59.1 / 82.0 / 36.9             | 64.6 / 66.2 / 41.3            |
  | lateral_interseccion | 58.6 / 93.5 / 18.7             | 63.5 / 65.8 / 36.2            |
  | nocturno_lluvia      | 22.7 / 357.1 / 1.6             | 20.8 / 38.9 / 23.1            |
  | carambola            | 37.6 / 98.0 / 1.5              | 59.9 / 64.9 / 28.2            |
  - **Lectura honesta:**
    - El «antes» ya no cumplía los 60 fps de promedio en tres escenas: desde R10 (modelos de Sketfab), la GPU integrada compila los sombreadores de sus decenas de materiales en el hilo principal al primer dibujo, y la ventana de E6 caía en ese tirón (promedios bajos con medianas altísimas). Los fps oficiales de E6 (17 de octubre) son de antes de R10. Eso explica también el p1 de 1.5 fps de la carambola.
    - Con T1.1 el tirón desaparece (precompilado en segundo plano, ADR 0094 §6): las tres escenas de día quedan en 63–65 fps de promedio y 65–66 de mediana, **cumplen la meta de media** (≥ 60 fps mediana). La luz de ambiente del HDRI sobre toda la escena costaba 7 ms por cuadro en esta GPU (AXA 51.5 de mediana), así que en media solo ilumina a los vehículos (§7).
    - **La noche con lluvia no cumple: 38.9 fps de mediana.** Medido con `eval/t1_tirones.mjs`: sin las luminarias procedurales da 46.5; es decir, las luminarias cuestan un 20 % y el resto ya estaba (los modelos de R10, la lluvia de 6000 estelas, los dos faros con cono). Queda como pendiente de T1 (se mide de nuevo en T1.2, donde se toca el piso, que es lo que llena la pantalla de noche): recortar densidad en media (lluvia, un solo poste con foco), nunca la función.
    - La carga inicial sube de 2.3–2.9 MB a 3.8–4.2 MB por el HDRI (1.2–1.7 MB); sigue dentro de los 8 MB de §7.8. El «listo» de E6 sigue siendo el primer cuadro (paramétricos); las capturas y E6 esperan aparte al grafo con modelos ya precompilado (4–5 s más con el bucle de dibujo a 10 cuadros por segundo mientras compila).

- **Resumen para René (T1.1, 2026-11-01):**
  - **Qué ver:** `docs/cesvi/t1/antes/` contra `docs/cesvi/t1/t1.1/` (8 capturas cada una: 4 escenas × cámara cinematográfica y del daño, media, laptop, t = 0.2 s). Lo que cambia: reflejos del cielo en la pintura y el vidrio, el pasto lejano con el color del horizonte; de noche, el domo con estrellas, las luminarias cada tramo con su cono sobre la calzada, la exposición abierta y la niebla cálida: la escena de noche con lluvia pasa de casi negra a legible.
  - **Lo que todavía no se ve y por qué:** la cámara cinematográfica mira 5° bajo el horizonte, así que de día no ve el cielo (lo arregla T1.5); el piso sigue liso y verde (T1.2) y no hay horizonte con cerros ni edificios (T1.3); los faros saturan de cerca (T1.4). En media el HDRI solo ilumina a los vehículos (en alta y ultra, toda la escena).
  - **Lo que no cumple:** la noche con lluvia en media va a 38.9 fps de mediana (meta 60); el 80 % del costo ya estaba antes de T1.1. Se ataca en T1.2.
  - **Qué necesito de René:** aprobar o comentar estas capturas (en el siguiente prompt o en «Bloqueado»). No espero: sigo con T1.2 (vía y suelo).
- **T1.1 fusionado** en `main` el 2026-11-01 (PR #151, `9022fb6`); Vercel lo despliega solo.

**T1.2 — Vía y suelo (plan, 2026-11-01, rama `feat/t1-2-via-y-suelo`):**

- **Listo cuando** (plan v3): en la cámara del daño el piso y la vía se ven como fotografía de un juego actual en las 4 escenas; y los fps de media siguen ≥ 60 (la noche con lluvia tiene que subir de 38.9).
- **Orden de trabajo:**
  1. **Medir qué cuesta la noche** con `t1_tirones.mjs` y los interruptores (`sinLuminarias`, uno nuevo `sinLluvia`, y el estado del piso): hipótesis, el material del asfalto encharcado (ruido 3D por pixel para los charcos, con reflejos) sobre toda la pantalla. Si es eso, los charcos pasan a una máscara precalculada (textura de 256 px con la semilla de la escena) en vez de ruido por pixel.
  2. **Asfalto:** textura PBR también en media (512 px, WebP; medir: ADR 0026 la dejó fuera por 3–4 ms, hoy con KTX2 o 512 hay que volver a medir), desgaste por carril (bandas más oscuras donde ruedan las llantas, con la geometría de los carriles) y parches por semilla; juntas transversales cada 4–6 m en concreto.
  3. **Marcas viales** como calcomanías con desgaste (alfa por ruido fijo), no franjas a 1.2 cm sobre el piso; alcantarillas en calles urbanas.
  4. **Acotamiento y barreras:** acotamiento de grava en `carretera_dos_carriles` y `autopista` (y vías `motorway`/`trunk` del mapa, como AXA) con la textura de grava que ya existe; barrera metálica (perfil de doble onda extruido, postes instanciados cada 4 m) en autopista; guarniciones con su altura real ya existen (0.15 m), banqueta con textura de concreto en media.
  5. **Mojado:** charcos en los bajos (la máscara del punto 1), reflejos del HDRI en el asfalto mojado (ya), gotas sobre el piso con la lluvia (anillos suaves instanciados, pocos).
  6. **Huellas, arrastre y restos** como calcomanías con bordes suaves y gradiente (hoy son cuadriláteros planos) y partículas de vidrio y plástico con sombra (ya `castShadow`); a escala de lo que dio el perito (no cambia la física).
  7. **Capturas «t1.2» y fps** de las 4 escenas; «Resumen para René».
- **Riesgos:** la laptop (texturas en media y más luces de noche); se mide en cada paso y se recorta densidad en media, nunca función.

**T1.2 — hecho (2026-11-02, ADR 0095), a falta de capturas y fps al final del subtramo:**

- **Comentarios de René sobre T1.1** (aprobado con dos cambios, que entran aquí): el pasto de noche con anillos y bandas de color alrededor de cada luminaria y tono oliva → tramado por pixel (`dither.ts`) en pasto, banqueta, acotamiento, asfalto y rayas, y pasto nocturno neutro `#1c1d1b`; la noche con lluvia debe llegar a 60 fps de mediana en media → charcos por mapa en vez de ruido por pixel, lluvia de 4000 estelas en media (se mide al final).
- **Mapa de desgaste** por escena (`road-wear.ts`): rodadas por carril (de las rayas de la plantilla o del mapa), pulido, parches y bajos; el asfalto lo muestrea (`applyWear`) y las rayas se borran hasta la mitad en las rodadas.
- **Texturas en media** (asfalto, concreto, pasto, grava a 512 px): se mide al final; si media no llega a 60, se recorta aquí primero.
- **Acotamientos y barreras** (`road-decor.ts`): grava en carretera y autopista (y `motorway`/`trunk` del mapa, como AXA); barrera metálica con postes cada 4 m en autopista y vías rápidas.
- **Huellas como calcomanías** (`ground-marks-material.ts`): bordes suaves a lo ancho.
- **Pruebas nuevas:** `road-decor.test.ts` (5), `road-wear.test.ts` (4), la `u` de las marcas en `scene-graph.test.ts`; `env-textures.test.ts` actualizada (media carga texturas).
- **No entra (Endurecimiento pendiente):** juntas de concreto y alcantarillas, gotas sobre el piso mojado, acotamiento y barrera en las curvas de la plantilla.
- **T2a:** al 2026-11-02 no hay rama `resultados/prueba-<fecha>` del colaborador; sigue en «Bloqueado».
- **Lo que costó llegar a 60 fps en media** (`t1_tirones.mjs` con `sinTexturas`, `sinTramado`, `sinHdri`, `sinLuminarias`, mediana en AXA): las texturas con normal y rugosidad en el pasto y la calzada, 22 %; el tramado con `sin` por pixel, 12 %; el HDRI de los vehículos, 3 %. Por eso en media las texturas llevan solo el mapa de color (`lite`), el tramado es el ruido de gradiente entrelazado (dos multiplicaciones) y solo de noche, y de noche media dibuja a 0.8 de la resolución (`NIGHT_PIXEL_RATIO_MEDIA`): con cuatro conos de luz, lluvia y piso mojado daba 39 fps a resolución completa y 62.5 a 0.8. El precompilado espera ahora a las texturas (cambiar los materiales después obligaba a compilar en el hilo principal).
- **fps en media, laptop** (`eval/results/e6_t1_t1.2_media.json`, protocolo de E6, mediana de 3):

  | Escena               | T1.1: promedio / mediana / p1 | T1.2: promedio / mediana / p1 |
  | -------------------- | ----------------------------- | ----------------------------- |
  | AXA                  | 64.6 / 66.2 / 41.3            | 52.1 / 62.9 / 25.1            |
  | lateral_interseccion | 63.5 / 65.8 / 36.2            | 74.8 / 76.9 / 41.7            |
  | nocturno_lluvia      | 20.8 / 38.9 / 23.1            | 38.4 / 68.5 / 35.7            |
  | carambola            | 59.9 / 64.9 / 28.2            | 68.0 / 70.4 / 35.3            |
  - **Las 4 escenas cumplen la meta de media (≥ 60 fps de mediana)**, con texturas en pasto, calzada, banqueta y acotamiento, y la noche con lluvia pasa de 38.9 a 68.5 (a 0.8 de resolución). Los promedios de AXA y de la noche siguen por debajo de la mediana por cuadros sueltos de 40–100 ms (p1), que son el recolector de basura y lo que aún se compila al aparecer; se vigilan en T1.3.

- **Resumen para René (T1.2, 2026-11-03):**
  - **Qué ver:** `docs/cesvi/t1/t1.1/` contra `docs/cesvi/t1/t1.2/` (las mismas 8 capturas, media, laptop). Lo que cambia: pasto, calzada, banqueta y acotamiento con textura; rodadas más oscuras y rayas desgastadas donde ruedan las llantas; parches; en AXA, acotamiento de grava y barrera metálica con postes; en la carambola (lluvia ligera) los bajos con agua; las huellas con bordes suaves; de noche, el pasto oscuro y neutro, sin bandas alrededor de las luminarias.
  - **Tus dos pedidos de T1.1:** las bandas y el tono oliva, corregidos (tramado por pixel de noche y pasto `#1c1d1b`); la noche con lluvia, 68.5 fps de mediana en media (meta 60), con el recorte de resolución a 0.8 solo de noche y solo en media (alta y ultra no cambian).
  - **Lo que no entra aquí:** juntas de concreto y alcantarillas, gotas sobre el piso mojado, acotamiento y barrera en curvas de plantilla («Endurecimiento pendiente»). La cámara cinematográfica sigue sin ver el cielo (T1.5); el horizonte sigue vacío (T1.3).
  - **Qué necesito de René:** aprobar o comentar estas capturas. Sigo con T1.3 (entorno más allá de la vía) sin esperar.
- **T1.2 fusionado** en `main` el 2026-11-03 (PR #152, `7f588b6`).

**T1.3 — Entorno más allá de la vía (2026-11-03, rama `feat/t1-3-entorno`, ADR 0096):**

- **Hecho:** entorno procedural por zona con la semilla de la escena (`environment-decor.ts`, puro, con pruebas; `environment-scene.ts`, mallas instanciadas): en ciudad, lotes con edificios de 1–3 niveles y fachadas procedurales (ventanas por nivel, zócalo, de noche un tercio con luz) con retiro de 7 m y un claro de 28 m alrededor de la acción, y árboles de banqueta cada 15 m; en carretera, parcelas con su tono en el suelo, cercas con postes, postes de luz eléctrica cada 45 m y grupos de árboles y arbustos a más de 8 m de la vía; relieve leve (hasta 3 m, plano en el corredor de la vía: la física no cambia); un anillo de cerros a 520 m y, en ciudad, bloques lejanos. La leyenda lo dice: «Entorno procedural (no es el lugar real): N edificios, M árboles, K luminarias, cerros al fondo».
- **Lo que no entra (ADR 0096 §4 y §5):** vegetación con modelos CC0 (los de Poly Haven pesan 46–215 MB por árbol; los paquetes de pocas caras no tienen descarga fija) y los edificios de OpenStreetMap (piden ampliar la consulta, el contrato y el paso del lugar; en México casi no hay). Los dos quedan en «Endurecimiento pendiente».
- **Pruebas:** `environment-decor.test.ts` (4), `scene-graph.test.ts` actualizada; visor 325 en verde; lint, tipos (visor, web y eval/js) en verde.
- **fps en media, laptop** (`eval/results/e6_t1_t1.3_media.json`):

  | Escena               | T1.2: promedio / mediana / p1 | T1.3: promedio / mediana / p1 |
  | -------------------- | ----------------------------- | ----------------------------- |
  | AXA                  | 52.1 / 62.9 / 25.1            | 53.0 / 67.6 / 33.3            |
  | lateral_interseccion | 74.8 / 76.9 / 41.7            | 67.5 / 70.9 / 36.6            |
  | nocturno_lluvia      | 38.4 / 68.5 / 35.7            | 30.0 / 63.3 / 25.3            |
  | carambola            | 68.0 / 70.4 / 35.3            | 61.7 / 64.5 / 30.2            |
  - **Las 4 escenas cumplen la meta de media (≥ 60 fps de mediana)** con el entorno puesto. La primera corrida formal había dado 49.8 de mediana en la noche con lluvia: el anillo de cerros y el perfil urbano se iluminaban con los cuatro focos de la noche y costaban un cuarto de los fps; ahora son siluetas sin iluminación (`MeshBasicMaterial`, ADR 0096 §6) y la noche volvió a 63.3. El promedio de la noche (30) sigue lejos de la mediana por cuadros sueltos de 40–100 ms (recolector de basura y compilación al aparecer), igual que en T1.2; se vigila en T1.4.
  - **Interruptores de diagnóstico nuevos:** `sinEntorno` y `sinRelieve` en `eval/t1_tirones.mjs --diag`, para medir el costo del entorno y del relieve por separado.

- **Resumen para René (T1.3, 2026-11-03):**
  - **Qué ver:** `docs/cesvi/t1/t1.2/` contra `docs/cesvi/t1/t1.3/` (las mismas 8 capturas, media, laptop). Lo que cambia: en Toluca (lateral) y en la carambola, lotes con edificios de 1–3 niveles con ventanas, árboles de banqueta y bloques lejanos; en AXA (carretera), parcelas con su tono, cercas, postes de luz eléctrica y grupos de árboles; cerros al fondo que la niebla funde; relieve leve lejos de la vía; de noche, un tercio de las ventanas encendidas. La leyenda dice «Entorno procedural (no es el lugar real): N edificios, M árboles, …».
  - **Lo que decidí sin preguntar:** árboles procedurales de pocas caras en vez de modelos CC0 (los de Poly Haven pesan 46–215 MB por árbol); los edificios de OpenStreetMap no entran todavía (ningún caso de CESVI los trae); un claro de 28 m sin fachadas y de 22 m sin árboles alrededor de la acción, para que ninguna cámara quede tapada.
  - **Lo que no entra aquí:** señales de tránsito en ciudad, variedad de fachadas (todo es un bloque con ventanas), vegetación con modelos y edificios de OSM («Endurecimiento pendiente»). La cámara cinematográfica sigue sin ver el cielo ni los cerros de frente (T1.5).
  - **Qué necesito de René:** aprobar o comentar estas capturas. Sigo con T1.4 (vehículos, segunda pasada) sin esperar.

- **T1.3 fusionado** en `main` el 2026-11-03 (PR #153, `ba392ad`).

**T1.4 — Vehículos, segunda pasada (2026-11-03, rama `feat/t1-4-vehiculos`, ADR 0097):**

- **Plan (se programa todo primero; capturas «t1.4» y fps al final):**
  1. **Pintura** (`paint-material.ts`): base metálica con hojuelas por celda (hashes, sin texturas) bajo barniz liso; `estado_pintura` del contrato cambia rugosidad, barniz y hojuelas; la pintura dañada usa las mismas hojuelas. Vidrio y cromo con reflejos del HDRI (ya en media por `setVehicleEnvironment`).
  2. **Luces de freno** (`brake-lights.ts`): encienden cuando la trayectoria del solver desacelera ≥ 1 m/s² antes del impacto (coincide con `inicio_frenado`) y, después, solo si el relato dice que aplicó el freno y el vehículo se mueve. Calaveras con material propio por vehículo, de día y de noche.
  3. **Noche:** faros y calaveras encendidos (ya), más el interior tenue de los modelos (tablero).
  4. **Ruedas en los ejes del caso** (`vehicle-models.ts`): la carrocería del modelo se reparte en tres tramos (voladizo delantero, paso entre ejes, voladizo trasero) que se estiran por separado para que los arcos caigan en los ejes del caso; las ruedas se colocan ahí. Cierra el límite de ADR 0086.
  5. **Clases sin modelo:** van → «Shvan '92», microbús/combi → «Shvan 92 Traveller» (los dos de Daniel Zhabotinsky, mismo pipeline), autobús → «Generic Town Bus» (own.guest), tractocamión → «Low Poly Red Semi Truck» (JuraPicksHisNose); los dos últimos con un paso genérico del script de Blender (papeles por material, ruedas por geometría, escala al largo real). Todos CC-BY 4.0, verificados en el API. Baja sigue paramétrica.
  6. **Moto de trabajo de 125 cc:** búsqueda en Sketchfab (2026-11-03) sin un modelo limpio: «125cc Naked Motorcycle» copia una YBR 125 (regla 5), las Super Cub traen marca, el resto son scooters de caricatura. Sigue la enduro; queda en «Endurecimiento pendiente».
  7. Pruebas unitarias de cada módulo; build; capturas «t1.4» (cinematográfica y daño) y fps de las 4 escenas; ADR 0097; «Resumen para René».
- **Hecho (2026-11-03):** todo lo del plan salvo la moto de trabajo. Además, al medir: las piezas fijas de cada modelo se fusionan por material (la combi pasa de 27 a 12 mallas; la noche, de 109 a 82 llamadas de dibujo); de noche en media el HDRI va solo en la pintura y el asfalto mojado no muestrea el cielo (ADR 0097 §6–7); las hojuelas usan un solo hash por pixel; el brillo del tablero bajó de 0.15 a 0.05 (se veía marrón). Escenas de comprobación de la flota nueva en `eval/escenas/flota-{a,b}.json` (capturas en `docs/cesvi/t1/t1.4-flota/`), fuera de las 4 de referencia.
- **Pruebas:** `paint-material.test.ts`, `brake-lights.test.ts` (4, incluida la coincidencia con `inicio_frenado` del alcance), `vehicle-models.test.ts` (reparto a los ejes, fusión de piezas), `scene-graph.test.ts` (calaveras al frenar); visor 333 en verde; pipeline 43 en verde (10 clases); lint y tipos (visor, web, eval/js, ruff) en verde.
- **Protocolo de fps, un ajuste:** `t1_capturas` ahora elige la repetición representativa por su **mediana** de fps (la métrica de §7.8) y guarda las medianas de todas (`repeticiones_mediana`). Antes la elegía por el promedio, que un solo cuadro de 3–7 s (recolector de basura o una compilación tardía, que ya se vigilaba desde T1.2) hunde sin que cambie lo que se ve: en la noche con lluvia, cinco navegadores nuevos dieron medianas de 67.1, 64.5, 58.8, 52.4 (y un 133 de un navegador que no cargó los modelos) y promedios de 41, 32, 33, 20, 107. La laptop oscila ±6 fps según lo caliente que esté (E6 pide equipo frío).
- **fps en media, laptop** (`eval/results/e6_t1_t1.4_media.json`, mediana de 3 navegadores nuevos):

  | Escena               | T1.3: promedio / mediana / p1 | T1.4: promedio / mediana / p1 |
  | -------------------- | ----------------------------- | ----------------------------- |
  | AXA                  | 53.0 / 67.6 / 33.3            | 52.5 / 63.7 / 27.9            |
  | lateral_interseccion | 67.5 / 70.9 / 36.6            | 69.1 / 70.9 / 36.4            |
  | nocturno_lluvia      | 30.0 / 63.3 / 25.3            | 36.9 / 61.7 / 27.2            |
  | carambola            | 61.7 / 64.5 / 30.2            | 64.6 / 68.0 / 21.0            |
  - **Las 4 cumplen la meta de media (≥ 60 de mediana).** La noche con lluvia es la justa: ahí el vehículo B es una combi, que en T1.3 era paramétrica (seis mallas lisas) y ahora es el modelo «Shvan 92 Traveller» con texturas y vidrios bajo cuatro focos. Antes de los tres recortes de arriba daba 48–55; el trazo (`t1_tirones`) atribuía 18 fps al HDRI en todos los materiales de los vehículos, 12 al reflejo del cielo en el asfalto y 7 a las luminarias (que se quedan). Bajar la resolución de noche de 0.8 a 0.7 no cambió la mediana (el cuadro no está limitado por pixeles), así que sigue en 0.8.
  - **Lo que no cambia en alta y ultra:** nada de lo anterior aplica fuera de media.

- **Resumen para René (T1.4, 2026-11-03):**
  - **Qué ver:** `docs/cesvi/t1/t1.3/` contra `docs/cesvi/t1/t1.4/` (las mismas 8 capturas, media, laptop), sobre todo las de daño: pintura metálica con hojuelas bajo barniz (la roja del hatchback de Toluca, la plata de las pickups de AXA), transferencia y rayones con el mismo acabado; de noche, calaveras encendidas y, en la combi, luces de freno; ruedas en los ejes del caso. Y `docs/cesvi/t1/t1.4-flota/`: van, combi, autobús (con interior) y tractocamión con modelo.
  - **Lo que decidí sin preguntar:** las luces de freno salen de la trayectoria del solver (desaceleración ≥ 1 m/s² antes del impacto; después, solo si el relato dice que aplicó el freno); el autobús («Generic Town Bus») y el tractocamión («Low Poly Red Semi Truck») son de otros autores y más sencillos que los de Daniel Zhabotinsky; el tractocamión no trae faros separables (de noche no lleva foco). Todo CC-BY 4.0 en `assets/ASSETS.md`.
  - **Lo que no entra:** la moto de trabajo de 125 cc (no hay una limpia con licencia libre: la única fiel copia una YBR 125); ver «Endurecimiento pendiente».
  - **Qué necesito de René:** aprobar o comentar las capturas de daño de las 4 escenas (el «listo cuando» de T1.4). Sigo con T1.5 sin esperar, y después T1.3b, en el orden de tu mensaje del 2026-11-03.

- **T1.4 fusionado** en `main` el 2026-11-03 (PR #154, `5531b5c`).

**T1.5 — Cámara y presentación (2026-11-03, rama `feat/t1-5-camara`, ADR 0098):**

- **Hecho:** cámara cinematográfica a nivel de calle (3–6 m de altura y lente de 50 a 35 mm según el tamaño de la acción; mira a 1 m de altura con el horizonte en el tercio superior: por primera vez se ven el cielo, los cerros y el perfil urbano de T1.1–T1.3), órbita lenta (0.06 rad/s) alrededor del impacto; cámara lenta en el contacto (el reloj baja a un cuarto a menos de 0.25 s del primer impacto, con rampas de 0.6 s; no toca la velocidad que elige la persona); transiciones suaves de 1.2 s entre cámaras (también desde la libre); leyenda limpia en «Presentar» (texto de CESVI y atribuciones; fuera «semilla», hash y conteo procedural; las exportaciones conservan la semilla); el exportador a Blender hornea la misma cámara lenta en los instantes de muestreo y exporta la cámara nueva.
- **Pruebas:** `cameras.test.ts` (altura, lente, horizonte en pantalla y órbita en alcance, carambola y lateral; mezcla de poses), `cinematic-fx.test.ts` (rampa), `clock.test.ts` (factor sin tocar `speed`), `export/gltf.test.ts` (instantes horneados; la cámara exportada lleva el campo de visión nuevo), `legend.test.tsx` (limpia); visor 340, web en verde; lint y tipos en verde.
- **fps en media, laptop** (`eval/results/e6_t1_t1.5_media.json`, mediana de 3 navegadores nuevos):

  | Escena               | T1.4: promedio / mediana / p1 | T1.5: promedio / mediana / p1 |
  | -------------------- | ----------------------------- | ----------------------------- |
  | AXA                  | 52.5 / 63.7 / 27.9            | 59.0 / 70.9 / 35.1            |
  | lateral_interseccion | 69.1 / 70.9 / 36.4            | 73.0 / 74.6 / 38.3            |
  | nocturno_lluvia      | 36.9 / 61.7 / 27.2            | 39.2 / 70.4 / 34.4            |
  | carambola            | 64.6 / 68.0 / 21.0            | 72.4 / 73.5 / 41.7            |
  - **Las 4 cumplen con margen (≥ 70 de mediana):** desde la calle la cámara ve menos asfalto y pasto de cerca (lo que más pixeles llenaba desde arriba) y más cielo, que es barato.

- **Lo que la cámara nueva deja ver (entrada de T1.3b):** el cielo de día es plano y gris en AXA y la carambola (el HDRI nublado bajo la niebla), los cerros son siluetas lisas, los árboles son esferas sobre palitos, los edificios cajas con ventanas, las cercas rayas; de noche, los puntos del domo (estrellas) se ven como discos grandes desde este ángulo y el perfil urbano son cajas negras. Es exactamente la lista de René para T1.3b.

- **Resumen para René (T1.5, 2026-11-03):**
  - **Qué ver:** `docs/cesvi/t1/t1.4/` contra `docs/cesvi/t1/t1.5/` (cinematográfica y daño, media, laptop): la cinematográfica ahora va a nivel de calle y ve cielo, horizonte y cerros; en el visor, al reproducir con ella, la acción frena a un cuarto en el contacto y las cámaras cambian con una transición de 1.2 s; en las pantallas de CESVI en «Presentar», la leyenda queda limpia.
  - **Lo que decidí sin preguntar:** la lente va de 50 mm (acciones chicas, como el alcance) a 35 mm (cruces anchos y carambolas) y la altura de 3 a 6 m; la distancia encuadra la acción a lo ancho con margen, entre 12 y 34 m; la cámara lenta solo con la cinematográfica, y viaja al video de R11 horneada en los instantes.
  - **Lo que no entra:** profundidad de campo y desenfoque de movimiento en media (siguen siendo de alta y ultra, R10 §7.8).
  - **Qué necesito de René:** un recorrido de 20 s de AXA en modo Presentar con la cinematográfica es el «listo cuando» de T1.5: aprobarlo o comentarlo. Sigo con T1.3b sin esperar.

- **T1.5 fusionado** en `main` el 2026-11-03 (PR #155, `9d31a11`), aprobado por René el mismo día («la cámara a nivel de calle cambió mucho») con tres comentarios que entran en T1.3b.

**T1.3b — Entorno, segunda pasada (2026-11-03, rama `feat/t1-3b-entorno`, ADR 0099):**

- **Hecho (la lista de René del 2026-11-03, más sus tres comentarios de T1.5):**
  - **Árboles impostores** horneados en Blender de tres modelos CC0 de Poly Haven (jacaranda, un árbol pequeño de copa redonda como fresno, uno ancho y bajo como pirul): pipeline `croquis-assets trees lock|download|build|check` (`trees.py`, `blender/hornear_arbol.py`), 627 KB–1 MB por especie en `apps/web/public/arboles/`; tarjetas cruzadas instanciadas con normal horneada, recorte por alfa, vaivén y alfa que sube con la distancia. Palmera procedural (no hay CC0). Fuera las esferas sobre palitos (quedan en baja y para los arbustos).
  - **Fachadas a la mexicana** (`facades.ts`): aplanado CC0 teñido con la paleta de concreto pintado o tabique, herrería en ventanas, zócalo y pretil, cortinas metálicas, toldos y letreros sin texto en los comercios, tinacos, antenas y varillas en la azotea; uno a cuatro niveles.
  - **Suelo**: manchas de tierra (`dirt_floor`) y orillas secas junto a la vía; parche fino de 320 m alrededor de la acción y terreno grueso hasta los cerros; pasto instanciado en alta (6 000 matas) y ultra (12 000).
  - **Cercas y postes con grosor real**, cables con comba entre postes, señales de tránsito genéricas en ciudad, claro de 26 m para los postes alrededor de la órbita de la cámara.
  - **Horizonte sin tazón**: tres capas de cerros a 1 100, 720 y 430 m (anillo del fondo y arcos sueltos con puntas en rampa), tono por distancia; cielo horneado a 512 por cara y nubes con huecos y gradiente.
  - **Noche**: más ambiente (el primer plano ya no es un hueco negro), gotas cercanas más finas y cortas, estrellas finas, edificios sólidos con ventanas encendidas que se leen de lejos.
  - **Leyenda sin «semilla» ni hash** en la vista, en todos los modos y en las capturas (quedan en el dictamen y en las exportaciones).
- **Pruebas:** `tree-impostors.test.ts` (4), `environment-decor.test.ts` (especies, señales, fachadas, cerros en capas), `scene-graph.test.ts` (presupuesto), pipeline `test_trees.py` (4) y `textures check`; visor 344, web, pipeline 47 en verde; lint, tipos y ruff en verde.
- **fps en media, laptop** (`eval/results/e6_t1_t1.3b_media.json`, mediana de 3 navegadores nuevos):

  | Escena               | T1.5: promedio / mediana / p1 | T1.3b: promedio / mediana / p1 |
  | -------------------- | ----------------------------- | ------------------------------ |
  | AXA                  | 59.0 / 70.9 / 35.1            | 55.5 / 66.7 / 27.5             |
  | lateral_interseccion | 73.0 / 74.6 / 38.3            | 71.0 / 71.9 / 38.8             |
  | nocturno_lluvia      | 39.2 / 70.4 / 34.4            | 40.7 / 72.5 / 36.1             |
  | carambola            | 72.4 / 73.5 / 41.7            | 67.5 / 68.5 / 31.2             |
  - **Las 4 cumplen la meta de media (≥ 60 de mediana).** AXA baja de 70.9 a 66.7: desde la calle ve más cercas, cables y orillas; las demás quedan igual o mejor que en T1.5. El pasto instanciado no corre en media.

- **Resumen para René (T1.3b, 2026-11-03):**
  - **Qué ver:** `docs/cesvi/t1/t1.5/` contra `docs/cesvi/t1/t1.3b/` (cinematográfica y daño, media, laptop). Toluca (lateral): fachadas de colores con herrería, tinacos y antenas, árboles horneados y una palmera, señales en la banqueta, cerros en capas al fondo. AXA: cercas de alambre con postes, postes de luz con cables, orillas secas y manchas de tierra, cerros a distintas distancias, cielo con gradiente y nubes. Noche: primer plano con luz, gotas finas cerca, ventanas encendidas de lejos. Sin «semilla» en la leyenda.
  - **Lo que decidí sin preguntar:** fresno y pirul son aproximaciones con los dos árboles de Poly Haven que más se parecen (no existen esas especies en CC0); la palmera es procedural; las texturas de fachada son tres (aplanado, tabique, lámina) y la paleta es de doce colores; el pasto instanciado solo en alta y ultra (§7.8).
  - **Lo que no entra:** cocheras y retranqueos en los lotes, pasto que siga a la cámara, especies exactas (ver «Endurecimiento pendiente»).
  - **Qué necesito de René:** aprobar o comentar estas capturas. T1 queda cerrado por mi parte; sigo con T3 según PLAN-CESVI v3 (orden T2a → T1 → T3 → T6 → T5 → T2b → T7), salvo que digas otra cosa.

- **T1.3b fusionado** en `main` el 2026-11-03 (PR #156). T1 queda cerrado por mi parte; René aprueba a ojo las capturas de cada subtramo.

**T3 — Números defendibles (2026-11-03, rama `feat/t3-numeros`):**

- **Plan (PLAN-CESVI v3 §T3; Python primero, luego el port TS con paridad; se mide todo en `eval/results/`):**
  1. **El rango no depende del muestreo.** Hoy el rango p10–p90 de V2 sale de 12 reajustes con la evidencia perturbada (`inversion._estimate`, sorteos `gauss`/`uniform` del Mersenne Twister con la semilla de la escena) y el Monte Carlo de 64 muestras uniformes; con 20 semillas el p10–p90 de V2 en AXA va de 60.77–113.09 (la de la app) a otros muy distintos (`axa_semillas.json`). Cambio: muestreo estratificado por hipercubo latino en los dos (una permutación por dimensión con `shuffle` de CPython, reproducible en `PyRandom.randrange`, y la normal por la inversa de la CDF de Acklam sobre `dmath.log`), más muestras en el Web Worker (de 12 a 32 reajustes y de 64 a 128 muestras, si el resultado completo sigue por debajo de 10 s en la laptop: `axa_tiempo_navegador`). Medición: `eval/axa_rango_estable.mts` → `eval/results/axa_rango_estable.json`, p10 y p90 de V2 con 20 semillas antes y después; meta: menos de 1 km/h de movimiento entre corridas.
  2. **El rumbo inicial de V2 en el límite (+20°).** `ANGLE_BOUND_DEG = 20` en la inversión; diagnosticar en AXA si el límite es corto o la pose inicial supuesta (`especDeExpediente`) está mal orientada (colineal sobre MEX 15D, rumbo 14.28°); corregir con fuente y medir AXA y las escenas de inversión (`rangos_inversion`).
  3. **Reversa.** El solver ya avanza en reversa con el frente en su lugar (R4b), pero el contrato sigue sin separar el sentido de marcha del rumbo del frente y `cesvi-3a0125cb81` no reconstruye al que retrocede (E-R4: 0 de 9). Contrato (versión menor): `sentido_marcha` por vehículo; solver Python y TS con paridad; la lectura lo marca; E-R4 mide la reversa.
  4. **AXA con sus dos lecturas.** Paso 7, 3D y dictamen con dos bloques con nombre: «Reproducción del método de CESVI con los datos del reporte» (60.27 = 60.27; 63.90 contra 63.15) y «Reconstrucción física de Croquis» (V2 con su rango contra 63.15, valor y porcentaje), y una línea de perito sobre por qué difieren. Nada se ajusta para coincidir.
  5. **E-R4 v4** completa con todo lo anterior, publicada junto a v1–v3; portada y README toman v4 al compilar.
- **T3.1 hecho (2026-11-03, ADR 0100):** hipercubo latino en el Monte Carlo y en los reajustes de la inversión, en Python (`stratified.py`) y en el port TS (`stratified.ts`, `PyRandom.shuffle` igual a CPython), referencias regeneradas (`reconstruct --all`) y paridad E7 en verde; el worker pide 32 reajustes y 128 muestras (`PRODUCTION_SAMPLES`) y la referencia conserva 12 y 64.
  - **Medido** (`eval/axa_rango_estable.mts`, 20 semillas, V2 en AXA como la arma la app):

    |                                        | p10 de V2: mín–máx (movimiento) | p90 de V2: mín–máx (movimiento) |
    | -------------------------------------- | ------------------------------- | ------------------------------- |
    | Antes (`axa_rango_estable_antes.json`) | 59.35–72.56 (13.21)             | 79.81–98.51 (18.70)             |
    | Después (`axa_rango_estable.json`)     | 68.02–68.02 (0.00)              | 92.81–92.81 (0.00)              |

    **Cumple la meta (≤ 1 km/h):** con el diseño fijo el rango de V2 en AXA es el mismo con cualquier semilla (68.0–92.8 km/h con 32 reajustes). Un paso intermedio, con el hipercubo sorteado por la semilla de la escena, dejó el movimiento en 6.0 y 6.8 km/h: los reajustes no lineales conservan ruido de muestreo en los percentiles de salida (ADR 0100 §1).

  - **Regla de la pregunta «velocidad contra evidencia»:** ahora compara el valor indicado con el intervalo del 80 %, no el rango entero del relato (ADR 0100 §5): con el hipercubo, en `peaton_cruce` el rango «como a 40» (30–50) se traslapaba medio km/h con la evidencia (49.5–55.6) y la pregunta se apagaba. Solo esa escena cambia de banderas.
  - **Tiempo en el navegador** (`axa_tiempo_navegador.json`, worker de producción en Chromium, mediana de 3): reconstrucción 74 ms y resultado completo 7 539 ms con 32 reajustes y 128 muestras (antes, con 12 y 64: 54 ms y 7 126 ms). Sigue por debajo de los 10 s.
- **Siguiente paso concreto:** T3.2 (el rumbo inicial de V2 en el límite de +20°): diagnosticar en AXA con `cesvi_axa_diagnostico.mts` y la inversión (`atBound`), corregir con fuente y medir AXA y las escenas de inversión.

### Urgente (René, 2026-11-04): el 3D en blanco en computadoras potentes y la cámara del conductor

Rama `fix/visor-3d-diag`, ADR 0102. René probó la app en producción en computadoras con tarjeta de video y el 3D mostraba unos clips y luego pantalla blanca; la cámara del conductor solo mostraba el respaldo del asiento. Orden que fijó: esto primero, luego T1.3c y después T3.2; fusionar y desplegar en cuanto esté.

- **Diagnóstico (reproducido en la laptop con `eval/t1_memoria_gpu.mjs`, `eval/results/t1_memoria_gpu.json`, etiqueta `antes`, y `t1_memoria_gpu_antes.txt`):** en modo automático el visor arranca en media (58–71 fps), sube a alta a los 10 s y con WebGPU el pase de oclusión ambiental (GTAO) no compila: `textureGather` sobre una profundidad multimuestra no existe en WGSL (el pase hereda las 4 muestras de MSAA del renderer). El módulo queda inválido y con él todos los búferes de comandos siguientes (`GPUValidationError: Invalid CommandBuffer … due to a previous error` en cada cuadro): el renderer no dibuja nada y queda el cielo, que de día es casi blanco en el horizonte. En ultra, además, los destinos del SSR sumaban 40 bytes por muestra (el límite de WebGPU es 32) y el pipeline no se creaba. No es memoria de video ni pérdida del dispositivo: 597 MB estimados en alta y 1 258 MB en ultra, cero pérdidas. Con WebGL 2 (la laptop) nada de esto pasa. Dos cosas más que empeoraban el cuadro: el modo automático juzgaba los fps mientras la escena nueva aún se precompilaba (vacía, 400 fps: subía de media a ultra en 6 s), y nada decía en pantalla que el 3D se estaba preparando.
- **Hecho:**
  - `PostEffects.tsx`: los pases van sin MSAA (`samples: 0`; el antialiasing de alta y ultra es el temporal) y la normal, el metal y la rugosidad del SSR van en un solo destino (32 bytes por muestra).
  - `?diag=1` (`diagnostics.ts`, panel en `visor-app.tsx`, `window.__croquisDiagnostico`): backend y preferencia, GPU (`adapterInfo` o `UNMASKED_RENDERER`), calidad, dpr y generación, lienzo, fps, memoria estimada (texturas, pantalla, sombras), último error y pérdida.
  - Recuperación (`recovery.ts`, pruebas): `onDeviceLost` y `onError` del renderer registrados; una pérdida recrea el visor; si se repite en 120 s baja un nivel y lo fija de techo del automático; a la cuarta, aviso con «Reintentar» y «Usar calidad media». Excepciones del ciclo de dibujo atrapadas y registradas (30 seguidas cuentan como pérdida); límite de error de React alrededor del `Canvas`; el renderer se desecha al desmontar (antes cada cambio de calidad dejaba uno vivo). Aviso «Preparando el dibujo 3D…» mientras se precompila; el automático y la prueba de backend esperan al grafo listo.
  - Cámara del conductor (`driverEyeOffset`, `DRIVER_FOV` 70°, `DRIVER_NEAR_M` 0.05, `DRIVER_EYE_LIFT_M` 0.1): en el asiento, 0.2 m delante del centro entre ejes y 0.37 m a la izquierda, sin las personas a bordo de ese vehículo. Capturas en `docs/cesvi/t1/conductor/` (`eval/t1_conductor.mjs`).
- **Memoria de video estimada por nivel (`t1_memoria_gpu.json`, 1080p, `lateral_interseccion`, laptop):**

  | Nivel | Antes (pases con MSAA 4) | Después  | Texturas de la escena           | Errores de GPU después |
  | ----- | ------------------------ | -------- | ------------------------------- | ---------------------- |
  | media | 116.1 MB                 | 116.1 MB | 49.3 MB                         | 0                      |
  | alta  | 597 MB                   | 438.1 MB | (no llega a listo en la laptop) | 0                      |
  | ultra | 1 258 MB                 | 975.5 MB | (no llega a listo en la laptop) | 0                      |

  En la laptop alta y ultra no terminan de precompilar en 7 min (9 y 4 fps mientras compilan, en los dos backends): es lentitud de la GPU integrada, no un error; con el aviso en pantalla y sin errores de GPU, en las computadoras potentes deben llegar en segundos. **Pendiente de confirmar por René con `?diag=1`** en esas computadoras (captura del panel).

- **Pruebas:** `recovery.test.ts`, `diagnostics.test.ts`, `cameras.test.ts`; e2e `visor.spec.ts` (`?diag=1` y una pérdida simulada con `window.__croquisGl.onDeviceLost` que recrea el visor sin pantalla en blanco).
- **Fusionado y desplegado:** PR #158 en `main` (`df1c280`); Vercel lo publicó en producción el 2026-11-04 (deployment del commit, `success`).
- **Cámara del conductor, segunda pasada (comentarios de René sobre las capturas; rama `fix/camara-conductor`):** luz de relleno en la cabina solo con esa cámara; altura del ojo por clase y mirada 7° abajo (horizonte en el tercio superior, techo apenas visible); la pickup con el ojo 0.6 m adelante del centro de masa (la cabina va adelante de la caja: con el ojo en el centro la cámara quedaba detrás del respaldo). Medido con `eval/t1_conductor.mjs` (`eval/results/t1_conductor.json`): fracción de pantalla en negro por vista, meta ≤ 35 %; las capturas de referencia pintan el backend fijo (`renderer=webgl`), porque con «auto» la prueba de backend recreaba el lienzo justo al capturar.

  | Escena               | Conductor | Negro  |
  | -------------------- | --------- | ------ |
  | alcance              | A         | 0.8 %  |
  | alcance              | B         | 7.6 %  |
  | carambola            | A         | 0.8 %  |
  | carambola            | B         | 7.6 %  |
  | carambola            | C         | 0.9 %  |
  | frontal_curva        | A         | 1.0 %  |
  | frontal_curva        | B         | 3.1 %  |
  | glorieta             | A         | 0.7 %  |
  | glorieta             | B         | 1.2 %  |
  | interseccion_toluca  | A         | 0.8 %  |
  | interseccion_toluca  | B         | 0.7 %  |
  | lateral_interseccion | A         | 0.3 %  |
  | lateral_interseccion | B         | 5.9 %  |
  | motociclista         | A         | 0.8 %  |
  | motociclista         | B         | 1.1 %  |
  | nocturno_lluvia      | A         | 13.4 % |
  | nocturno_lluvia      | B         | 11.5 % |
  | objeto_fijo_arbol    | A         | 7.4 %  |
  | peaton_cruce         | A         | 7.9 %  |
  | poste                | A         | 21.5 % |
  | reversa              | A         | 0.7 %  |
  | reversa              | B         | 8.0 %  |
  | volcadura            | A         | 32.7 % |
  | volcadura            | B         | 0.8 %  |

  Cumple: sí (peor volcadura A, 32.7 %). Capturas en `docs/cesvi/t1/conductor/`.

#### Resumen para René (3D en blanco y cámara del conductor)

- **Qué era:** en alta y ultra con WebGPU (las computadoras con tarjeta de video), el pase de oclusión ambiental no compilaba y el visor dejaba de dibujar: quedaba el cielo, casi blanco. En ultra fallaba también el pipeline de reflejos. En la laptop (WebGL 2) no pasaba.
- **Qué hay ahora:** los pases de postproceso sin MSAA y los reflejos en un destino; diagnóstico con `?diag=1`; si el dispositivo se pierde, el visor se recrea solo, baja de calidad si se repite y, si no puede, te ofrece «Reintentar» o «Usar calidad media»; nunca pantalla blanca. **Ya está en producción** (PR #158). La cámara del conductor va en los ojos del conductor (70°, plano cercano 5 cm) y, con tus comentarios, en una segunda pasada: luz de relleno en la cabina, ojo por clase, mirada 7° abajo, pickup corregida; ninguna vista de conductor pasa del 35 % de negro (peor: volcadura A, 32.7 %).
- **Cómo probarlo:** en producción abre el visor con `?diag=1` (p. ej. `/visor?escena=lateral_interseccion&calidad=auto&diag=1`) en las computadoras potentes y mándame la captura del panel de abajo a la izquierda (backend, GPU, calidad, memoria, fps, pérdida, último error). Prueba también `calidad=ultra` y la cámara «Conductor A/B».
- **Qué necesito de ti:** esa captura; aquí no puedo correr alta ni ultra a velocidad real.

### T1.3c — Defectos de la segunda pasada del entorno (René, 2026-11-04; ADR 0103)

Rama `feat/t1-3c`. Lo que René vio en las capturas de T1.3b y cómo quedó:

- **Costura vertical en los impostores:** la tarjeta vista de canto se desvanece con el ángulo entre su normal y la vista; ya no hay línea.
- **Palmera pixeleada:** fronda como textura con mipmaps (silueta en el alfa, foliolos por tono, sin huecos), 12 frondas de 6 segmentos.
- **Cielo de día casi blanco:** era el recorte a blanco del mapeo tonal en los 9° de cielo que ve la cámara a nivel de calle (franja medida en (227, 227, 227)). El cielo horneado se atenúa hacia el horizonte y lleva un tope de luminancia que conserva el tono: ahora azul claro con gradiente ((183, 206, 213) arriba, (164, 178, 179) junto a los cerros); turbidez 1.6, nubes más bajas, niebla de día azulada.
- **Noche verde olivo:** domo y niebla azul oscuro neutro a casi negro (`#1b2030` → `#04060b` con alumbrado).
- **Fachadas:** paleta clara y poco saturada (claridad sRGB > 0.6, saturación HSV < 0.45), marcos claros, cornisa con sombra, zócalo, y relieve real: cornisa saliente y una losa de balcón por edificio (70 % de los de dos niveles o más).
- **fps en media** (`eval/results/e6_t1_t1.3c_media.json`, protocolo E6 de T1: Chromium nuevo, mediana de las repeticiones):

  | Escena               | fps mediana |
  | -------------------- | ----------- |
  | lateral_interseccion | 62.1        |
  | nocturno_lluvia      | 65.8        |
  | axa                  | 80.6        |
  | carambola            | 68          |

  Las cuatro ≥ 60 fps. Capturas en `docs/cesvi/t1/t1.3c/` (cinematográfica y daño, media).

- **Pruebas:** `t13c.test.ts` (noche, niebla, paleta, fronda) más las del entorno; lint, tipos y unitarias del visor en verde.

#### Resumen para René (T1.3c)

- **Qué quedó:** sin costura en los impostores, palmera sólida sin rayas, cielo de día azul claro con gradiente (y nubes donde la cámara mira más arriba), noche azul oscuro neutro, fachadas claras y poco saturadas con marcos, cornisas, zócalo y salientes. Media sigue ≥ 60 fps en las 4 escenas.
- **Cómo verlo:** capturas en `docs/cesvi/t1/t1.3c/` (compara con `t1.3b/`); en producción, `/visor?escena=lateral_interseccion&camara=cinematica` y `escena=nocturno_lluvia`.
- **Qué necesito de ti:** tu ojo sobre esas capturas; si el cielo bajo te sigue pareciendo pálido, el tope de luminancia del horizonte (`SKY_LUM_CAP_HORIZON`, 0.4) se baja.

### Urgente (René, 2026-11-04, tarde): congelamientos del 3D en la MacBook M1 (ADR 0104)

Rama `fix/recorrido-rendimiento`. René probó `/cesvi/casos/a2010930` y `/visor?escena=lateral_interseccion&diag=1` en una MacBook Pro M1 con Chrome: el 3D tardaba más de 30 s en mostrar algo («Preparando el dibujo 3D…» indefinido, fondo gris), se congelaba al reproducir y al pulsar las cámaras, el paso «Los daños» congelaba la página, en la cámara del conductor la bolsa de aire propia tapaba medio tablero, y en alta (a donde subía solo el automático) Chrome avisaba «Page Unresponsive» (dpr 3, lienzo 3767 × 1562, 516 MB de pantalla). Lo que se encontró con trazas de Chrome y perfil de CPU, y lo que se hizo, está en el ADR 0104; aquí las cifras.

- **Medición:** `apps/web/e2e/tirones-recorrido.spec.ts` (Chromium con GPU real, `PerformanceObserver` longtask, traza de Chrome con perfil de CPU, gancho a `createRenderPipeline`, CPU normal y ×4 por CDP, `deviceScaleFactor` 1, 2 y 3). No bloquea el merge. Escribe `eval/results/t1_tirones.json` con las etiquetas `antes` (rama antes de tocar nada), `antes_carga` (primer cuadro antes de la carga progresiva), `antes_dpr` (antes del tope de dpr), `despues` y `verificacion_alta`. Las trazas y la lista completa de programas por fase quedan en `apps/web/test-results/` (fuera del repositorio).
- **Causas (laptop de referencia, Intel UHD, WebGL 2 sobre ANGLE/D3D11):** precompilado de todo el grafo de una vez y al final (23 s en una tarea con la CPU ×4; nada se veía hasta terminar); programas de sombras sin precompilar (cada vehículo compilaba el suyo al entrar en la sombra del sol: tirones de 100–350 ms a media reproducción) y su calentamiento en una sola tarea de 11 s; cada llegada (modelos, HDRI, texturas, árboles, restos, personas) regeneraba todo; cambiar de cámara cambiaba la cuenta de luces (la luz de la cabina) y regeneraba los sombreadores; la calidad automática subía de nivel a media sesión y cada cambio recrea el renderer (1–5 s); el mapa seguía montado bajo el 3D y el reloj avisaba a 15 Hz (página a 10 fps); el clic de cámara tardaba 4–6 cuadros en llegar al dibujo.
- **Hecho (código):** `packages/viewer/src/precompile.ts` (precompilado progresivo, objeto por objeto, en orden de revelado, sombras calentadas una por una con el cebo y la copia de cámara, por contexto de dibujo incluido el nodo de contexto del pase), `dpr.ts` (tope por nivel y por memoria de pantalla ≤ 150 MB), `preload.ts` (el trozo de `three/webgpu` y los modelos se bajan al entrar al caso), `SceneViewer.tsx` (grafo montado escondido y revelado, lo que llega se esconde y compila en segundo plano, grafo provisional sin entorno mientras llegan los modelos, PMREM del HDRI provocado antes, cámara viva, luz de cabina siempre presente, bolsa de aire propia oculta en la cámara del conductor, marcas de usuario `croquis: …`), `PostEffects.tsx` (publica los pases), `diagnostics.ts` (tareas largas con causa, `precompilado`), `backend-choice.ts` y `quality.ts` (sin prueba de backend en vivo; el automático solo baja y nunca con el visor abierto), `gpu-tier.ts` (Apple Silicon: media), `visor-app.tsx` (tope media en WebGL, techo de sesión, aviso grande hasta ver algo y nota «Preparando la reproducción · revelado n/N», `?backend=` alias, clave nueva de backend manual), `recorrido-caso.tsx` y `reconstruccion.tsx` (mapa montado pero quieto bajo el 3D, reloj a 4 Hz, `?diag=1`, `?calidad=` y `?renderer=` en el caso, prefetch).
- **Pruebas:** `precompile.test.ts`, `dpr.test.ts`, `backend-choice.test.ts`, `quality.test.ts`, `diagnostics.test.ts`, `gpu-tier.test.ts`.
- **Antes y después (laptop de referencia; la M1 de René es más rápida en todo esto):**

  | Caso                                                                                    | Antes                         | Después                                                                |
  | --------------------------------------------------------------------------------------- | ----------------------------- | ---------------------------------------------------------------------- |
  | AXA, CPU normal: tareas > 100 ms en 15 s de reproducción                                | 5 (la peor 1 837 ms)          | 0 (ningún programa compilado al reproducir)                            |
  | AXA, CPU normal: del clic de cámara al cuadro con la cámara nueva                       | 137–227 ms                    | 23–39 ms                                                               |
  | AXA, CPU normal: primer cuadro con algo de la escena                                    | 45.7 s (todo o nada)          | 8.4 s (la escena va apareciendo; modelos a los 7.5 s)                  |
  | AXA, CPU normal: reproducción lista (todo precompilado)                                 | 45.7 s                        | 53 s en segundo plano, con la escena a la vista                        |
  | AXA, CPU ×4: tarea más larga al reproducir                                              | 4 487 ms                      | 185 ms, y es el cuadro mismo (110–185 ms cada uno; no se compila nada) |
  | AXA, CPU ×4: respuesta de cámara                                                        | hasta 1 478 ms                | 104–247 ms                                                             |
  | Visor, dpr 2, media, WebGL, CPU ×4 (como la M1): dpr, lienzo, memoria de pantalla       | 2, 3425 × 1339, 140 MB        | 1.5, 2569 × 1004, 78.7 MB                                              |
  | Visor, dpr 2, media, WebGL, CPU ×4: tareas > 100 ms al reproducir / respuesta de cámara | 46 (máx. 166 ms) / 347–886 ms | 13 (máx. 224 ms) / 62–102 ms                                           |
  | Visor, dpr 3, alta, WebGL, CPU ×4: dpr, lienzo, memoria de pantalla                     | 3 (no dibujó en 300 s)        | 1, 1713 × 670, 100.6 MB; llega a dibujar                               |
  | Paso «Los daños»: lienzos                                                               | —                             | 1 (el mismo visor)                                                     |

  Lo que René midió en la M1 con la versión anterior (sus capturas): media dpr 2, 2512 × 1042, 10 fps, «Preparando…» sin fin; alta dpr 3, 3767 × 1562, 516 MB de pantalla y «Page Unresponsive».

- **Lo que no cumple todavía (y por qué):**
  - **Alta en WebGL** sigue compilando programas al reproducir (91 en la laptop, con sus tirones): el pase de sombras dentro de la posproducción compila con otra clave de contexto. Por eso el automático en WebGL (y en Apple) se queda en media; alta solo entra a mano (`?calidad=alta`). Subir a alta en Apple solo cuando alta esté precompilada en segundo plano (lo que pidió René) queda pendiente: exige un grafo que no se rearme al cambiar de perfil.
  - **CPU ×4:** cada cuadro del dibujo cuesta 110–185 ms de hilo principal (71 llamadas de dibujo y el recorrido de nodos de three por objeto); ahí la meta de ≤ 100 ms pide menos trabajo por cuadro, no más precompilado.
  - **Primer cuadro ≤ 5 s:** 8.4 s en la laptop, dominado por la decodificación de los modelos (7.5 s) con el hilo ocupado en el cielo y las texturas; en la M1 debería quedar dentro.
  - **Precompilado completo:** 50–55 s en la laptop (cada enlace de programa bloquea 0.3–2 s en ANGLE/D3D11; en WebGPU los pipelines se crean en paralelo). Mientras tanto la escena se ve y los botones responden; la reproducción automática espera a que termine (se puede dar play antes).
  - Un programa de los restos (`restos_plasticos`) se compila al arrancar la reproducción (asíncrono, sin tirón): la rama de los restos se vuelve a agregar al grafo al iniciar; falta ver por qué.

#### Resumen para René (congelamientos en la M1)

- **Qué hay ahora:** la escena aparece objeto por objeto en cuanto están los modelos (ya no «Preparando…» sin fin: el aviso grande dura hasta que se ve algo, y luego una nota chica dice «Preparando la reproducción · revelado n/N»); nada se compila al reproducir ni al cambiar de cámara; las cámaras responden en el siguiente cuadro; en la cámara del conductor ya no aparece la bolsa de aire propia; el paso «Los daños» usa el mismo visor; el mapa queda quieto bajo el 3D; el dpr nunca pasa de 1.5 en media ni de 2 en alta, y baja hasta que la pantalla cabe en 150 MB; en Apple y en WebGL el automático se queda en media y no sube en la sesión; el backend por omisión en la M1 es WebGPU (lo que la prueba vieja había guardado se ignora; `?backend=webgl` para comparar).
- **Cómo probarlo en la M1 (en producción, con `?diag=1`):** `/cesvi/casos/a2010930?diag=1` y `/visor?escena=lateral_interseccion&diag=1&auto=1`; y para comparar, los mismos con `&backend=webgl`. En el panel de diagnóstico fíjate en backend, calidad (debe decir «automática: inicial media (Apple Silicon)…»), dpr (≤ 1.5), lienzo, pantalla (MB), «precompilado» (de «revelado n/N» a «listo») y «tareas largas» (las últimas, con su causa). Mándame las capturas de los dos backends y, si algo se congela, el texto de «tareas largas».
- **Qué no entra en esta entrega:** alta en Apple en segundo plano (pendiente arriba) y la meta de ≤ 100 ms con la CPU ×4 (es el costo del cuadro).

### Cámaras tras el #161 (René, 2026-11-04, noche; ADR 0105)

Rama `fix/camaras-vivas`. René probó el #161 en la M1 (WebGPU, media, dpr 1.5, 60 fps, precompilado listo: el congelamiento quedó resuelto) y encontró cinco fallas de cámaras y de diagnóstico.

- **Causa de las fallas 1 y 2 (regresión del #161):** la «cámara viva» guardaba el valor del botón tal cual; el de Conductor A/B es `conductor-<id>`, que no es un modo de cámara: la pose no cambiaba y el valor se quedaba atascado. Ahora lleva modo y vehículo (`cameraFromButton`), y la transición y el plano cercano van con el cuadro.
- **Cinematográfica sin obstáculos:** rayo de la cámara al impacto en −1, 0 y +1 s; se elige el menor giro de la órbita o subida que despeja (`chooseCinematicAdjust`). En lateral_interseccion el poste del semáforo ya no tapa el impacto.
- **Línea de visión:** solo en la cenital y la libre, con su leyenda en pantalla; nunca en la cámara del conductor.
- **Tareas largas «sin marca»:** la marca se ponía dentro de la tarea y se buscaba antes; ahora cuenta la de dentro. Eran el armado del grafo. El provisional (nunca se muestra) va sin vehículos, daño ni desgaste; el definitivo aplica el desgaste y el daño de cada vehículo en tareas aparte, y el desgaste se calcula solo cerca de cada carril (mismo resultado bit a bit) y en caché. `?diag=1` muestra «armado del grafo» por partes.
- **Si los modelos no cargan**, el grafo se arma con los paramétricos (antes se quedaba en «Preparando…»).
- **Pruebas:** unitarias en `cameras.test.ts` (botones, igualdad de cámaras, ajuste de la cinematográfica), `diagnostics.test.ts` (marca dentro de la tarea) y `road-wear.test.ts` (desgaste nuevo = anterior, bit a bit); e2e `apps/web/e2e/camaras.spec.ts` (no bloquea el merge: GPU real): los 6 botones en AXA y en lateral_interseccion, con WebGPU y con WebGL, pasa en las cuatro combinaciones. Capturas de las 6 cámaras en las dos escenas en `docs/cesvi/t1/camaras/`.
- **Medido (laptop de referencia, WebGPU, `?diag=1`, lateral_interseccion):**

  | Tarea al cargar              | Antes                         | Después                            |
  | ---------------------------- | ----------------------------- | ---------------------------------- |
  | Armado del grafo provisional | 1 348 ms («sin marca»)        | ya no hay tarea larga              |
  | Armado con los modelos       | 670 ms («sin marca»)          | 250–380 ms (con nombre)            |
  | Desgaste de las rayas        | dentro del armado, 190–340 ms | tarea aparte, 90 ms                |
  | Daño de los vehículos        | dentro del armado, 255–426 ms | una tarea por vehículo, 110–250 ms |

  Al reproducir y al cambiar de cámara no hay tareas de más de 100 ms (AXA, CPU normal: respuesta de cámara 30–59 ms).

- **Pendiente** (en «Endurecimiento pendiente»): la llegada del HDRI (210–290 ms en la laptop), el armado con los modelos y el daño por vehículo siguen por encima de 100 ms en la laptop (en la M1, aproximadamente la mitad); partirlos más es el siguiente paso si en la M1 siguen apareciendo.

#### Resumen para René (cámaras tras el #161)

- **Qué era:** la cámara «viva» del #161 no reconocía los botones de Conductor A/B (`conductor-<id>`), así que la vista se quedaba donde estaba y a veces el botón se marcaba sin que nada cambiara.
- **Qué hay ahora:** Conductor A/B en los ojos de su conductor (probado en AXA y en lateral_interseccion, con WebGPU y WebGL), cada botón cambia la vista en el siguiente cuadro, la cinematográfica busca un ángulo sin el poste, la línea de visión solo en cenital y libre con su leyenda, y en `?diag=1` cada tarea larga dice qué era («armando: daño de veh-a», «llegó el HDRI del cielo»…).
- **Cómo probarlo en la M1:** `/cesvi/casos/a2010930?diag=1` y `/visor?escena=lateral_interseccion&diag=1&auto=1`: pulsa las seis cámaras durante la reproducción y en pausa; mándame una captura de cada conductor y el texto de «tareas largas» y «armado del grafo».

### Fotos del dictamen y calidad automática que baja (René, 2026-11-04, noche; ADR 0106)

Rama `fix/fotos-dictamen`. René mandó la captura del dictamen de un caso nuevo («En el impacto (0 s)» y «En reposo (+4.0 s)» idénticas, llantas fuera de sus salpicaderas, el auto hundido, marcas rojas junto a la llanta trasera) y pidió D (bajar con fps < 24 durante 5 s).

- **C1, fotos idénticas:** la foto tomaba la cámara que tuviera el visor (la del conductor o la cenital: con los vehículos detenidos, impacto y reposo se ven igual) y no esperaba al visor. Ahora `captureFrameReady` espera al grafo listo, dibuja el instante dos veces y usa la cinematográfica sin tocar la cámara del visor. El e2e del flujo de un caso nuevo compara las dos fotos (falla si cambia menos del 2 % de los píxeles): pasa.
- **C2, ruedas y piso:** medido en las ocho clases con modelo y escena de ejemplo (`eval/t1_ruedas.mjs`, `eval/results/t1_ruedas.json`, capturas en `docs/cesvi/t1/ruedas/` en WebP), las ruedas quedan en los ejes del caso, centradas en sus huecos y apoyadas, en el inicio, el impacto y el reposo. Lo que estaba mal: los vehículos iban siempre a altura 0, y sobre la banqueta (la pickup de lateral_interseccion en reposo) o el pasto con relieve se veían hundidos. Ahora se apoyan en lo más alto entre el relieve y banquetas o camellones (`ground-height.ts`).
- **C3, marcas en el piso:** eran los aros de la línea de visión (naranja cuando algo tapaba) y el anillo del impacto. Las fotos del dictamen van sin marcadores de interfaz (`sinInterfaz`). Fotos de muestra: `docs/cesvi/t1/ruedas/dictamen-*.webp`, tomadas con el visor en «Conductor A».
- **D:** con el visor a la vista y el grafo listo, si los fps de los últimos 5 s no llegan a 24, la calidad automática baja un nivel en ese momento (hasta baja), queda de techo para la sesión y `?diag=1` lo dice en «calidad auto». Nunca sube.
- **Pruebas:** `ground-height.test.ts`, `ground-height-scene.test.ts`, `quality.test.ts` y el e2e del flujo (fotos distintas).
- **Visto y no arreglado aquí** (en «Endurecimiento pendiente»): el autobús de Sketchfab trae las llantas en la carrocería; la pintura transferida cubre todo el costado del vehículo golpeado; un ocupante de la pickup asoma por la puerta en reposo.

#### Resumen para René (fotos del dictamen y calidad automática)

- **Qué era:** las fotos usaban la cámara que tuviera el visor (con la del conductor, impacto y reposo salían iguales) y llevaban los aros de visión y el anillo del impacto; y un vehículo sobre la banqueta quedaba hundido 15 cm. Las ruedas sí estaban en sus huecos en las ocho clases que medí.
- **Qué hay ahora:** fotos con la cinematográfica, del instante pedido, sin marcadores; vehículos apoyados en banquetas y relieve; y si el 3D se queda abajo de 24 fps durante 5 s, baja un nivel y lo dice `?diag=1`.
- **Cómo probarlo:** genera el dictamen de un caso nuevo y compara las tres fotos; y en `docs/cesvi/t1/ruedas/` están las capturas de cerca de cada clase. Si en tu caso las llantas siguen fuera de su hueco, dime la clase del vehículo (o manda el `.json` del caso): en las ocho clases que medí quedan bien.

### AXA abre con su escena colocada, y la app coincide con eval/results (René, 2026-11-06)

Rama `feat/axa-escena-colocada`.

- **Lo que estaba mal:** el caso de ejemplo abría sin posiciones y la escena colocada solo existía en `eval/`. La cifra física variaba según lo que se contestara (49.21 o 41.5 en las capturas de la e2e), y no coincidía con lo medido.
- **El arreglo:** `casoAxa` ahora es `casoAxaSinColocar` más `expedienteAxaReconstruccion`, la misma construcción que usan `eval/` y el video. Se puede seguir cambiando la escena; entonces la cifra cambia, y es lo correcto. Los casos nuevos siguen igual, y la prueba con personas usa «Caso nuevo».
- **Las pruebas leen la cifra de `eval/results/axa_rango_estable.json`, nunca a mano** (V2 71.56, 68.02–92.81; contra 63.15, +8.41 km/h y +13.32 %):
  - La unitaria (`axa-lectura-fisica.test.ts`) comprueba que el código da exactamente eso, con las muestras de producción.
  - La e2e `@flujo` de AXA lo comprueba en Contra CESVI, en Presentar y en el PDF.

**Un número por cantidad (René, 2026-11-06).** La cifra grande de Reconstrucción era la mediana de las simulaciones al contacto (75.2 en AXA) y Contra CESVI decía el mejor ajuste (71.56). Ahora la velocidad de un vehículo es siempre el mejor ajuste, con su rango y dos decimales, en Reconstrucción, Contra CESVI, Presentar, la hoja del dictamen, las citas, los tooltips y el PDF.

- El título de la cifra dice «Velocidad antes del impacto», igual que Contra CESVI: 71.56 es esa cantidad y el diseño decía «al impacto».
- La mediana queda como dato secundario, en su fila («Mediana de las simulaciones») y al pasar el puntero por p50. El histograma marca dónde cae el mejor ajuste.
- El protagonista se elige por el mejor ajuste. Si la evidencia no fija la velocidad, no hay cifra aunque haya mediana.
- **Un límite:** el histograma es de las velocidades al contacto y la marca es la velocidad antes del impacto. En AXA coinciden porque no hay frenado; con frenado, la marca quedaría a la derecha de donde caería ese contacto.
- La e2e de AXA revisa el mismo número, leído de `eval/results`, en Reconstrucción, Contra CESVI, Presentar y el PDF.

**Cifras de los docs corregidas contra `eval/results` (regla de René, 2026-11-06: las que contradigan `eval/results` se corrigen y se anotan aquí):**

| Documento                                   | Decía                              | Dice ahora                                    | De dónde sale                         |
| ------------------------------------------- | ---------------------------------- | --------------------------------------------- | ------------------------------------- |
| `docs/cesvi/PLAN-CESVI.md`, tabla de estado | V2 (56.19–100.49)                  | V2 (68.02–92.81), con nota de T3.1 (ADR 0100) | `eval/results/axa_rango_estable.json` |
| `docs/cesvi/PLAN-CESVI.md`, diagnóstico 3   | rango 56–100, depende del muestreo | 68.02–92.81, con nota de que T3.1 lo resolvió | el mismo                              |

Las entradas fechadas de este archivo y los ADR que citan 63.19–95.96 no se cambian: eran ciertas en su momento y son historia.

**Las pruebas pesadas del §11, en el build de producción** (`e2e/laboratorio-axa.spec.ts`, resultado en `eval/results/laboratorio_axa.json`):

- El recorrido de AXA de Casos al PDF firmado, de día y de noche, pasa. Cruza los actos con teclado y abre tooltips con el foco.
- axe (WCAG 2.2 A y AA): sin problemas serios ni críticos en 10 pantallas, en los dos temas. Había tres y se corrigieron: la etiqueta de la hoja de Casos, la marca «Borrador» y la marca del mejor ajuste, que estaba dentro de la lista del histograma.
- Con movimiento reducido: la cifra sale de inmediato en su valor final y hay 0 animaciones en Contra CESVI.
- Capturas de cada acto a 1440 px en `docs/cesvi/rediseno/laboratorio/capturas/actos/`. Van al README en U7 (plan v4).

**Lighthouse (§11.3), en celular con red 4G y CPU 4× más lenta, build de producción, corrida mediana de 3** (`eval/f11_portada.mjs`, resultados en `eval/results/f11_portada/cesvi*.json`):

| Página                  | Accesibilidad | Rendimiento | LCP    | TBT    | Carga   |
| ----------------------- | ------------- | ----------- | ------ | ------ | ------- |
| `/cesvi`                | 100           | 75          | 1.79 s | 1.22 s | 1.18 MB |
| `/cesvi/casos/a2010930` | 100           | 59          | 2.12 s | 6.39 s | 2.17 MB |

- **La meta de rendimiento ≥ 90 del §11 no se cumple:** 75 y 59. La de accesibilidad sí. LCP y CLS cumplen las metas del proyecto (2.5 s y 0.1).
- **Lo que se arregló:** Casos tenía un LCP de 7.5 s y rendimiento 45, porque las acciones entraban con Motion y no se veían hasta hidratar. Ahora entran con CSS.
- **Lo que queda:** el TBT de la página del caso, que carga el recorrido completo de una vez. Está en «Endurecimiento pendiente»; no se atacó porque el plan v4 rehace el 3D en Unity y esa carga va a cambiar.

### AXA con sus dos lecturas en Contra CESVI y Presentar (T3.4, René, 2026-11-06)

René pidió confirmarlo. **Solo estaba la primera lectura con peso:** la segunda vivía en el detalle plegado de Contra CESVI y no aparecía en Presentar. Ahora están las dos, con el mismo peso.

- **«Método de CESVI con los datos del reporte»:** 63.90 contra 63.15, +0.75 km/h, +1.19 %, y por restos 60.27 contra 60.27.
- **«Reconstrucción física de Croquis»:** la velocidad del solver con su rango contra 63.15, con su diferencia en km/h y %. Sale de `reconstruccionContraCesvi`. Si la evidencia no la fija, lo dice.
- **Una línea de por qué difieren:** la que ya calculaba `contra-metodos.ts`, con la letra del vehículo: EBS con la masa sola contra velocidad de circulación por momento y trayectorias, y el deslizamiento contra las llantas que ruedan.
- **La diferencia con signo y dos decimales («+1.19 %»)** en todas las pantallas (Casos, Contra CESVI, Presentar, la hoja, las citas y el PDF), para que no haya dos redondeos del mismo dato.
- **El PDF** ya lleva la frase de la primera lectura, con su nombre. El §11 pedía las tres cifras también ahí y solo traía dos.
- **Las e2e de AXA** revisan las dos lecturas en las dos pantallas.

**La lectura física de AXA ya no depende de lo que se conteste:** ver la sección siguiente («AXA abre con su escena colocada»). En los casos nuevos sí depende, y ahí la e2e revisa solo la forma. Nada se ajusta para coincidir.

**Arreglo de paso (error mío de #176):** al ocultar el escenario en los actos de hoja ancha, el visor 3D seguía dibujando sin verse. Ahora solo dibuja cuando se ve, y la foto del dictamen lo despierta si le hace falta.

### Laboratorio: movimiento, tooltips y el rango que no aparenta certeza (René, 2026-11-04; prompt §6 y §9)

Rama `feat/laboratorio-movimiento`.

- **El rango de la velocidad al impacto (arreglo de honestidad, no pedido).** Cuando las simulaciones no se apartan de la solución, porque el costo tiene un quiebre ahí (ADR 0091), su p10–p90 tiene ancho cero: la hoja decía «p10 41.5 · p50 41.5 · p90 41.5» con una sola barra, mientras la velocidad previa decía 27.2–55.7.
  - Eso aparentaba una certeza que no existe. Ahora se dice que las simulaciones no dan el rango y se muestra el de la velocidad previa, nombrado «aproximación lineal», en la hoja, el dictamen, las citas y Presentar.
  - El solver no cambió: esto solo cambia cómo se lee. **Pendiente de revisar en el solver:** el rango de `velocidad_impacto` podría salir igual que el de la velocidad previa.
- **El catálogo de movimiento (§6), con Motion:** `rise`, `line`, `count`, `grow`, `draw`, `pulse` y `marker`; `stamp` es CSS, igual que la transición entre actos. `drop` ya estaba en la escena fácil.
  - Cada animación corre una vez al aparecer: nada se mueve solo mientras el perito trabaja.
  - Con `prefers-reduced-motion` todo sale en su estado final.
  - Las cifras terminan exactamente en el valor del cálculo (`textoContado`, con prueba).
- **Los tooltips (§9):** invertidos, 170 ms, 8 px arriba del objeto, con puntero y con foco. Una sola capa lee `data-tip` en cualquier elemento, de HTML o de SVG.
  - Reconstrucción: cada vehículo (modelo, masa con su origen, velocidad al impacto, daño), el impacto, cada silueta de la estela con su t real, cada barra y cada percentil.
  - Análisis: cada punto C. Contra CESVI: cada marcador de la regla.
  - Se levantan o resaltan: las tarjetas de supuestos, las filas de criterios y las de Casos (el mini croquis crece 8 % y la flecha avanza).
- **Dependencia:** `motion` 14.9.1, registrada en `docs/adr/0001-stack.md`.
- **Pruebas:** unitarias de la cuenta, la posición del tooltip, los textos de los tooltips y el rango. La e2e de AXA abre un tooltip con el foco.

### Laboratorio: Casos y Presentar (René, 2026-11-04; prompt §8)

Rama `feat/laboratorio-casos-presentar`. Con esto están todas las pantallas del prompt.

**Casos**

- La línea de estado dice lo que hay: «7 reportes de CESVI de ejemplo · aún no guardas casos propios en este equipo», o cuántos guardaste.
- Tres acciones: narrar, cargar un reporte y abrir un `.croquis`. Un archivo se puede soltar en toda la página y llega a su pantalla como si se eligiera ahí.
- La hoja de expediente del caso de AXA, sobre otra, se levanta al pasar el puntero. Sus cifras (1.2 %, 63.90 contra 63.15 km/h, 2 de 2 zonas) salen de la misma comparación de Contra CESVI, calculada en la página. La e2e de AXA las revisa.
- El índice de reportes con filtros de conteo real y el estado de cada uno, de su comparación medida: «Reproducido · Δ 1.2 %», «Modalidad coincide» o «Modalidad distinta». «Reproducido» solo sale cuando hay una velocidad que comparar.
- **Diferencia con el diseño, a propósito:**
  - El diseño dice «Último reproducido»; aquí dice «Caso reproducido», porque Croquis no registra cuál se reprodujo al último.
  - El mini croquis es un esquema del tipo de choque, generado de la modalidad y el número de vehículos: los reportes no traen posiciones.

**Presentar**

- Con una reconstrucción vigente, Presentar abre a pantalla completa: la maqueta a sangre con velo a la izquierda y la historia en capítulos de 6 s (La escena, El impacto, Posiciones finales, Contra CESVI si hay reporte).
- Cada capítulo mueve la maqueta en su tramo: la llegada, el impacto y el reposo. Sus filas salen de la reconstrucción y de la comparación.
- ← → cambian de capítulo, Espacio pausa, Esc regresa a Trabajar. El aviso «Reconstrucción de apoyo · el dictamen es del perito» está siempre a la vista.
- Con movimiento reducido no avanza sola: se pasa con las flechas.
- Sin reconstrucción sigue como antes: se consulta el recorrido sin los controles de edición.
- **Cambio de comportamiento:** «Exportar» ahora lleva al Dictamen en Trabajar (antes cambiaba a Presentar, que ahora cubriría la pantalla).

**Pruebas:** unitarias de `casos-lab`, `archivo-pendiente` y `presentar-lab`. La e2e de AXA recorre Casos y Presentar; la del caso nuevo abre el `.croquis` desde la lista.

**Medición que no concluyó:** en esta laptop, la e2e del caso nuevo pasó de 47 s a unos 160 s durante la sesión, y el tiempo se va en el primer cuadro del 3D del dictamen (unos 50 s; los dos siguientes, 0.2 s). No es de esta rama: `main` tardó igual en la segunda medición. Una primera muestra rápida de `main` (6 s en el PDF) hizo parecer que sí, y también se descartó que fuera el servidor de desarrollo o el cambio de `activo`. Causa sin determinar: la CPU estaba al 76 % de su reloj máximo, sin carga, lo que apunta al calor, pero no se comprobó.

### Laboratorio: Análisis, Contra CESVI y Dictamen (René, 2026-11-04; prompt §8)

Rama `feat/laboratorio-actos`. Los tres actos que siguen a la reconstrucción.

**Análisis (daños)**

- Una pestaña por vehículo. Sin mapa: ocupa todo el ancho.
- **Solo se dibuja lo medido.** El perfil C1–Cn va sobre la cara dañada con las C del reporte (AXA, B: 96 · 86 · 52 · 20 cm). Si el reporte no trae medidas, no se dibuja: el perfil del modelo es uniforme y parecería una forma observada (A dice «sin dato» con su motivo).
- La energía y el Δv en cifra grande con su método. Si hay medidas, aclara que el perfil estimado «no es la medida del reporte».
- La correspondencia de CESVI con tres opciones y contador; volver a tocar quita la marca. La nota del perito sigue.
- Los supuestos como tarjetas con barra de rango en trama ámbar, marca del valor y fuente. Los rangos salen de `supuestosDeclarados`: ficha técnica en la masa, tabla en la fricción, y fracción por fricción en el arrastre. Las posiciones iniciales iguales van en una sola tarjeta.

**Contra CESVI**

- Conteo arriba (coinciden, difieren, sin dato) y las dos cifras con su diferencia en km/h y en %. En AXA, 63.90 contra 63.15, 0.75 km/h y 1.2 %, salidas de la comparación y no escritas a mano. Lo revisa la e2e de AXA.
- La regla con los dos marcadores, los criterios con ícono lleno o punteado y las citas exactas del reporte (`zonas_contacto[].cita`).
- **Lado a lado:** el reporte no trae su croquis como datos. A la izquierda va un esquema de papel con lo que sí dice (arroyos y orden del alcance), rotulado «no es su imagen». Un reporte importado dice «sin dato».
- La tabla con cada número del reporte queda en «Ver cada número…».

**Dictamen**

- La hoja de papel se actualiza mientras se escribe, también de noche. Sin firma lleva la marca «Borrador».
- Al firmar cae el sello «Validado» con la huella SHA-256 de las entradas (los 12 hexadecimales que ya se usaban), se quita la marca, la firma sale en itálica y la barra de actos llega al 100 %.
- Citar velocidad, contraste y supuestos inserta el dato donde está el cursor, solo si el perito lo pide. Croquis no redacta la conclusión.
- **Cambio de comportamiento:** el formato por defecto es ahora la estructura de CESVI (antes, el completo), porque es lo que pide «Para quién y qué tan lejos». El otro sigue a un clic.
- Ctrl+P descarga el PDF en este acto.

**Arreglo de paso:** la hoja conservaba el desplazamiento del acto anterior y el nuevo aparecía a la mitad. Ahora cada acto empieza arriba.

**Pruebas:** unitarias de `analisis-lab`, `contraste-lab` y `dictamen-lab`, y del rango de los supuestos. Las e2e `@flujo` del caso nuevo, la carambola, AXA, importar y reproducción.

### Laboratorio: La reconstrucción (René, 2026-11-04; prompt §8)

Rama `feat/laboratorio-reconstruccion`. El pico del recorrido: la escena a sangre y la cifra en la hoja.

- **La cifra:** la velocidad al impacto del vehículo más rápido que la evidencia fija, con su nombre y su método al lado. Si la evidencia no fija ninguna, lo dice y no hay número.
- **El histograma es de simulaciones reales:** una barra por km/h, las de p10–p90 en tinta y el resto en gris.
  - El solver ahora entrega las velocidades al impacto de cada simulación (`inversion.velocidad_impacto[].valores_kmh`): campo opcional en el esquema, en Python y en el port TS.
  - Los resultados versionados se regeneraron: los 8 archivos que cambian solo agregan ese campo (verificado quitándolo y comparando contra git). Paridad en verde.
- **La hoja:** «Solver resuelto · N mensajes» con Repetir, los percentiles con su explicación al pasar el puntero o con el foco, lo que venía cada vehículo, y «Lo fijan · N evidencias · M decisiones de Croquis» (por dónde venía o dónde quedó, cuando el perito contestó «no sé»).
  - «Continuar» queda siempre a la vista.
  - La tabla de velocidades, la evidencia, los límites, la bitácora y la declaración van plegadas en «Ver el detalle». Las hipótesis y el aviso de caso cambiado siguen a la vista, porque piden una decisión del perito.
- **La escena a sangre:** pestañas Cenital, Detrás de B, Conductor B, Órbita 3D y Mapa.
  - «Detrás de B» es una cámara nueva (`chaseCamera`), que sigue al vehículo en su rumbo. La cinematográfica no servía: orbita en un ángulo fijo y llamarla así habría sido falso.
  - La maqueta lleva etiquetas con línea guía (vehículo y daño, «Impacto»), la cota de la vía y la línea de tiempo con reproducir, ¼× y 1×. Nada se mueve solo.
  - La cota usa el ancho del reporte si el caso lo trae (6.47 m en AXA) y el del mapa si no. El origen sale en su etiqueta.
- **Una sola letra por vehículo:** el 3D decía «Vehículo A» de la Tacoma y la hoja «B · Tacoma», porque el solver pone primero al que golpea. Ahora la letra sigue al expediente en todas las vistas (`especReconstruida`).
- **Se quitó el segundo visor de «lado a lado»** (pedido de René). La versión declarada se sigue viendo como fantasma sobre la reconstrucción.
- **La barra de actos:** sin el número, como el diseño; ya no corta «Reconstrucción» a 1440 px.
- **Sobre la cifra de AXA:** en el diseño dice 34.5 km/h y en esta captura 49.2, porque depende de la escena que se conteste. La prueba contesta con lo que Croquis propone y «quedó junto al choque»; sin distancias de reposo manda la deformación medida. El número es del solver, no del diseño.
- **Pruebas:** unitarias del histograma, los percentiles, la cota, la rapidez antes del impacto, la cámara de seguimiento y la letra. Las e2e `@flujo` del caso nuevo, la carambola y AXA pasan en local.

### Laboratorio: El hecho (René, 2026-11-04; prompt §8)

Rama `feat/laboratorio-hecho`. La primera pantalla del orden del prompt; La escena ya la cubre la escena fácil (ADR 0110).

- **El título y su meta:** el título sale del relato, con la modalidad y la vía o el cruce: «Alcance en la carretera México-Nogales, km 47+800» en AXA y «Crucero en calle Azucena y Av. Reforma» en el ejemplo. Debajo, el municipio, el tramo y cuántos vehículos e impactos hay.
- **El relato marcado:** lo que Croquis leyó, cada dato en su cita literal.
  - Estilos: vehículos en negrita con su insignia A o B, daños con subrayado naranja, lugar y vía con resalte suave, medidas en mono punteado.
  - El contador «N datos leídos» cuenta solo lo marcado.
  - De dónde salen las citas: en los casos nuevos, la lectura de Claude, que ahora se queda en la escena narrada (`lectura`, solo con citas literales del texto). En AXA, la lectura grabada de su descripción (ADR 0055).
- **La hoja «Lo que Croquis leyó»:**
  - Cada vehículo con su vista superior y el daño pintado, y su masa en cifra grande con su origen: «supuesto» con su justificación, o «del reporte».
  - Lo leído del lugar y la vía, y las preguntas pendientes.
  - Pasar el puntero (o el foco) por una mención ilumina su tarjeta, y al revés.
- **«Editar el relato»** abre el editor de antes; «Ver lo leído en detalle» guarda el resumen de antes.
- **«Continuar a…»** nombra el acto siguiente: «Continuar a la escena».
- **Capturas:** `docs/cesvi/rediseno/laboratorio/capturas/actos/{claro,oscuro}-1-hecho.webp`, de `e2e/laboratorio-actos.spec.ts` (a mano).
- **Pruebas:**
  - Unitarias del título, la meta, el relato marcado y el daño en palabras (`lib/hecho-laboratorio.test.ts`).
  - Unitarias de la lectura con citas (`escena-narracion.test.ts`).
  - Las e2e del caso nuevo y de AXA miran el relato y el título.

### La escena, rehecha desde cero (René, 2026-11-05; ADR 0110)

Rama `feat/escena-facil`. Reemplaza la colocación B: en la prueba con personas (T4) nadie la entendió. La meta es que la entienda un niño; la referencia es `docs/cesvi/rediseno/escena-facil/`.

- **Qué quedó:**
  - **Una pregunta a la vez:** «¿Dónde fue el choque?», «¿Por dónde venía el Jetta?» y «¿Dónde quedó después del choque?». La pantalla es un mapa claro a pantalla completa, con la hoja de la pregunta y el avance abajo.
  - **Croquis propone primero:** el cruce de la narración («Sí, fue en ese cruce»), la flecha que coincide con lo narrado ya resaltada y el color de cada coche. Si una de las calles narradas no está en el mapa, lo dice.
  - **Tocar en vez de arrastrar:** el choque se ajusta a la calle más cercana y hay una flecha grande por cada calle que llega. «Dónde quedó» tiene tres opciones y dos botones de 15°.
  - **Mensajes:** de éxito con «Deshacer», alertas con su acción y error solo si no llegan las calles.
  - **Al final:** la tarjeta «¡La escena está lista!», con los supuestos explicados. Lo avanzado va en «Más herramientas».
  - **Presentar:** muestra el resumen de la escena.
  - **Lo que se guarda:** lo mismo de antes; el solver no cambia.
- **Arreglos que salieron al probar:**
  - El mapa de antes ahora se encuadra solo en lo colocado; si no, la reconstrucción abría sobre la ciudad entera.
  - Lo que falta del lugar ya no pide posición final a un vehículo con «No sé dónde quedó» y lo nombra por su modelo, no por «V1».
- **Evidencia:**
  - El GIF del recorrido completo: `docs/cesvi/rediseno/escena-facil/recorrido.gif`.
  - Capturas en día, noche y celular: `docs/cesvi/rediseno/escena-facil/capturas/`.
  - Las saca `e2e/escena-facil-gif.spec.ts` (a mano, con red), con el caso de ejemplo y las calles reales de OpenStreetMap.
- **Tiempo de máquina** del recorrido completo (Playwright sin pausas, servidor de desarrollo en la laptop, 2026-11-05):

  | Tamaño            | Segundos |
  | ----------------- | -------- |
  | Escritorio, día   | 13.6     |
  | Escritorio, noche | 13.3     |
  | Celular           | 12.8     |
  - Es el piso, no la meta: la meta es con personas.

- **Pruebas:**
  - Unitarias de cada respuesta → expediente, de la lectura de la narración, de las calles y del resumen (`lib/escena-facil.test.ts`, 15 pruebas).
  - Unitarias de lo que falta del lugar y del caso guardado.
  - Web: 48 archivos, 275 pruebas en verde.
  - Las seis e2e `@flujo` pasan en local en serie, con el caso nuevo, la carambola, AXA, el reporte importado y la reproducción contestando la escena nueva.
- **La medición con personas:** `docs/cesvi/prueba-personas.md` tiene la prueba corta (caso `E`). La meta es que tres personas que nunca lo han usado completen la escena del caso de ejemplo en menos de 1 minuto sin preguntar nada. `eval/prueba_personas.mjs` la cuenta (`escena.meta_cumplida`).

#### Resumen para René (escena fácil)

- **Qué quedó:** La escena rehecha, una pregunta a la vez, en producción en cuanto pase CI. El recorrido completo está en `docs/cesvi/rediseno/escena-facil/recorrido.gif`.
- **Cómo probarlo:** en /cesvi, «Caso nuevo», «Usar una narración de ejemplo», «Leer la narración» y luego La escena.
- **Qué necesito de ti:**
  - Repetir la prueba corta con tres personas (sección «Meta de la escena fácil» de `docs/cesvi/prueba-personas.md`).
  - Si quieres satélite, una cuenta con llave (fila en «Bloqueado»).
- **Un cambio que verás:** en Presentar, La escena ya no muestra la lista de antes, sino el resumen de lo marcado.

### Laboratorio: la maqueta del caso (René, 2026-11-04; prompt §7)

Rama `feat/laboratorio-maqueta-2` (la primera, PR #169, salió de un main sin el #168).

- **La vista:** «Maqueta», junto a «Mapa» y «3D» en Reconstrucción.
  - Es la escena vista desde arriba que genera el caso, en SVG y en metros. Con la maqueta a la vista, el 3D descansa.
  - Usa el resultado con las velocidades reconstruidas, calculado en el worker (`MaquetaCaso`).
- **Qué dibuja** (geometría en `lib/maqueta.ts`):
  - La vía: las calles del mapa a su ancho. Sin calles del mapa no se inventa una y lo dice. La plantilla de la escena no coincidía con las posiciones reales de AXA.
  - Las piezas con la silueta de su clase, en el impacto, con sombra y la zona de contacto teñida.
  - La estela: las poses reales cada 0.4 s antes del impacto.
  - La trayectoria: más naranja cuanto más rápido.
  - El reposo punteado, el impacto y las etiquetas con línea guía.
- **Las cifras:** cada una lleva su método. La de la maqueta («51.3 km/h al impacto» en AXA) es la de la simulación con las velocidades previas ajustadas; la leyenda dice que puede diferir del p50 de la tabla (54.5).
- **El encuadre:** el impacto, los últimos 2.5 s y el reposo, ajustado al panel.
- **Pruebas:**
  - Unitarias de la geometría con el resultado canónico de alcance.
  - `e2e/maqueta-capturas.spec.ts` (a mano) deja `docs/cesvi/rediseno/laboratorio/capturas/maqueta-{dia,noche}.webp`.
  - Los tres e2e de `/cesvi` pasan en local.
- **Sigue:** llevar la maqueta a La escena y a Presentar, con las cotas; luego las pantallas en orden (prompt §8).

### Laboratorio: rutas por acto (René, 2026-11-04; prompt §4)

Rama `feat/laboratorio-rutas`.

- **Las rutas:** cada página de caso (AXA, nuevo, importar, reporte y guardado) pasó a `[[...acto]]`, y `/cesvi/casos/<caso>/<acto>` abre en ese acto si ya se puede.
  - AXA, nuevo e importar generan al construir la ruta de cada acto. Los reportes, la base.
- **La ruta sigue al acto** con `history.replaceState`, sin recargar el recorrido. Las rutas sin acto siguen abriendo, en El hecho.
- **Probado a mano:**
  - `/a2010930/escena` abre en La escena.
  - La base pasa a `/hecho` y, con dos «Continuar», a `/escena`.
  - `/nuevo/dictamen`, que aún no se puede, queda en `/hecho`.
- **Pruebas:**
  - Unitarias de `actoDeSegmentos` y `rutaDeActo`.
  - Las tres comprobaciones de URL de los e2e aceptan el `/hecho` final.
  - Los e2e de `/cesvi` pasan en local.

### Laboratorio: tokens, tipografía, barra de actos y transición (René, 2026-11-04; ADR 0108)

Rama `feat/laboratorio-tokens`. Es la segunda parte del rediseño que se despliega: tokens y layout. Decisiones en `docs/DISENO.md` y en el ADR 0108.

- **Tokens de día y noche** (prompt §3):
  - Los valores están en `assets/brand/tokens.json` (`lab-dia-*`, `lab-noche-*`, `lab-impacto`) y se asignan a los roles de siempre bajo `data-diseno="laboratorio"`. Lo pone `app/(es)/cesvi/layout.tsx`.
  - Al trabajar, la primera vez sigue al sistema; Presentar abre en noche.
  - Los colores cambian en 400 ms; sin movimiento si se pidió menos.
- **Tipografía** (prompt §2): Instrument Serif en títulos y cifras protagonistas, Instrument Sans en la interfaz y Geist Mono en datos, con `next/font` (`components/cesvi/fuentes-laboratorio.ts`). Registradas en `assets/ASSETS.md`.
- **Barra del caso de 72 px** (prompt §4):
  - Los seis actos en una rejilla, con la línea de 2 px hasta el acto actual y el punto naranja.
  - El caso en mono, Presentar / Trabajar, tema, «Transiciones» (✦) y Exportar.
  - Los actos agrupan los ocho pasos sin cambiar su lógica (`lib/actos.ts`); la tabla «paso viejo → acto nuevo» está en `docs/DISENO.md`.
  - El rótulo del panel dice el acto y, si tiene dos partes, cuál.
- **Acción principal:** «Continuar a…», de 58 px y radio 14; la flecha avanza 6 px al pasar el puntero.
- **Transición entre actos** (`TransicionActo`, prompt §5):
  - Cortina, la C que se traza con `clip-path`, el número y el nombre del acto que suben, la mira que golpea con su anillo, y la cortina que sube.
  - Completa, de unos 1.4 s, al entrar al caso y al presentar; corta, de menos de 500 ms, entre actos al trabajar.
  - Solo `transform`, `opacity` y `clip-path`. Se apaga con `prefers-reduced-motion` o con «Transiciones».
  - En la hidratación el hook da el valor del servidor; el efecto lee la preferencia en el momento, para que «Transiciones» apagado también valga al recargar.
- **Pruebas:**
  - Unitarias de `actos` (los seis actos cubren los ocho pasos; sin reporte no hay Contra CESVI; «Continuar a…» con «al») y del tema por defecto.
  - Los tres e2e de `/cesvi` pasan en local.
- **Capturas** en `docs/cesvi/rediseno/laboratorio/capturas/`: el acto 1 y la transición, de día y de noche.
- **El e2e del caso nuevo fallaba en CI esperando el PDF**, intermitente desde el #165. Con la traza del reintento (CI ahora reintenta una vez, para que el trabajo termine en menos de 10 min y suba el reporte) se encontraron dos causas reales, que también le pasarían a un perito con una laptop lenta:
  - **«Comparar lado a lado»** monta un segundo visor que ponía en falso la marca global de «listo». Si se cerraba antes de compilar, el visor principal ya no la devolvía, y cada foto del dictamen esperaba 60 s. Ahora cada visor tiene su propio «listo» (`listoRef`). Además, mientras una foto espera, el visor oculto dibuja para que su precompilado avance.
  - **Las tres fotos esperaban hasta 60 s cada una.** Ahora comparten 20 s (`PRESUPUESTO_FOTOS_MS`); pasado ese plazo salen con lo que el visor ya dibuja.
  - Con eso los seis e2e pasan en 2.1 min sin reintentos (antes, 6 a 9 min con reintentos). Los flujos de `/cesvi` corren con movimiento reducido: la cortina es decorativa y en local les quitaba unos 11 s.
- **Sigue:** rutas por acto, la escena generada (prompt §7), las pantallas en orden (§8), el movimiento y los tooltips, y al final las pruebas pesadas.

#### Resumen para René (tokens, tipografía, barra y transición)

- **Qué quedó:** `/cesvi` con los colores de día y de noche del Laboratorio, Instrument Serif y Sans, la barra de seis actos con su línea y su punto naranja, «Continuar a…» y la transición al entrar a cada acto.
- **Cómo probarlo:** abre el caso de AXA y cambia de tema con ◐ y de acto desde la barra. ✦ apaga las transiciones.
- **Qué necesito de ti:** nada para esta parte.

### Rediseño «Laboratorio»: §0 y arreglos de uso A1–A5 (René, 2026-11-04 y 05)

Rama `feat/laboratorio-0-a`. El prompt y las ocho pantallas quedaron copiados en `docs/cesvi/rediseno/laboratorio/`. Se despliega junto con B (colocación rehecha), como pidió René.

- **§0, errores de datos:**
  - Daños de AXA en 0: el paso usaba el resultado con las velocidades supuestas de la narración, que en AXA no tiene choque. Ahora usa las reconstruidas (`resultadoAjustado`).
  - Las medidas del reporte salen tal cual (V2: C1–C4 de 96 · 86 · 52 · 20 cm, L 1.69 m) y lo que falta dice «sin dato» con su motivo (`lib/danos-caso.ts`).
  - Cada velocidad lleva su método: «Reconstrucción física de Croquis» o «Método de CESVI» (`lib/textos-caso.ts`).
  - «1 mensaje» en vez de «1 mensajes». Sin posiciones en el reporte, «Sin dato en el reporte · no comparable» en vez de «0 de 0». El dictamen ya no repite su título.
- **A1, buscar el lugar:**
  - Coordenadas (decimales o grados, minutos y segundos) y links de Google Maps u OpenStreetMap van directo al punto, sin buscar (`lib/lugar-texto.ts`).
  - Lo demás va a `GET /api/lugar` (`server/lugar.ts`): Nominatim desde el servidor con User-Agent propio, caché de 30 días, límite por cliente y una pausa de 1.1 s entre consultas. Si Nominatim no responde, usa Photon.
  - Una carretera con kilómetro se busca dentro de la caja del municipio del caso y lo dice: OpenStreetMap casi nunca trae el kilómetro.
  - Si la descripción completa no aparece, busca la primera calle con el municipio y, si tampoco, el municipio, avisando. Fuentes en `data/SOURCES.md`.
- **A2, la narración:** debajo del cuadro, «Escribe al menos 20 caracteres (llevas N)» o «N de 12,000 caracteres» (tope de 12 000). También «Croquis ve sin IA»: vehículos con marca, tipo y modelo, lugar, hora, medidas, velocidades, huellas y restos (`lib/narracion-local.ts`).
- **A3, reporte pegado:**
  - Si lo pegado parece un reporte completo de CESVI (largo y con tres o más de sus secciones), aparece «Cargarlo como reporte», que lo lee como «Cargar un reporte».
  - Las fallas dicen su motivo real: Claude sin configurar, demasiadas lecturas, tamaño fuera de rango, el servidor que tardó o falló, o sin conexión (`lib/lectura-reporte.ts`).
- **A4, inicio y archivo:**
  - Los botones de inicio son «Escribir la narración del hecho» y «Abrir un caso guardado (.croquis)».
  - El archivo se guarda con «Guardar el caso (.croquis)» y su nombre sale del título.
  - Los `.json` de antes se siguen abriendo: se revisa el contenido, no el nombre.
- **A5:** en el paso del hecho no hay mapa. Se queda montado pero oculto, y MapLibre se ajusta solo al llegar al lugar.
- **Pruebas:** unitarias de `lugar-texto`, `lugar` (servidor, con fetch falso), `narracion-local`, `lectura-reporte`, `caso-guardado`, `danos-caso` y `textos-caso`.
  - El e2e del caso nuevo ahora pide energía, Δv y perfil sin ceros en Daños (antes buscaba «C1–C6»).
  - Los e2e de `/cesvi` pasan en local con Chromium visible. El de la carambola falló una vez con poca memoria y pasó solo al repetirlo.

### Colocación rehecha (B; René, 2026-11-04)

Misma rama que §0 y A1–A5 (`feat/laboratorio-0-a`). Se despliegan juntos, como pidió René.

- **Tres pasos con «Paso N de 3»** (`subpasoLugar` en `lib/colocar.ts`). El título del panel dice qué toca:
  1. «Toca dónde chocaron».
  2. «¿Por dónde venía V1?», uno a la vez.
  3. «¿Dónde quedó V1?».
- **Paso 2, flechas grandes por carril:**
  - Alrededor de la pose de impacto salen los dos sentidos de cada calle dibujada a menos de 25 m (`direccionesCandidatas`). La que propone Croquis por las zonas de contacto va llena.
  - Tocar una la elige. Con el primer vehículo del impacto se gira todo el impacto y los demás se recolocan por sus zonas de contacto.
  - «Aceptar» abajo del mapa la deja igual.
  - Sin calles cerca, solo sale la flecha de la propuesta.
- **Paso 3, pieza fantasma:**
  - La silueta punteada del vehículo sale delante de su pose de impacto y se arrastra a donde quedó. Un toque al mapa también lo coloca.
  - El área para tomarla es más grande que la pieza: de lejos un auto mide pocos pixeles.
  - ⟲ y ⟳ giran 15°.
  - **«No sé dónde quedó»** deja al vehículo sin posición final. La reconstrucción no inventa una y la bitácora lo dice. Se guarda en el archivo `.croquis` (`finales_desconocidos`).
- **Siluetas por clase** en el mapa, en el anillo y en los fantasmas (`siluetaClase`, `contornoClase`): auto con el frente redondeado, pickup, autobús o camión, y moto.
- **Trayectoria punteada** de cada vehículo: inicio, si lo hay, impacto y reposo.
- **Leyenda fija** abajo a la izquierda.
- **«Ajuste fino» plegado:** rumbo escrito, voltear 180° y Q y E. Deshacer sigue en el mapa.
- **Arreglo de paso:** la barra de herramientas del mapa («Colocar · Mover mapa · Medir» y su aviso) tapaba la pieza cuando quedaba debajo. Ahora deja pasar el puntero y solo sus botones lo toman.
- **Meta:** dos vehículos en menos de 1 minuto sin ayuda. Se medirá con personas: fila «Colocar» en `docs/cesvi/prueba-personas.md`, y `colocar_s` y `colocar_sin_ayuda` en `eval/prueba_personas.mjs`.
- **GIF:** `docs/cesvi/rediseno/laboratorio/colocacion.gif`, generado por `apps/web/e2e/colocacion-gif.spec.ts`, a mano.
  - Es el caso de ejemplo con los mosaicos reales.
  - El punto del impacto es un toque a pixeles fijos y no siempre cae sobre la calle: el GIF ilustra el flujo, no el lugar.
- **Pruebas:**
  - Unitarias de `direccionesCandidatas`, `subpasoLugar`, `siluetaClase`, `contornoClase`, `contornoVehiculo` y del `.croquis` con `finales_desconocidos`.
  - El e2e del caso nuevo recorre los tres pasos: «Paso 2 de 3», la flecha de V2, «Paso 3 de 3» y la pieza de V1. El rumbo escrito pasa por «Ajuste fino» (`escribirRumbo`).
  - Los tres e2e de `/cesvi` pasan en local.
- **Lo que no se hizo:** subir el zoom a 19 al marcar el impacto, para ver más grandes los vehículos. Cambiaba la geometría de los e2e, que colocan por pixeles, y las reconstrucciones de prueba.

#### Resumen para René (§0, A1–A5 y B)

- **Qué quedó:**
  - Daños de AXA con medidas reales y método en cada velocidad.
  - Buscar el lugar con coordenadas, links y carretera con kilómetro.
  - Contador y «Croquis ve sin IA» en la narración.
  - «Cargarlo como reporte» y fallas con su motivo.
  - Archivo `.croquis` y botones de inicio claros.
  - Sin mapa en el hecho.
  - Colocación en tres pasos: flechas por carril, pieza fantasma, «No sé dónde quedó», siluetas, trayectoria y leyenda.
- **Cómo probarlo:**
  - En un caso nuevo, «Usar una narración de ejemplo», «Leer», y en el lugar pega un link de Google Maps.
  - Luego toca el impacto, elige las flechas y arrastra las piezas.
  - El GIF muestra el recorrido.
- **Qué necesito de ti:** medir con personas los dos vehículos en menos de 1 minuto, en la prueba de T4.

### Vercel: producción y almacenamiento (René, 2026-11-05; ADR 0107)

Rama `fix/vercel-produccion`. René mandó la captura del panel: «No Production Deployment», el merge del #163 sin construir y 7.4 de 10 GB de almacenamiento.

- **Producción:**
  - Según el API, el despliegue de producción del proyecto es el de 59f6405 (`dpl_3CrrQWBvR31ka2swvVe17k5BAYSF`), con los alias croquis-sage, el del proyecto y el de main.
  - Se hizo con el API (`gitSource`) porque el merge no se construyó; el panel no lo cuenta como el de la rama.
  - El merge de esta rama lo reemplaza por uno construido por la integración de Git.
- **Por qué no se construyó el #163:** el aviso de GitHub no llegó a Vercel.
  - No hay despliegue, ni comentario del bot, ni estado de Vercel antes del despliegue a mano.
  - No aplica ninguna causa conocida: el autor es el dueño, no hay paso de build ignorado, `vercel.json` publica main, no hay límite diario y no hubo incidentes.
  - El detalle está en el ADR 0107.
- **Verificación:**
  - `/api/version` dice el commit desplegado.
  - El flujo «Producción = main» (`.github/workflows/produccion.yml`) espera hasta 25 min a que croquis-sage.vercel.app sirva el commit de main y, si no, falla en ese commit.
  - A los 6 min, si producción no lo sirve, dispara el Deploy Hook de main (secreto `VERCEL_DEPLOY_HOOK_MAIN`). René lo creó en el panel y lo guardó en GitHub el 2026-11-05; el modo automático no dejó crearlo por el API.
- **Resultado del merge (#164, 9f18c37):** Vercel lo construyó solo con la integración de Git (`dpl_GA5GPftjHPgHsG7RmDwtR9QjqRoR`, origen `git`, producción), croquis-sage sirvió el commit unos dos minutos después y el flujo «Producción = main» pasó. En producción, `/hdri/` y `/modelos/vehiculos/` responden 404 y el registro del build dice que salen de Blob.
- **Peso de un despliegue** (`node eval/despliegue_peso.mjs`, `eval/results/despliegue_peso.json`, sobre el build local):

  | Parte                        | MB   |
  | ---------------------------- | ---- |
  | `public/`                    | 47.1 |
  | de eso, modelos de vehículos | 27.7 |
  | de eso, HDRI                 | 5.5  |
  | estáticos de Next            | 22.5 |
  | funciones                    | 24.3 |
  | despliegue, antes            | 93.9 |
  | despliegue, después          | 60.6 |

- **Recursos fuera del despliegue:**
  - Los modelos de vehículos y los HDRI se sirven desde Vercel Blob (almacén público `croquis-recursos`, `store_Fmb6Kf9HHOC8c9mK`).
  - Cada carpeta va en una ruta con su huella, con caché de un año y CORS abierto.
  - El paso `preparar` del build las quita del despliegue solo si la huella coincide y el almacén responde; en local y en CI salen de `public/`.
  - Probado con el build local en modo remoto: el visor pidió `vehiculos.json`, dos modelos, `hdri.json` y `dia.hdr` al almacén, todos con 200, y armó la escena con los modelos.
  - El modo sin red no cambia: esas carpetas ya estaban fuera de la precarga y tienen respaldo.
  - Si cambias un modelo o un HDRI: `node apps/web/scripts/recursos.mjs subir`. Pide `RECURSOS_READ_WRITE_TOKEN`, la variable de desarrollo del proyecto en Vercel. Una prueba unitaria falla si se olvida.
- **Limpieza:** se borraron 29 despliegues del proyecto, incluidas las previews de `feat/r10-calidad-visual` y `feat/r4d-modalidades`.
  - Se conservan producción (59f6405) y los dos anteriores (2e8cdc8 y c6f05ad).
  - croquis-sage siguió respondiendo 200.
  - No se tocaron los otros cinco proyectos de la cuenta.
  - `vercel.json` ya solo publicaba `main` y `preview`.
- **Uso:**

  | Momento                   | Despliegues de croquis | Almacenamiento                                                       |
  | ------------------------- | ---------------------- | -------------------------------------------------------------------- |
  | antes (panel, René)       | 32                     | 7.4 de 10 GB en toda la cuenta                                       |
  | después (API, 2026-11-05) | 3                      | unos 0.3 GB estimados de croquis; Blob, 36 archivos, 33.3 MB de 1 GB |

  El plan Hobby no expone el uso por API: el número nuevo del panel lo tiene que leer René. Vercel lo cuenta en una ventana de 30 días, así que puede tardar en bajar.

- **Instalado:** `@vercel/blob` 2.8.2 (dependencia de desarrollo de `apps/web`, para subir los recursos).

#### Resumen para René (Vercel)

- **Qué era:** el merge del #163 nunca llegó a Vercel. Lo publiqué con el API y por eso el panel no lo reconocía como el de main. Además, cada despliegue copiaba 33 MB de modelos y HDRI, y había 32 guardados.
- **Qué hay ahora:**
  - Un flujo que falla en el commit de main si producción no lo sirve en 25 min.
  - Los modelos y los HDRI en Vercel Blob: cada despliegue pesa 35 % menos.
  - Solo quedan los 3 despliegues que pediste conservar.
- **Qué necesito de ti:** mirar en el panel cuánto marca ahora el almacenamiento. El Deploy Hook ya está.

### Llantas del caso de ejemplo Jetta–Camaro (René, 2026-11-05)

Rama `fix/ruedas-dano-costado`. René vio las llantas fuera de su hueco en un caso nuevo con la narración de ejemplo (VW Jetta 2002 contra GM Camaro 1995).

- **Reproducción:** `apps/web/e2e/ruedas-ejemplo.spec.ts` sigue el mismo recorrido del caso nuevo hasta el 3D. Mide cada rueda en el inicio, el impacto y el reposo, con el daño de ese instante y de los dos costados. Corre a mano, sin `@flujo`.
  - Resultados: `eval/results/t1_ruedas_ejemplo_antes.json` y `t1_ruedas_ejemplo.json`.
  - Capturas: `docs/cesvi/t1/ruedas-ejemplo/` (antes en `antes/`).
- **Lo encontrado:**
  - En el inicio y en el impacto las ocho llantas están en su lugar.
  - En el reposo, las dos llantas derechas de B, el costado golpeado, quedaban 20 y 22 cm adentro de la salpicadera ya deformada.
  - Causa: el daño medía cuánto alcanza el hundimiento a la llanta con su radio (30 cm) también en los costados, donde la llanta solo sobresale medio ancho (unos 10 cm). La llanta se hundía unos 14 cm más que la lámina.
- **Arreglo** (`wheelExtent` en `packages/viewer/src/damage.ts`):
  - La llanta sobresale su radio hacia el frente o atrás y medio ancho hacia un costado, medido en sus mallas.
  - Ahora se hunde solo lo que la lámina pasa de su cara.
  - Con el arreglo, la cara de esas dos llantas queda a +0.1 cm y −2.4 cm de la salpicadera.

  | Llanta de B en el reposo | Antes (m) | Después (m) |
  | ------------------------ | --------- | ----------- |
  | delantera derecha        | −0.200    | +0.001      |
  | trasera derecha          | −0.223    | −0.024      |

- **Suspensión:** el visor no simula suspensión. Las llantas van a la altura de su radio en todo el recorrido y la carrocería solo se inclina en una volcadura. Las medidas lo confirman: el centro de cada llanta queda a 0.30 m en los tres instantes.
- **Pruebas:** dos unitarias en `damage.test.ts`.
  - De costado la llanta sobresale menos de 0.6 de su radio; de frente, su radio.
  - Un hundimiento de 1 cm no la mueve, y uno de 30 cm la hunde exactamente lo que pasa de su cara.
- **Visto y no arreglado aquí** (en «Endurecimiento pendiente»): un rectángulo gris sobre las ventanas del costado golpeado en el reposo, probablemente el vidrio lateral roto con las cotas del paramétrico.

### R11: render retomable, con avance y el escenario de T1 (René, 2026-11-05; ADR 0109)

Rama `feat/r11-render-retomable`. El colaborador cerró la corrida del 2026-11-03 a la mitad del render de AXA: pasó horas sin escribir nada y no se subió nada.

- **Lo que pidió René y cómo quedó:**
  1. **Escenas con el escenario de T1:** `demo/escenas-r11/axa.glb` y `carambola.glb` exportadas de nuevo desde el visor en alta. Blender rearma lo que el glTF lleva como dato: el pasto, el asfalto y la grava texturizados, las tarjetas de los árboles, las matas de pasto y el HDRI de la luz. La cinematográfica sale con el ajuste sin obstáculos.
  2. **Avance:** cada 5 s, «Cuadro N de M · lleva … · faltan unos …», también en el título de la ventana. Con los dos primeros cuadros se fija el aviso «No cierres esta ventana; tarda unas X h en total».
  3. **Retomar:** el mismo día, el botón salta los videos terminados y la medición, y el render sigue desde el último cuadro. El cuadro que se estaba haciendo al cortar se borra y se repite.
  4. **`-SoloRender` y `-SoloMedicion`:** listas, en `LEEME-COMPUTADORA-DEMO.md`.
  5. **Subida por paso:** al terminar cada video, la medición y al final, un commit con avance rápido a `resultados/<tipo>-<fecha>`. Si un paso se salta porque ya estaba, no sube nada.
- **Defectos que aparecieron al revisar los cuadros en 960×540** (arreglados; detalle en ADR 0109):
  - **Pasto:** las matas salían como cuadros blancos.
  - **Follaje:** los árboles y las hojas salían de cabeza, por la v de las UV, y negros por la cara sin sol.
  - **Marcadores:** el anillo del impacto y las líneas de visión salían en el video.
  - **Leyenda:** se cortaba al borde y se leía mal sobre el cielo.
  - **Carambola:** el importador de Blender se caía por los atributos por instancia.
  - **Acotamiento:** el del lado derecho estaba volteado. **Esto también cambia el visor:** en autopistas y carreteras ya se ve la grava de los dos lados (antes se veía el suelo en un lado).
  - **El botón:** el `tar` de Git no abría el ZIP de Blender, y Blender terminaba con código 0 aunque su script fallara.
- **Evidencia:** cuadros en `docs/cesvi/r11/blender-t1/` (AXA y carambola en 960×540 y el árbol de la carambola en 1080p).
- **Prueba en la laptop** (`-Prueba -Carpeta D:\CroquisDemo`, Cycles en CPU, 320×180, 4 muestras, 61 cuadros por escena):

  | Corrida            | Qué pasó                                                                                               | Tiempo |
  | ------------------ | ------------------------------------------------------------------------------------------------------ | ------ |
  | A, completa        | Cortada (proceso y Blender terminados) con 20 de 61 cuadros de AXA; quedó 1 cuadro vacío apartado      | 2 min  |
  | B, completa        | Retomó AXA en el cuadro 20, hizo la carambola, la medición en Chrome y los datos; subió tras cada paso | 8 min  |
  | C, `-SoloRender`   | Saltó los dos videos («ya estaba completo»)                                                            | 13 s   |
  | D, `-SoloMedicion` | Saltó la medición («ya estaba»)                                                                        | 9 s    |
  - Por cuadro en la laptop: 6.4 s en AXA y 3.2 s en la carambola. La RAM llegó a 91 % como máximo.
  - Rama de resultados: `resultados/prueba-2026-11-05`, con un commit por paso.
  - Lo que tarde en la computadora de la demo, con tarjeta de video y 1080p, lo dirá el aviso del botón; no hay base para estimarlo aquí.

- **Pruebas:**
  - Visor: unitarias nuevas de la exportación sin marcadores, de las matas de pasto y de las franjas de grava hacia arriba (esta última falla con el código anterior). 49 archivos, 395 pruebas en verde.
  - Blender: `pytest tools/blender/tests`, 22 pruebas en verde, entre ellas la leyenda partida en renglones.

- **Fachadas y leyenda (René, 2026-11-05, noche):**
  - **Fachadas:** la carambola salía con los edificios como cajas blancas. Ahora cada edificio viaja con sus medidas, su color y sus banderas, y Blender rearma la fachada del visor. Lleva aplanado teñido o tabique, ventanas con herrería y marco, zócalo, cornisa, cortina metálica y, de noche, ventanas encendidas. Toldos y letreros llevan su color.
  - **Leyenda:** ya no dice «semilla …»; la semilla sigue en el dictamen y en la trazabilidad.
  - **Evidencia:** `docs/cesvi/r11/blender-t1/carambola-cuadro-135.png` y `carambola-fachadas-1080p.png`.
  - **Pruebas:** unitarias de la exportación de instancias con datos y de la leyenda sin semilla. Las dos escenas se exportaron de nuevo y se renderizaron en Blender sin errores.
  - **Sin repetir:** las corridas de `-Prueba` de esta tarde, porque el botón no cambió y el script de Blender se probó directo con `--cuadros`.

#### Resumen para René (R11 retomable)

- **Ya puede correrlo, con las fachadas (2026-11-05, noche):** el colaborador hace `git pull` y doble clic. Las escenas ya llevan las fachadas de T1 y la leyenda sin semilla.

- **El colaborador ya puede correrlo:** `git pull` y doble clic en `EJECUTAR-EN-COMPUTADORA-DEMO.bat`, como antes.
  - La ventana dice en qué cuadro va y cuánto falta.
  - Si se cierra, se vuelve a abrir el mismo día y sigue donde se quedó.
  - Lo terminado se sube al acabar cada parte, a `resultados/computadora-demo-<fecha>`.
- **Cómo probarlo tú:** `.\EJECUTAR-EN-COMPUTADORA-DEMO.bat -Prueba` tarda unos 10 minutos en la laptop, más la descarga de Blender la primera vez. Ciérralo a la mitad del primer video y ábrelo otra vez.
- **Qué necesito de ti:** que el colaborador corra el botón (fila en «Bloqueado») y, cuando llegue la rama, tu visto bueno del video (R11).
- **Un cambio que verás en el visor:** la grava del acotamiento ahora aparece en los dos lados de autopistas y carreteras.

### Endurecimiento pendiente

- **«En sentido poniente a oriente» se busca como destino** (2026-11-28, visto en la e2e de la carambola). `separarLugarYSentido` toma «poniente a oriente» como el destino del sentido y la app lo geocodifica (`/api/lugar?q=poniente a oriente`). No mueve el mapa, pero el rumbo propuesto podría salir de un punto que no es un lugar. Un sentido cardinal debería dar el rumbo directo, sin buscar.
- **Reconstruir volcaduras** (René, 2026-11-28: después de la demo). Hoy una volcadura sin choque se dice y no se calcula: «Croquis todavía no reconstruye volcaduras: puedes usar el croquis y el dictamen sin cifra de velocidad» (`packages/cesvi/src/volcadura.ts`). Lo que falta, con las horas estimadas:
  1. **Velocidad por tramos:** derrape en pavimento, surcos en terracería y vueltas con arrastre de 0.4 a 0.5 g, cada uno con su fuente (en `data/SOURCES.md`). En Python y TS con paridad, con huellas que lleven su superficie y su fase. De 12 a 16 h.
  2. **Evento «volcadura» y criterio de tropiezo sin objeto** (en la orilla o en el surco), desde el flujo del perito. De 4 a 6 h.
  3. **Las vueltas en la trayectoria** (`trayectoria.alabeo`) hasta la pose narrada (sobre el techo, con su rumbo), marcadas como ilustrativas. Unity ya aplica el alabeo; falta un build para comprobar la pose y el daño del toldo. De 10 a 16 h.
  4. **El reposo medido desde el fin de los surcos**, del lado narrado («salió por el costado derecho»). De 2 a 3 h.
  5. **Un dictamen real de volcadura de CESVI** que reproduzca su cifra, con valor y porcentaje, más una e2e. De 4 a 6 h.
- **El video del 3D en la laptop con tarjeta integrada** (ADR 0148, 2026-11-28): en la Mac M1 «Rápido» tardó 124 s para 13 s de video; en la Intel UHD no se ha medido con la captura bajo pedido. La prueba ya está: `CROQUIS_URL=http://localhost:3000 CROQUIS_CANAL=msedge pnpm exec playwright test -c playwright.produccion.config.ts e2e/video-medicion.spec.ts --headed` con la demo local. Necesita la computadora de demo de René.

- **El rango corto por arriba en choques laterales** (René, 2026-11-27, después de la demo): con lo medido como restricción (#369), la cobertura pasó de 410/578 a 404/579; de los 34 casos que salen del rango, 28 son laterales y en 23 de ellos la verdad queda por encima del p90 (`eval/results/t3_cobertura_detalle/`). Revisar el muestreo del rango contra lo medido y los nominales asimétricos (restitución, arrastre).

- **Colonias para ordenar los cruces donde OSM no las tiene** (René, 2026-11-27, después de la demo): el catálogo de colonias por código postal de SEPOMEX o el Marco Geoestadístico del INEGI, registrado en `data/SOURCES.md`. Hoy, con varios cruces de las mismas calles, la app ordena por «centro» o por la colonia si OSM la tiene, y si no, lo dice y el perito elige (#388).

- **El reajuste del rango (2026-11-26), atendido en `fix/solver-evidencia-dura` (t11):** lo medido entra como restricción, el reajuste converge y una huella de después del choque bloquea las llantas (ver `docs/progress/W.md`, «La t11»). Queda: **R9**, el recorrido de AXA con la evidencia que propone el paso 4 (`recorrido-3d.test.ts`): da 62.82 km/h, como CESVI, pero su reposo propuesto queda a 8.9σ; revisar qué propone `proponerVersiones` para AXA.
- **El mejor ajuste fuera de su propio rango por supuestos nominales asimétricos (2026-11-27, René: opción 2):** el modo se calcula con los nominales (restitución 0.1, arrastre después del choque 0.35) y las muestras los sortean en rangos que no los centran (0–0.3 y 0.3–0.5). Con las muestras que ahora sí convergen, las simulaciones frenan más que el modo y, en la escena de la E2E del terreno (W5), el Jetta da 51 con rango 52–58: el candado no da cifra (la E2E lo espera; los cruces del tope se prueban con la reversa). Arreglo de fondo: nominales en el centro de su rango sorteado o sorteo centrado en el nominal, con su ADR; mueve todas las cifras. Además, el recorte de un solo lado también tiene una parte numérica: en el alcance, 8 de las 19 muestras descartadas sí tienen solución (55–61 km/h) si el reajuste completo arranca del punto de siempre y no del modo, donde se atora; hacerlo así duplica el tiempo de AXA (13 → 31.5 s) y lleva su p90 de 79 a 84, así que se probó y se dejó fuera de la t11.
- **La reversa (2026-11-26):** un roce de 2.98 kJ que no pasa el umbral de CRASH3 de ninguna de las dos zonas (4.0 y 3.6 kJ) da 0 cm, que es lo correcto; el panel lo explica. Falta que Unity dibuje los rayones (Alberto, `docs/contrato-unity.md`). Si René o CESVI quieren que un hundimiento narrado sin medida pese en la reconstrucción, sería una evidencia nueva (cota inferior: el umbral de su zona), con su ADR.
- **El arranque del trayecto previo** (ADR 0147, 2026-11-27): al salir de una curva el vehículo acelera a 1.5 m/s², un supuesto ilustrativo sin fuente medida. Buscar una cifra publicada de aceleración normal de autos en ciudad y citarla, o medirla. Y el servidor público de OSRM es de demostración: si el uso crece, cambiarlo por uno propio.
- **La energía de AXA (2026-11-26):** el reporte A2010930 calcula para la Tacoma «E deformación = 220.19» (kJ; imprime «Julios» y «N/m», pero su EBS de 17.54 m/s = 63.15 km/h solo cuadra en kJ y kN) con A = 55.405 y B = 385.336 kN/m y kN/m² y C1–C4 = 0.96, 0.86, 0.52 y 0.20 m en 1.689 m. Croquis da lo mismo: 225.45 kJ con los cuatro puntos y 223.49 kJ con seis. Pero un alcance con la Tacoma a 63.15 y la Silverado a 15 km/h puede disipar a lo más 82.1 kJ en total (cierre de 48.1 km/h, masa reducida de 918 kg); a la velocidad reconstruida, 62.2 kJ. La deformación medida, con esa rigidez, pide unas 2.7 veces más energía de la que el choque puede dar: el reporte es inconsistente consigo mismo. El #349 lo muestra (lo medido junto a lo calculado, con la fuente) y no se fusiona hasta que René decida qué mostrar.
- **El contacto posterior en las carambolas sin posiciones (2026-11-26):** en cesvi-0b1f65a976, cesvi-644f4d909d, cesvi-d6f456b23d y cesvi-31aa158ae6 el impacto posterior del reporte no ocurre: con el impacto declarado, el solver detiene al que golpea 0.2–0.4 m antes del vehículo colocado sin registrar el choque (cesvi-d6f456b23d); sin declararlo, lo atravesaría. Va al paquete de «física de los alcances en el mismo sentido», después de publicar (René, 2026-11-26): revisar `tryImpact` y `resolveSecondaryContact` (Python y TS, con paridad). Detalle en `docs/progress/W.md`, «aud-02, el aviso del límite de la vía y las carambolas».
- **aud-18 (frontal en pendiente en Matlatzincas), resuelto en el #320:** con la regla de choque de frente (el contacto ya no se toma en el arranque de un vehículo en marcha) vuelve a dar cifra: Kia 44 (41–49) e Hilux 57 (52–59); junto a la cifra, la nota de que la narración dice «más de 60 km/h». Queda el aviso de calle de llegada («Matlazincas» en el mapa).
- **La llegada de cada vehículo por su propia calle** (revisión de la cadena, 2026-11-25; René lo puso en el paquete que sigue al #311).
  - Para completar 3 s antes del choque, el solver prolonga en línea recta la llegada de cada vehículo hacia atrás desde su posición inicial (`aproximacion_previa_s`). Solo sigue un eje de calle, el de `lugar.eje_via`.
  - En 6 casos de la revisión (2 de los 205 reportes y 4 de las 42 narraciones), esa recta pasa por un edificio del mapa. No es evidencia ni mueve la cifra, y la hoja lo dice en sus límites (`limite.llegada_recta`).
  - El arreglo: un eje por vehículo en el contrato y que el solver lo siga, Python y TS con paridad, con el antes y el después de las cifras publicadas.
- **Alcance en el mismo sentido: el de adelante queda en 0 km/h y la animación no termina donde lo marcó el perito** (revisión de la cadena, 2026-11-25).
  - En el ejemplo publicado «alcance en carretera» (53 y 0 km/h), la animación termina a 10 y 12 m de las posiciones finales marcadas. En el del poste en terracería, a 7 y 10 m. En AXA, el crucero, la carambola y la reversa, a menos de 4 m.
  - En la volcadura del Viaducto (aud-32), el Versa queda en 0 km/h y la animación lo lleva 17 m más allá de su marca, hasta un edificio. El candado no da cifra ahí.
  - Una regla en el candado («la animación termina lejos de la posición final marcada») quitaría la cifra de dos ejemplos publicados. Va al paquete aparte, con el antes y el después para René.
- **Una volcadura después de un segundo choque contra un objeto que no se colocó** (aud-32): la posición final del que vuelca viene de algo que la reconstrucción no calcula, y aun así cuenta como evidencia de reposo.

- **Ronda 4, la curva en la física** (René, 2026-11-19).
  - La curva narrada queda como condición con su cita, y el 3D dibuja la curva real cuando hay calles.
  - La física, en cambio, no la sigue: el solver solo sabe seguir la curva de su plantilla (un arco fijo con centro en (0, −r), `roadAxis`), no la de la calle real. La aproximación sigue siendo recta, de 12 m.
  - Para seguir la curva real hace falta llevar su eje (centro y radio, girado como la calle de OSM en el impacto) al contrato y al solver, Python y TS con paridad. Ninguna cifra de AXA ni de los cinco ejemplos depende de esto.
- **Ronda 4, el puente en el 3D** es un paso elevado sobre terraplén: el piso de abajo no pasa por debajo de la losa, porque el terreno es una sola altura por punto. Es ilustrativo, y lo dice la leyenda.
- **Ronda 4, el piso del modo «mapa real» (build 1.3.0, `eval/results/ronda4_unity_130.json`):** al encenderlo con la foto, el hilo principal tiene tareas largas de 50 a 197 ms (cuatro pasan de 100 ms). La regla de René (2026-11-16) es nunca más de 100 ms. Falta repartir el trabajo: el dibujo del mapa y la foto fuera de pantalla (MapLibre), la composición y la decodificación de la imagen en Unity (`LoadImage`, en el hilo principal en WebGL). Primero medir cuánto toca a cada parte. Solo pasa al encender el modo; abrir el 3D no empeoró (`eval/results/ronda4_unity_arranque_*`). De cerca la foto se ve borrosa (unos 0.3 m por pixel): subirla a 4 096 px cuesta más tiempo de decodificación, y va después de lo anterior.

- **La luz y el clima de la escena no salen del expediente** (2026-11-17, los ejemplos con el Unity real): «Crucero de noche» y «Carambola de noche con lluvia» se ven de día y en seco. Antes de tocarlo hay que ver si el clima cambia la fricción del cálculo (números) o solo el dibujo.
- **«A · 3»:** el nombre del vehículo usa solo el modelo cuando es un número (Mazda 3).
- **Personas en La escena:** el modo guiado no coloca peatones, así que no hay personas que seleccionar ni corregir.
- **El 2D de Reconstrucción no se edita:** reproduce el resultado. La lógica de `seleccion-escena.ts` se podría reusar ahí.
- **La lluvia de noche a 4K frena el visor de escritorio con cada toma** (2026-11-17, laptop con GPU integrada: de 6.2 a 0.2 fps hacia la octava toma). Se esquiva con una instancia por grupo de tomas; falta la causa. Los fps por grupo de la t4b dirán si a la RTX también le pasa.
- **Luminarias y acotamientos en curvas:** `night-lights.ts` y `road-decor.ts` solo recorren los tramos rectos del trazado, como `corridorsOf` antes de #271. En una carretera con curva faltan luminarias y acotamiento.
- **Confirmar el peso en Vercel** (2026-11-17): la salida medida de antes era de 303.4 MB y Vercel reportaba unos 2 GB. Al fusionar `fix/peso-despliegue`, revisar la vista Resources de ese despliegue y el gráfico de Usage. Si sigue sumando mucho más que 103.7 MB, lo siguiente es la función compartida de las páginas (26.5 MB, casi todo `.next/server`) y sus 316 entradas.
- **`mapa.spec.ts` abre `/croquis`**, que desde el 2026-11-15 redirige a la portada (páginas del producto anterior): sus dos pruebas fallan. No están en el CI (no llevan `@flujo`). Hay que pasarlas al mapa de `/cesvi` o quitarlas.
- **Librerías del navegador dentro de las funciones** (2026-11-17, `eval/results/despliegue_peso.json`): Rapier (4.4 MB), MapLibre, pdfmake, docx, three y mediabunny quedan en el código del servidor porque las páginas las importan arriba. Cargarlas solo en el navegador bajaría las funciones (34.1 MB de 67.0 por despliegue), pero exige tocar cómo se importan y probar cada paso.
- **Plan B sin probar en Vercel** (2026-11-17, ADR 0120): se probó en local que el paso del build copia el visor y deja los modelos, y que el manifiesto se conmuta y regresa idéntico. Antes de usarlo en una emergencia, activarlo una vez en la rama `preview` y abrir el 3D.
- **La demo local sin red de verdad** (2026-11-17): se probó con la red de afuera cortada en el navegador (el servidor local sí tenía red). Falta una vez en modo avión: el día anterior a la demo, en la computadora de la demo, o en la RTX con su paso `demo-local`.
- **Tráiler** (2026-11-16, ADR 0119): faltan las tomas reales del 3D (tanda 4 de la RTX) para pasar de los previos a los tres archivos finales. El modo foto con secuencias no se ha probado en la RTX, y nadie ha oído la música. Detalle en `docs/progress/U.md`, «Tráiler».
- **El video de referencia del tráiler sigue en el historial de git** (2026-11-16): se subió por error en un commit del 2026-11-16 y ya no está en el árbol. **En pausa por decisión de René (2026-11-17):** no se sube nada ahora; se resuelve al migrar todo a un repositorio nuevo, después de la presentación (ahí también se quitan las líneas de coautoría de los commits). La reescritura ya hecha y su respaldo se quedan como están, sin push: `D:\dev-cache\reescritura\croquis` y `D:\respaldos`. No se redactó ninguna solicitud para GitHub Support. Mientras tanto, `tools/git/sin-medios.mjs` impide que entre otro video o audio.
- **El teclado con Unity vivo** (2026-11-16): Unity Web se queda con el teclado de toda la página. Hoy lo resuelve la web (`apps/web/src/lib/visor-unity/teclado.ts`), que reconoce los oyentes de Unity por su nombre (`jsEventHandler`). En el siguiente build de Unity conviene además `WebGLInput.captureAllKeyboardInput = false` y comprobar que las flechas de la cámara libre y Mayús al editar siguen funcionando con el foco en el lienzo. Falta comprobar el arreglo de la web con el Unity real en producción.
- **MapLibre compila sus programas de WebGL en el hilo principal la primera vez que dibuja un mapa.** Desde la ronda 2 (A1, #256) hay un solo mapa por caso (`apps/web/src/lib/mapa-compartido.ts`) y esa compilación ocurre una vez: en la laptop de René, 169 ms al cambiar de paso (antes 214) y 55 ms al llegar a «La escena» (antes 96), en `eval/results/pasos_hilo_ronda2_a1.json`. Sigue por arriba de la meta de 100 ms; no se puede llevar a un worker.
- **E2E manuales con las pestañas viejas del visor** (ronda 2, A6): `promo-recorrido.spec.ts` y `auditoria-recorrido.spec.ts` buscan `vista-detras` y `vista-conductor`, que ya no existen. Hay que pasarlas al selector de cámaras (`camaras-de-<vehículo>` y `camara-<modo>`) antes de volver a correrlas. No corren en CI.
- **Límites que dejaron ver las narraciones de ejemplo** (ronda 2, C; `docs/cesvi/ronda-2/narraciones.md`):
  - un solo vehículo contra un objeto fijo no se reconstruye (el impacto contra el objeto «no lo calcula»);
  - sin posiciones finales, la deformación medida sola no fija la velocidad;
  - una pendiente narrada no se puede declarar a mano (solo topes, zonas y el relieve real);
  - en un caso narrado no salen dos hipótesis: piden una posición final supuesta, que hoy solo trae AXA.
- **Los ejemplos y el visor nuevo, sin ver en el 3D real de Unity** (ronda 2): `ejemplos-ronda2.spec.ts` con `CROQUIS_UNITY=1` y el ensayo de la demo quedan por correr en producción; no se hizo en la laptop de René por memoria.
- **«Detrás de C» sin ver en el 3D real** (ronda 2, A6): la cámara ahora se aleja y sube con el largo del vehículo (`camaraDetras`), probado con pruebas unitarias. Falta verla en Unity con la carambola, en el ensayo en producción o en la RTX.
- **Tanda 4 (2026-11-15), lo que queda del tope de gasto y los encabezados:**
  - La política de contenido (`Content-Security-Policy`) está en modo de solo reporte. Falta recorrer un caso completo (mapa, 3D de Unity, PDF) con la consola abierta y, sin avisos, volverla obligatoria.
  - `/api/cesvi/hecho` y `/api/cesvi/consideraciones` no las llama ninguna pantalla. Quedan protegidas como las demás; falta decidir si se retiran.
  - La referencia en Python del extractor sigue cobrando el tope al final de la llamada (no corre en producción).
  - Verificar el precio de lectura de caché de Sonnet 5.5 en `PRICES` (0.20 USD por millón de tokens en el repositorio). Si el publicado es menor, el libro de gasto cobra de más, que es el lado seguro; cambiarlo mueve los costos registrados en TS y en Python.
  - El límite por hora es por IP: varios peritos detrás de la misma salida a internet comparten la cuenta de cada ruta.

- **Peatones con los brazos abiertos al caminar (U6, 2026-11-14):** el esqueleto MakeHuman viene en pose A (brazos abiertos 42°). Sentado, el visor ya baja los brazos antes de doblarlos (ADR 0116); de pie y al caminar siguen abiertos. Para cerrarlo: aplicar la misma aducción a `Caminando` y revisar capturas de peatones.
- **Variantes glTF que el build web nunca ha traído (U6, 2026-11-12):** con coincidencia estricta de variantes, los materiales glTF de los modelos piden `_TEXTURE_TRANSFORM` (con y sin `_OCCLUSION`), que ningún material del build usa, así que Unity dibuja con la variante más parecida, sin la transformación de la textura. Viene de antes del build más ligero (no lo causa). Arreglo: incluir esas variantes (una colección de variantes o un material con esas palabras en el build) y comparar capturas de los vehículos. Ver `docs/progress/U.md`, «El build más ligero».
- **Caída de la moto en el tiempo (límite del solver; U4, 2026-11-10):** la integración posterior arrastra la moto caída desde el impacto (`friccion_moto_caida`), pero no calcula el giro de la caída ni el lado: el `Resultado` no trae su alabeo. El visor la tiende en 0.35 s hacia donde se desliza y la marca «posición final ilustrativa» (ADR 0114). Para cerrarlo: integrar la caída en Python y en TS, con paridad, igual que la volcadura.
- **`fixtures/agentes/axa_agentes.json` ya no sale igual de su generador (W7, 2026-11-11):** `croquis-solver agent-fixtures` la reescribe con otras velocidades, porque las toma de la inversión de AXA y esa cambió después de escribirla. La escena versionada y su resultado siguen coincidiendo entre sí (la paridad pasa), así que no se tocó. Para cerrarlo: regenerarla con su resultado y revisar `packages/cesvi/src/conductores.test.ts`.
- **Volcadura en el tiempo (límite del solver; U3, 2026-11-10):** `rollover.py` decide si el vuelco se inicia y da la velocidad de alabeo inicial, pero no integra el giro: `trayectoria` no trae el alabeo de la volcadura en el tiempo, así que el visor de Unity no puede reproducirla (solo reproduce el `Resultado`). En `fixtures/volcadura.json` el vuelco no se inicia (`volcadura.inicia: false`, velocidad lateral 9.74 km/h contra 19.77 km/h crítica). Para cerrarlo: integrar el alabeo y la caída en Python y en TS, con paridad, y una escena de referencia que sí vuelque. También está en «Límites de diseño» del README.
- **E2e de la carambola en la laptop (2026-11-10, W5 y W6):** en la corrida completa de `@flujo`, `cesvi-caso.spec.ts` «una carambola…» esperó más de 60 s la cifra de la reconstrucción dos veces seguidas; sola pasa en 1.6 min y en CI pasa. Es la reconstrucción completa de tres vehículos en el worker, después de la prueba más pesada, en 8 GB. Si llega a fallar en CI, se mide cuánto tarda ahí y se sube la espera con ese número, o se corre esa prueba primero.
- **Dictamen (Laboratorio §8), sin dictado:** el diseño dice «Escríbela o díctala»; Croquis no tiene entrada por voz, así que el texto dice «Escríbela tú». Se agrega si René la pide (igual que «Dictar un dato» en El hecho).
- **Contra CESVI (Laboratorio §8):** el esquema de papel de AXA no es el croquis del reporte, que no está en datos. Si se extrae del PDF, se cambia por el real.
- **Lighthouse de la página del caso (Laboratorio §11):** rendimiento 59 contra la meta de 90 en celular, por el TBT de 6.39 s. Se mide de nuevo cuando el visor de Unity (U6) cambie lo que carga esa página.
- **Solver, `velocidad_impacto`:** cuando las muestras no se apartan de la solución, los parámetros dan su rango por aproximación lineal (`rango_por: "laplace"`) pero la velocidad al impacto se queda con ancho cero. La interfaz ya lo dice; falta decidir si el solver debe dar ese rango también.
- **El hecho (Laboratorio §8), dos botones del diseño sin hacer:** «Dictar un dato» (Croquis no tiene entrada por voz) y «Reporte original» (el PDF importado no se guarda en el caso). Se agregan si René los pide.

- **Escena fácil (ADR 0110), código de la colocación B que quedó sin usar:** `colocar-mapa.tsx` (la bandeja, el anillo y los fantasmas que `MapaEscena` aún acepta en su propiedad `colocacion`) y lo de B en `lib/colocar.ts` (`subpasoLugar`, `direccionesCandidatas`). En el recorrido se calculan, pero no se ven. Se quitan junto con sus pruebas al tocar `MapaEscena`.
- **Escena fácil, lectura de la narración:** el sentido y el color salen de reglas sobre el texto. Si Claude los devolviera en la lectura (con su cita), se leerían mejor; eso toca el contrato y el prompt.

- **R11, lo que no viaja a Blender (ADR 0109):** la variación de brillo y las manchas del pasto, las rodadas del asfalto, el vaivén de los árboles y el color de la palmera procedural (sale plano). Si René pide más parecido entre el video y el visor, se agregan como dato en el glTF.
- **R11, una exportación de escenas falló una vez sin repetirse (2026-11-05):** `tools/demo/exportar-escenas.mjs` terminó con un error de Node del que solo quedó el final; la siguiente corrida, igual, salió bien. Si vuelve a pasar, guardar el registro completo.

- **Un solo visor 3D por página (René, rediseño Laboratorio):** «Comparar lado a lado» de la reconstrucción todavía monta un segundo visor. Se quita al rehacer el acto de Reconstrucción (prompt §8); mientras, las fotos ya no dependen de él.

- **Vidrio lateral roto en los modelos (visto el 2026-11-05, caso Jetta–Camaro):** en el reposo aparece un rectángulo gris sobre las ventanas del costado golpeado de B (`docs/cesvi/t1/ruedas-ejemplo/veh-b-reposo-derecho.webp`); probablemente el vidrio agrietado se coloca con las cotas del habitáculo del paramétrico y no con las ventanas del modelo.

- **Transferencia de Vercel Blob (ADR 0107):** el plan Hobby incluye 10 GB al mes; si se acaba, el visor cae a los vehículos paramétricos y a la luz de hemisferio. Antes de una demo grande, revisar el uso en el panel (Storage → croquis-recursos).

- **Funciones de Vercel (ADR 0107):** 18 MB de trozos del servidor (`.next/server/chunks`) van en cada despliegue; falta ver qué datos se empaquetan ahí y si alguno sobra.

- **Visto en las capturas de C2 (ADR 0106), sin arreglar:** el autobús de Sketchfab trae las llantas pegadas a la carrocería (sus nodos `wheel_*` son tapones): no giran ni se desplazan con el daño; la pintura transferida cubre todo el costado del vehículo golpeado, no solo la zona del contacto; en lateral_interseccion un ocupante de la pickup asoma por la puerta en reposo.

- **Tareas largas de la carga que siguen > 100 ms en la laptop (ADR 0105):** la llegada del HDRI (decodificación y prefiltrado, 210–290 ms), el armado con los modelos (carrocerías y entorno, 250–380 ms) y el daño por vehículo (110–250 ms). Partirlas: el daño por impacto, la carrocería de cada modelo en su propia tarea y el prefiltrado del HDRI con `compileAsync`.

- **Entorno (T1.3c, ADR 0103):** la cámara cinematográfica ve ≈ 9° de cielo (las nubes casi no entran en cuadro); elevar un poco la mirada o la cámara es decisión de René. Salientes de fachada sin barandal ni moldura.
- **3D (ADR 0102):** el ojo del análisis de visibilidad del solver (`eyeOffset`, 0.05·largo detrás del centro de masa) y el de la cámara (`driverEyeOffset`, en el asiento) no coinciden; alinearlos cambia las fixtures de visibilidad. El interior de los modelos se ve oscuro desde el asiento (recibe poca luz): un relleno de luz en la cámara del conductor. Mientras se precompila un grafo nuevo solo se ve el cielo: mostrar el grafo sin precompilar cuando no hay otro en pantalla (jank contra vacío).

- **Entorno, segunda pasada (T1.3b, ADR 0099):**
  - **Especies exactas:** fresno y pirul reales (y una palmera) cuando haya modelos CC0; el pipeline acepta cualquier `.blend` de Poly Haven.
  - **Pasto que siga a la cámara** en alta y ultra (hoy cubre un radio fijo de 30 m alrededor de la acción).
  - **Lotes con cochera y retranqueo**, y edificios de OpenStreetMap cuando un caso los traiga (sigue de T1.3).
  - **Sombras de los impostores:** las tarjetas proyectan su silueta recortada, pero el vaivén no mueve la sombra.
- **Cámara y presentación (T1.5, ADR 0098):**
  - **Postes y árboles frente a la cámara:** desde la calle, un poste de luz eléctrica o un árbol puede quedar en primer plano (AXA, lado izquierdo); T1.3b debe respetar un claro alrededor de la órbita de la cámara, no solo de la acción.
  - **La transición corre con el reloj de pared:** en pausa termina igual; podría ir con el tiempo de la escena.
- **Vehículos, segunda pasada (T1.4, ADR 0097):**
  - **Moto de trabajo de 125 cc:** sigue la enduro. Buscar fuera de Sketchfab (p. ej. un modelo propio en Blender sin marca) o esperar una CC0/CC-BY limpia.
  - **Faros del tractocamión:** el modelo no separa los faros; de noche no lleva foco. Pintarlos en Blender como piezas aparte en el pipeline.
  - **Cuadros sueltos de 3–7 s** en media durante la reproducción (recolector de basura o compilación tardía): no cambian la mediana pero hunden el promedio; localizar qué compila a mitad de la reproducción con el trazo de `t1_tirones`.
  - **Estilo del autobús y el tractocamión:** más sencillos que los autos de Daniel Zhabotinsky; si aparece uno de su serie o uno CC0 mejor, sustituirlos.
- **Entorno procedural (T1.3, ADR 0096):**
  - **Vegetación con modelos:** traer un paquete CC0 de árboles de pocas caras con descarga fijada por SHA-256 en `assets/pipeline` y registrarlo en `assets/ASSETS.md`; hoy los árboles son tronco y copa procedurales.
  - **Edificios de OpenStreetMap:** ampliar la consulta de Overpass con `building`, el contrato (`red_vial` o un campo nuevo, versión menor) y el paso del lugar, y extruirlos con las fachadas procedurales cuando un caso los traiga.
  - **Señales de tránsito y mobiliario en ciudad** (alto, límite de velocidad, paradas): no entran hasta que un caso de CESVI las necesite.
  - **Variedad de fachadas:** un solo tipo de bloque con ventanas; faltan cornisas, cocheras y locales en planta baja.
- **Vehículos de Sketchfab (R10, ADR 0086):**
  - **Ruedas y solver:** las ruedas quedan donde el modelo tiene sus arcos, no en el paso entre ejes del caso; si son muy distintos, no coinciden con el solver (la física no cambia).
  - **Moto:** es de campo; falta una de trabajo de 125 cc con licencia libre, piezas separadas y sin marca.
  - **Pintura:** usa el color del caso, no la textura de pintura del modelo.
- **Avisos de three.js «Vertex attribute "uv" not found»** en media y alta: 8 por escena. Ya salían en producción antes de R10: son las texturas del entorno sobre geometría sin coordenadas de textura. No cambian lo que se ve.

- **El prompt de lectura del corpus** (`packages/cesvi/src/corpus.ts`, `SISTEMA_CORPUS`) llama «dictamen» a los reportes de CESVI.
  - **Por qué no se cambió:** no se ve en pantalla, y cambiarlo invalida las respuestas grabadas de R0 y R4.
  - **Cuándo:** con la siguiente regrabación del corpus, que gasta API y hay que pedirla.

Lo que se pospone por el trabajo con CESVI no se borra: queda aquí para después.

- **El rediseño de la portada** (René, 2026-10-23). Por ahora solo cambió el botón principal: «Entrar a Croquis» lleva a `/cesvi` y la versión para el público queda en segundo plano (ADR 0080).

- **Prioridad alta, justo después de R9** (René, 2026-10-23), en este orden:
  1. ~~**Las calles del mapa en el croquis del dictamen.**~~ Hecho el 2026-10-23 (ADR 0074): si el perito colocó el caso en el mapa, el croquis del PDF y del Word va sobre las calles; si no, queda el dibujo a escala.
  2. ~~**Que la validación del perito se guarde con el caso.**~~ Hecho el 2026-10-23 (ADR 0075): «Guardar el caso» lleva la validación en los campos del contrato y «Abrir un caso guardado» la devuelve; si cambian las entradas, la validación ya no vale.
  3. ~~**Velocidades en E-R4 con los PDF originales.**~~ Ya no se piden (René, 2026-10-26): lo que el texto del reporte no trae no existe para el caso. Las narraciones casi no traen L (ADR 0069); lo que falte entra como supuesto declarado (ADR 0091).
  4. ~~**Modalidades flojas** (salida del camino, reversa y «otra»).~~ Hecho el 2026-10-23 (R4d, ADR 0076; reglas congeladas en `03edc63`, prueba medida una sola vez).
     - **Modalidad en la prueba:**
       - contra R0: 39.5 → 42.1 % (línea base 35.3 %);
       - contra el título: 55.8 → 58.3 % (línea base 37.2 %).
     - **«Otra»:** de 2 a 6 aciertos, contra las dos referencias.
     - **Reversa y salida del camino no mejoran.** La narración sin conclusiones no dice quién se movía ni separa la salida del vuelco.
     - **Pendiente:** para mejorarlas hace falta otra entrada, la clase del vehículo o quién se movía, preguntada al perito o leída de otra parte del reporte (ADR 0076).

- **Fuera de la CI de cada PR** (ADR 0047; corre a mano con `completo.yml`, o antes de una demo con CESVI):
  - e2e completa en escritorio y celular, y las referencias visuales de `capturas-diseno` (aún sin versionar: la primera corrida completa las genera como artefacto para revisarlas y versionarlas);
  - E8 en Chromium, Firefox y WebKit;
  - generados al día (`generate:check` de scene-schema, extraction, solver-ts, croquis-2d y web) y la demo grabada (`demo:check`);
  - reproducibilidad de los datos de Python (DataMX, CISS, inercias de NHTSA, OSM, MakeHuman, Poly Haven) y Python en Windows.
- **El resto del sitio con los tokens del rediseño (ADR 0054):** portada, historia, visor 3D y «Cuenta qué pasó» heredan la paleta y Geist sin rediseñarse; la portada y la historia están en pausa. Cuando se reactiven, hay que revisarlas con el sistema nuevo (por ejemplo, los tamaños del lema estaban medidos con Anybody).
- **Lighthouse, axe y E-series como requisito:** `eval/f11_portada.mjs` y las demás evaluaciones siguen en el repo; se corren cuando René lo pida.
- **En pausa:** la portada de lanzamiento y la historia (el visor 3D se reactiva con el plan v2, R3) (de F11a solo se usan tokens, marca y componentes); E6 en baja y media después de F11a; F11b (E9 con personas).
- **«Caso nuevo» (R1 y R2):** buscar el lugar en el mapa (hoy el perito navega a mano hasta el punto), y generalizar el recorrido de ocho pasos a N vehículos para que use la misma escena.
- **Del contacto secundario de R3** (ADR 0063, «Límites»):
  - el impulso no acopla la guiñada y no hay fricción entre carrocerías;
  - el contorno es rectangular, con la cara dañada hundida de forma pareja;
  - con más evidencia, revisar el ajuste de la inversión en `lateral_interseccion` (A 81.95 km/h, con bandera);
  - regenerar a mano E7 y E8, y los cuadros de la portada en pausa, con el resultado 1.8.0.
- **De las carambolas de R6** (ADR 0066, «Límites»):
  - impactos posteriores contra objetos o personas;
  - un vehículo que espera y en realidad venía en movimiento;
  - el contorno con daño en dos caras;
  - el debris del segundo impacto;
  - el tiempo de las escenas con muchos vehículos (hasta 34 s en E-R6);
  - en «Caso nuevo», una forma de declarar a mano los impactos cuando la narración no dice su orden.
- **De R8** (ADR 0072, «Límites»):
  - el croquis del dictamen con las calles del mapa de «Caso nuevo»;
  - guardar la validación del perito con el caso;
  - un borrador de consideraciones con Claude, como en el prototipo, si los peritos lo piden.
- **De R7** (ADR 0070, «Límites»):
  - dibujar la versión declarada en el croquis 2D (hoy está en el 3D y en la tabla);
  - simular una declaración que cambia el lugar o los rumbos del impacto (hoy conserva la geometría de la evidencia);
  - varias declaraciones a la vez.
- **De R4b** (ADR 0069, «Límites»):
  - en la prueba bajan lateral (68 % → 64 %), salida del camino (20 % → 10 %) y las posiciones finales que tiene Croquis (53.4 % → 50 %);
  - las reglas de un vehículo generalizan peor que en desarrollo (modalidad 45.5 % en desarrollo, 39.5 % en la prueba);
  - el ancho dañado L casi nunca está en las narraciones: sin él no hay velocidades por deformación;
  - en las carambolas sin posiciones, el tercero se coloca detenido en la trayectoria del que lo golpea (supuesto); uno que venía en movimiento no se modela.
- **De R5** (ADR 0068, «Límites»):
  - pasar las entradas de los cálculos de CESVI (masas, C y L, rigidez) a los campos del vehículo y del daño, para que la verificación CESVI y la inversión las usen;
  - OCR para reportes escaneados.
- **De E-R4** (ADR 0067, «Límites»):
  - **Modalidades:**
    - la reversa (0 de 9);
    - objeto fijo contra salida del camino cuando la narración no dice qué se golpeó.
  - **Lo que no se mide todavía:**
    - las velocidades (las narraciones de la prueba no traen medidas);
    - el texto de las posiciones finales (hoy solo su presencia).
  - **La página:**
    - reconstruye con la disposición genérica;
    - un enlace para abrir el caso en «Caso nuevo» y colocar a los vehículos.
- ~~**Reversa en la reconstrucción**~~ (encontrado al grabar el video, 2026-10-22). Hecho el 2026-11-14 (T3.3, ADR 0136): el sentido de marcha va aparte del rumbo y de la maniobra, y `cesvi-3a0125cb81` reconstruye al que retrocede a la velocidad de una reversa. Lo que queda de la reversa:
  - **El arranque desde detenido.** El vehículo en reversa llega a velocidad constante, así que los metros de reversa que diga la narración no cambian la velocidad. Haría falta un perfil que arranque de cero, con una aceleración con fuente.
  - **El flujo de relatos de la v1** (`buildSpec`): un vehículo en reversa sin velocidad sigue con los 40 km/h por omisión. El supuesto de NHTSA solo entra en el flujo de CESVI (`especDeExpediente`), para no mover las evaluaciones congeladas de Relatos-MX.
  - **La lectura:** el prompt no tiene un campo para el sentido de marcha; la reversa con vuelta se marca con dos filas de maniobra o con la cita. Un campo propio va cuando se vuelva a leer con API (W9).
  - **El 3D:** las luces de reversa del vehículo que retrocede (frente U). El resultado ya dice quién va en reversa (`sentido_marcha`).
- **Del prototipo de CESVI:** el mapa con mosaicos propios (privacidad completa), la importación automática de cualquier dictamen, interpenetración, impactos múltiples y generalidad del método; autenticación con cuentas para cuando los peritos usen sus propios casos (hoy el acceso es con usuario y clave, ADR 0049).

- ~~**Alcance sin el orden de velocidades en la inversión**~~ Hecho el 2026-10-26 (ADR 0091, `eval/results/alcance_orden.json`):
  - en un alcance (frente contra trasera, sin reversa), el que golpea no puede ir más lento que el golpeado al impactar; es una restricción física, no evidencia;
  - no cambia ninguna de las 16 escenas versionadas (ya se cumplía), ni E-R4, ni AXA;
  - en la hipótesis del reposo de `axa_reposo_lejano` las dos velocidades quedan casi iguales (47.27 y 47.26) por diseño de esa hipótesis.
- **Las tomas de la portada v3** (ADR 0092) se sustituyen por los renders de Blender cuando llegue la rama `resultados/computadora-demo-<fecha>`.
- **El rango de la inversión con 12 muestras** (ADR 0091, `eval/results/axa_multiarranque.json`):
  - la solución elegida ya no depende de la semilla, pero su p10–p90 sí, por el muestreo: en AXA, el p10 de V2 va de 59.35 a 72.56 km/h y el p90, de 79.81 a 98.51;
  - estrecharlo pide muchas más muestras o un muestreo estratificado.
- ~~**Rangos raros de la inversión**~~ Hecho el 2026-10-26 (ADR 0091, `eval/results/rangos_inversion.json`):
  - el mejor ajuste se pule con la cuerda: Levenberg-Marquardt se detenía antes del mínimo y las muestras se corrían solas;
  - si ninguna muestra se aparta de la solución, el rango es el lineal (`rango_por: "laplace"`);
  - rangos de ancho cero: de 5 a 0. Mejor fuera de su rango: de 3 a 2, los dos pegados al borde en `axa_alcance` (rango de un solo lado);
  - E-R4 idéntico; AXA sin cambios.
- **El rumbo inicial de V2 en AXA** quedaba en el límite de búsqueda (+20° sobre el que colocó el perito).
  - **Hecho (W8, T3.2, ADR 0135):** cuando la evidencia no fija el rumbo, se usa el del perito como supuesto declarado y su incertidumbre entra al Monte Carlo; si el mejor rumbo queda en el límite, el perito ve un aviso.
  - **Falta:** el tiempo del resultado completo en el navegador no mostró ≤ 10 s (12.91 s contra 12.15 s del worker de producción, con la laptop al doble de lento ese día). Volver a medir con la laptop en estado normal (`tools/unity/medir-tiempo-solver.ps1`) y, si no llega, buscar más recortes sin cambiar números.
- **Las hipótesis por modo** (otro mínimo dentro del margen de costo) solo las ejercita la prueba unitaria: ninguna escena versionada ni AXA tiene hoy un segundo modo dentro del margen.
- **Python en CI tardaba 8 min** con el multiarranque y `pytest -n auto` (el límite es 10); con W8 pasó del límite.
  - **Hecho (2026-11-14, #216):** las 952 pruebas van en dos tareas en paralelo. Si una de las dos vuelve a acercarse a 10 min, acelerar la referencia Python (las preguntas de extracción y los resultados versionados de AXA son lo más lento).
- **Las relecturas de R12b no están grabadas** (ADR 0093): en E-R4 el Verificador de citas pidió releer en 2 narraciones, pero sin respuesta grabada no se puede medir si la relectura mejora algo. Grabarlas (con la API) y medir.
- **El arrastre después del impacto es una fracción fija** (0.35 de la fricción): su incertidumbre solo entra por μ. Muestrearla en su rango cuando haya una fuente para él (ADR 0091).
- **La línea base de los conductores no siempre es la reconstrucción** (ADR 0088): en una carambola colocada a mano, los agentes sin hipótesis encontraron a V2 con V3 en −0.40 s, antes del primer impacto reconstruido (V1 con V2 en 0 s).
  - **Hecho (2026-10-26):** el paso 6 lo avisa con los dos contactos y dice que la hipótesis se compara con «Sin la hipótesis», no con el paso 4 (`lineaBaseDistinta`; prueba en `conductores.test.ts` y en la e2e de la carambola).
  - **Falta:** que los agentes respeten el orden de impactos de la reconstrucción (cambio del solver, con paridad).

- **Auditoría del 2026-11-15, lo que la Tanda 1 deja para después:**
  - El corpus versionado (`data/cesvi/corpus`) se armó con el redactor que borraba cifras; rearmarlo cambia las narraciones que mide la E-R4 (Tanda 3).
  - Los cuadros de la portada anterior (`/publico`) están desactualizados y se retiran al redirigir esa página (Tanda 4).
  - El video publicado y el recorrido promocional llevan el logo anterior (paquete del colaborador, al cerrar la Tanda 2).
  - En `pnpm dev` la transición de entrada al caso no se monta (StrictMode); en producción sí.

### Bloqueado — necesita a René

Ordenado por impacto (lo que cierra una fase de PLAN-CESVI primero). Lo resuelto se quitó el 2026-10-24: la voz del video, E-R4 contra el título, la maqueta del paso 2, `CLAUDE.md`, el saldo de la API, `ANTHROPIC_API_KEY`, el repositorio remoto y la cuenta de Sketchfab.

| Qué                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Para qué                                                                                                                                                                                                                                                                              | Estado                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **La Escena, ronda 4 (René, 2026-11-18):** una persona que no haya usado Croquis, para medir el tiempo hasta dejar la escena lista, antes y después (René la hace en la segunda ronda)                                                                                                                                                                                                                                                                                                                                                                  | Sin la persona no hay medición (E9)                                                                                                                                                                                                                                                   | René eligió las propuestas el 2026-11-18 (La escena 1, el 2D 2; ADR 0144). La guía de 5 minutos está en `docs/cesvi/ronda-4/guia-medicion-escena.md`                                                                                                                         |
| **Precarga del 3D:** decidir si el build de Unity se sigue bajando en cuanto alguien abre un caso, o solo al llegar a «Reconstrucción»                                                                                                                                                                                                                                                                                                                                                                                                                  | Es el mayor gasto de Blob: unas 94 primeras visitas en dos días (`eval/results/blob_gasto_estimado.json`). Bajarlo después ahorra transferencia, pero el primer 3D tarda más                                                                                                          | Propuesto el 2026-11-17 (ADR 0120). No se cambió: afecta lo que siente el perito                                                                                                                                                                                             |
| **Tráiler:** el colaborador corre la tanda 4 (`CORRER-TANDA-EN-RTX.bat`, tras `git pull`) y manda `croquis-tomas-trailer.zip`                                                                                                                                                                                                                                                                                                                                                                                                                           | Las tomas reales del 3D a 3840×2160: sin ellas el tráiler solo existe como previo                                                                                                                                                                                                     | Pedido el 2026-11-16. Al llegar: descomprimir en `trailer-salida/tomas/` y renderizar los tres formatos sin `--previo`                                                                                                                                                       |
| **T2a:** el colaborador corre `EJECUTAR-EN-COMPUTADORA-DEMO.bat -Prueba` desde una terminal en la carpeta del repo (2 min)                                                                                                                                                                                                                                                                                                                                                                                                                              | Destapar hoy cualquier falla del script en otra máquina (Git, Chrome, permisos, descarga de Blender) antes del botón completo                                                                                                                                                         | Pedido a René el 2026-10-30 (plan v3 §3). El resultado llega en la rama `resultados/prueba-<fecha>`; si falla, Claude Code lo arregla antes de seguir con T1                                                                                                                 |
| Correr `EJECUTAR-EN-COMPUTADORA-DEMO.bat` en la computadora de la demo (un colaborador con Git y Chrome)                                                                                                                                                                                                                                                                                                                                                                                                                                                | Cierra R11 (el video en calidad completa). La meta de PLAN §7.8 en la computadora de demo ya no depende de esto: el visor Unity la cumple (290–415 fps, 2026-11-12, `eval/results/e6_unity_escritorio.json`). Los resultados llegan en una rama `resultados/computadora-demo-<fecha>` | Listo para correr otra vez (2026-11-05, ADR 0109): `git pull` y doble clic. La corrida del 2026-11-03 se cerró a la mitad del render de AXA; ahora la ventana muestra el avance, se retoma el mismo día y sube al terminar cada paso. La guía es `LEEME-COMPUTADORA-DEMO.md` |
| Una cuenta con llave para mosaicos de satélite (Esri, Mapbox o Google; opcional)                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | La escena fácil ofrece «Satélite» además del mapa claro (René, 2026-11-05). No hay fuente libre a nivel de calle sin cuenta                                                                                                                                                           | Opcional; mientras, la escena usa el mapa claro de OpenStreetMap                                                                                                                                                                                                             |
| Aprobar el video de R11 de esa computadora                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | R11 se cierra con la aprobación de René (PLAN-CESVI R11)                                                                                                                                                                                                                              | Pendiente: depende de la fila anterior                                                                                                                                                                                                                                       |
| Revisar las capturas de R10 en `docs/cesvi/r10/` (antes y después, alta y ultra)                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Aprobación de R10 a ojo de René (PLAN-CESVI)                                                                                                                                                                                                                                          | Pendiente: las de los modelos de Sketchfab se agregan con R10                                                                                                                                                                                                                |
| Comentarios de CESVI tras la demo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | C8: lo que diga CESVI define lo que sigue (R9)                                                                                                                                                                                                                                        | Pendiente                                                                                                                                                                                                                                                                    |
| La revisión visual de R9 (ADR 0073): las páginas de `/cesvi` en Presentar y Trabajar y en los dos temas                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Cerrar R9 con sus comentarios                                                                                                                                                                                                                                                         | Pendiente (pedida el 2026-10-23)                                                                                                                                                                                                                                             |
| Etiquetas de un perito de CESVI sobre la hoja ciega de 47 conclusiones (`data/raw/cesvi/revision-ciega.md`)                                                                                                                                                                                                                                                                                                                                                                                                                                             | Medir el acuerdo de la etiqueta de la conclusión con una persona (hoy: con Claude Code)                                                                                                                                                                                               | Opcional; no bloquea                                                                                                                                                                                                                                                         |
| E6 en baja y media después de F11a, en una ventana de PowerShell aparte: `node eval/e6_performance.mjs --scenes alcance,nocturno_lluvia,glorieta --qualities baja --out eval/results/e6_f11a_baja.json` (y lo mismo con `media`)                                                                                                                                                                                                                                                                                                                        | Confirmar que el visor no cambió de rendimiento con el empaquetado nuevo                                                                                                                                                                                                              | Pendiente; desde Claude Code, el sistema cortó la corrida por falta de memoria                                                                                                                                                                                               |
| Pruebas con ≥ 5 personas reales (E9)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | F11 (la portada sigue en pausa)                                                                                                                                                                                                                                                       | Kit listo (`docs/e9/protocolo.md`, página `/e9`, `uv run croquis-eval e9`); faltan las sesiones                                                                                                                                                                              |
| Prueba piloto informal con una persona (5 s en la portada)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Criterio de F11a (PLAN §11.7)                                                                                                                                                                                                                                                         | Pendiente; la portada sigue en pausa                                                                                                                                                                                                                                         |
| Laptop conectada a la corriente mientras corre Lighthouse                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Metas de carga de F11a (`eval/f11_portada.mjs`, ADR 0045 §5)                                                                                                                                                                                                                          | Pendiente (2026-10-20): la laptop estaba con batería                                                                                                                                                                                                                         |
| Confirmar licencia MIT del código y el nombre _Croquis_                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Se usan los valores por defecto de PLAN §16 (ADR 0002)                                                                                                                                                                                                                                | Usando el valor por defecto                                                                                                                                                                                                                                                  |
| Cuenta y llave de NextGIS (opcional)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Instancia de Overpass sin pago si las públicas siguen saturadas (ADR 0040)                                                                                                                                                                                                            | Opcional; la ruta funciona con las públicas cuando responden                                                                                                                                                                                                                 |
| **Blob, borrar cuatro builds viejos de Unity:** `f12372a6c2d7742c` (73.4 MiB, 12 nov), `01fce868922703fd` (73.4 MiB, 12 nov), `dc9c30121a648d63` (72.7 MiB, 12 nov) y `6337b65c1db3110f` (65.0 MiB, 10 nov); 284.5 MiB. Ningún código los usa (solo aparecen como etiquetas en bitácoras y resultados). Se quedan `e06bdd73b0ce3706` (el que sirve producción) y `abbbeec49fbae3c6` (el anterior, para regresar). Con el visto bueno: `node tools/unity/publicar-web.mjs --podar --si` después de verificar con `--inventario`                          | Blob Data Storage de 47 % a 19 % del límite                                                                                                                                                                                                                                           | Propuesto el 2026-11-15; `eval/results/blob_inventario.json`                                                                                                                                                                                                                 |
| **Retención de despliegues en el panel:** proyecto → Settings → Build and Deployment → Deployment Retention Policy. Preview, Canceled y Errored: la opción más corta. Production: la más corta que ofrezca (por ejemplo, una semana). Save. Vercel nunca borra el despliegue con el dominio de producción ni los 3 últimos de producción listos ni los 3 últimos creados; los borrados se pueden restaurar 30 días en Settings → Security → Recently Deleted Deployments. Los 193 Preview del 15 al 23 de octubre se van solos hacia el 22 de noviembre | Deployment Storage lejos de 10 GB en la semana de la demo                                                                                                                                                                                                                             | Propuesto el 2026-11-15 (documentación de Vercel: Deployment Retention, actualizada el 2026-09-16)                                                                                                                                                                           |
| Que el colaborador corra la siguiente corrida de la Tanda 3 (referencias completas, unos 31 min): una sola vez `git stash push --include-untracked -m "resultados de la corrida anterior"` y `git pull --ff-only`, luego doble clic en `CORRER-TANDA-EN-RTX.bat` (`LEEME-TANDA-RTX.md`)                                                                                                                                                                                                                                                                 | La comparación completa de la RTX con la laptop (`eval/results/w8/t3_rtx`)                                                                                                                                                                                                            | Paquete listo el 2026-11-15 (#243)                                                                                                                                                                                                                                           |

## Entorno de desarrollo (verificado 2026-10-10)

| Recurso           | Valor                                                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| SO                | Windows 11 Home 10.0.26200                                                                                                                        |
| CPU / RAM         | Intel i5-10210U (8 hilos) / 7.83 GB; al inicio de la sesión solo 1.4 GB libres (Claude Code, Docker Desktop/WSL y VS Code consumen ~2.3 GB)       |
| GPU               | Intel UHD Graphics integrada (1 GB) → la laptop de referencia para E6                                                                             |
| Disco             | C: 8.9 GB libres (casi lleno); D: 209 GB libres. El repo vive en D:.                                                                              |
| Node / pnpm       | v24.12.0 / 12.11.2                                                                                                                                |
| Python / uv       | 3.14.0 (C:\Python314) / 0.13.0                                                                                                                    |
| git / gh          | 2.47.1 / 2.102.0 (sesión iniciada como `renecano`)                                                                                                |
| Docker            | 29.1.3 (corriendo; consume ~850 MB con WSL)                                                                                                       |
| No instalados aún | Blender (winget `BlenderFoundation.Blender` 5.2.2), FFmpeg (`Gyan.FFmpeg` 9.0.2), AWS CLI. Se instalarán en la fase que los necesite (F3/F9/F11). |

Recomendación para René: cerrar Docker Desktop mientras se trabaja en Croquis libera ~850 MB de RAM.

### Cambios hechos a la máquina en F0

- `npm install -g pnpm@latest` → pnpm 12.11.2.
- `uv self update` → uv 0.13.0.
- Chromium de Playwright (1248) descargado a `D:\dev-cache\ms-playwright`.
- Cachés movidos a D: para no llenar C: — `pnpm config set store-dir D:\dev-cache\pnpm-store --global`, `npm config set cache D:\dev-cache\npm-cache`, variables de usuario `UV_CACHE_DIR=D:\dev-cache\uv-cache` y `PLAYWRIGHT_BROWSERS_PATH=D:\dev-cache\ms-playwright`. **Las terminales abiertas antes de este cambio no ven las variables**; abre una nueva o expórtalas a mano.

## F0 — Fundaciones

### Plan

Archivos: monorepo pnpm (`apps/web` Next.js 16, `packages/{scene-schema,solver-ts,viewer,croquis-2d}`), espacio de trabajo uv (`solver`, `services/api`, `extraction`, `data`, `eval`), CI en GitHub Actions (web, e2e, python en Ubuntu y Windows), ADRs, esqueleto de docs, licencias, scripts de descarga y resumen de INEGI ATUS.

Pruebas: Vitest en cada paquete TS (incluye `fast-check`), Playwright e2e de la portada, pytest + Hypothesis en cada paquete Python, ruff y pyright estricto, ESLint con reglas tipadas, Prettier.

Riesgos: (1) TypeScript 7 rompe typescript-eslint → se usa TS 6.0.3 (ADR 0003). (2) Los archivos anuales de ATUS no están en la URL histórica; la pestaña "Datos abiertos" del INEGI se renderiza con JavaScript → se localizaron con Chromium headless y la API de descarga masiva. (3) RAM: no correr `next dev` y pytest con Hypothesis pesado a la vez.

### Hecho

- Esqueleto completo del monorepo (PLAN §3.2) con primeros módulos reales y sus pruebas:
  - `packages/solver-ts/src/units.ts` ↔ `solver/croquis_solver/units.py` (primer par de paridad).
  - `packages/viewer/src/quality.ts` (niveles de calidad con histéresis, PLAN §7.8).
  - `packages/croquis-2d/src/geometry.ts` (vectores 2D y caja orientada).
  - `apps/web/src/components/legend.tsx` (leyenda obligatoria de PLAN §10) con prueba unitaria y e2e.
  - `services/api` con `/health` y configuración por entorno (tope de gasto y límite de peticiones, PLAN §16.4).
  - `extraction/croquis_extraction/hashing.py` (hash estable del relato para la leyenda).
  - `eval/croquis_eval/results.py` (escritura uniforme de resultados con commit, fecha y semilla).
- **Ingesta de INEGI ATUS 1997–2025** (`data/croquis_data/atus.py`): descarga con verificación de tamaño y SHA-256, agregación anual con polars en streaming (un año a la vez), exclusión de "Certificado cero", compatibilidad con nombres de columna antiguos. Salidas: `data/processed/atus/*.csv` (12 tablas, ≈125 KB) y `eval/results/atus_summary.json`.
- `.github/workflows/ci.yml` con tres trabajos: web (format, lint, tipos, pruebas, build), e2e (Playwright) y python (ruff, pyright, pytest) en Ubuntu y Windows. Dependabot semanal (npm, uv) y mensual (actions).
- ADR 0001 (stack con versiones), 0002 (decisiones abiertas §16), 0003 (TypeScript 6 vs 7).
- README con la sección "Problema" alimentada por `eval/results/atus_summary.json`; `data/SOURCES.md` con la fila de ATUS.

### Evidencia (local, Windows, 2026-10-10)

| Comando                                               | Resultado                                                                                             |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `pnpm lint`                                           | 5 paquetes sin errores (ESLint 10 + typescript-eslint tipado; eslint-config-next)                     |
| `pnpm typecheck`                                      | `next typegen && tsc --noEmit` en web y `tsc` en 4 paquetes: 0 errores                                |
| `pnpm test`                                           | Vitest: web 3, croquis-2d 2, scene-schema 3, solver-ts 3 (fast-check), viewer 4 → 15 pruebas en verde |
| `pnpm --filter @croquis/web build`                    | Next.js 16.4 (Turbopack) compila; 2 rutas estáticas                                                   |
| `pnpm --filter @croquis/web test:e2e`                 | Playwright 1 prueba en verde contra `next build && next start`                                        |
| `uv run ruff check . && uv run ruff format --check .` | All checks passed; 32 archivos formateados                                                            |
| `uv run pyright`                                      | 0 errors (modo strict)                                                                                |
| `uv run pytest`                                       | 16 pruebas en verde (Hypothesis incluida)                                                             |
| `uv run croquis-data atus process`                    | 29 años en 2 min 54 s; p. ej. `2025: 380391 accidentes, 4571 muertos`                                 |

Cifras medidas (de `eval/results/atus_summary.json`): 2025 = 380,391 accidentes, 4,571 fallecidos en el lugar, 86,956 heridos; 2024 = 374,949 / 4,656 / 85,980. Estado de México primer lugar en fallecidos (460). Colisiones con motocicleta +10.73 % y volcaduras +15.26 % respecto a 2024. Peatones fallecidos **bajaron** 13.87 % (901 → 776) y pasajeros subieron 3.29 % (972 → 1,004): el PLAN §1 decía que ambos subieron; el README reporta lo que dice el archivo. 2021 = 340,415, idéntico a la cifra del plan.

### Pendientes registrados

- Instalar Blender y FFmpeg cuando empiece F3 (pipeline de assets) y F9 (video).
- `turbo` no se adoptó en F0 (pnpm `-r` basta); reconsiderar si el CI pasa de ~10 min.
- La advertencia de peers de pnpm (eslint-plugin-import/jsx-a11y/react declaran eslint ≤ 9 aunque funcionan con 10) se vigila; si rompe, bajar `apps/web` a ESLint 9 con nota en ADR 0001.
- Prettier reformateó `CLAUDE.md` y `PLAN.md` una vez (solo espacios y alineación de tablas); ambos quedaron en `.prettierignore` para no volver a tocarlos.

### Decisiones

- Repositorio remoto: `renecano/Crash_reconstruction_visualization_system`. `main` nace con un commit raíz vacío para que la primera fase también entre por PR con CI.
- Cache Components de Next.js desactivado al crear la app (`--no-cache-components`): el producto es mayormente cliente (visor 3D); se puede activar después sin cambiar la estructura.
- Python 3.14 (y no 3.12 como decía PLAN §3.1): versión estable vigente con ruedas `cp314` para numpy, scipy, pydantic-core, pyarrow, pandas y polars en Windows (verificado en PyPI el 2026-10-10).
- `pytest --import-mode=importlib` y carpetas `tests/` sin `__init__.py` para que cinco paquetes convivan en un solo `pytest`.
- Las dimensiones `SEXO`, `ALIENTO`, `CINTURON` y `CAUSAACCI` de ATUS no se agregan (describen al "presunto responsable"; PLAN §10).

### Resumen para René (F0)

- **Qué quedó:** el repo completo con CI, los primeros módulos con pruebas y la ingesta real de ATUS con cifras verificables.
- **Cómo probarlo:** `pnpm install && uv sync --all-packages --all-groups`, luego `pnpm dev` (web), `uv run pytest`, `pnpm test`. Para regenerar las cifras: `uv run croquis-data atus download`, `uv run croquis-data atus process`, `uv run croquis-eval atus-summary`.
- **Qué necesito de ti:** nada para seguir a F1–F5. Para F6 la `ANTHROPIC_API_KEY`; para F11 credenciales de AWS/Vercel y las 5 personas de E9. Y confirmar el remoto de GitHub si no es el que asumí.

## F1 — Contrato y croquis

### Plan

Archivos: `packages/scene-schema/escena.schema.json` + generadores (`scripts/generate.ts` → Zod; `croquis_scene_schema_codegen` → Pydantic), 10 fixtures con relato, validador semántico en TS y Python, módulo de migraciones, tabla de clases de vehículo con fuentes, `packages/croquis-2d` (layout, ediciones puras, componente SVG), página `/croquis` y e2e.

Pruebas: Ajv ↔ Zod bajo mutaciones (fast-check), casos inválidos compartidos, casos semánticos compartidos (paridad TS ↔ Python), propiedad "editar y volver al JSON no pierde datos", pruebas de componente con Testing Library, Playwright sobre `/croquis`, generadores y tabla verificados en CI.

Riesgos: (1) `json-schema-to-zod` no resuelve `$ref` → generador propio (ADR 0004). (2) Las fichas técnicas de fabricantes son irregulares (autobuses sin tara, tractocamiones sin dimensiones) → rangos de respaldo marcados `supuesto`. (3) jsdom no implementa `getScreenCTM` → el editor convierte coordenadas con `getBoundingClientRect` + viewBox para poder probarse.

### Hecho

- **Contrato v1** (`escena.schema.json`, draft 2020-12, 48 definiciones): meta (semilla, hash del relato), lugar (vía, carriles, superficie, fricción, dispositivos con fases de semáforo, ubicación real), entorno (clima, iluminación, objetos con diámetro de tronco), vehículos (clase, color, masa y dimensiones con rango, maniobra, velocidad, frenado, poses), personas (sin nombres; rol, asiento, cinturón, casco, postura), eventos (CDC SAE J224 y PDOF), daños declarados, evidencias físicas. Todo escalar envuelto con `fuente`/`confianza`/`evidencia`.
- **Generación**: Zod (`src/generated/escena.zod.ts`, 628 líneas) y Pydantic (`croquis_scene_schema/generated.py`, 1000 líneas); `generate:check` y `--check` en CI.
- **10 escenas canónicas** con relato sintético y 100 % de evidencias con offsets reales (`scripts/fix_offsets.py`); validan con Ajv, Zod, jsonschema y Pydantic; ida y vuelta sin pérdida en ambos lados.
- **Validador semántico** (`check.ts` / `check.py`): E001–E015 y W001–W003 (ids, referencias, evidencia, rangos declarados, masa/dimensiones por clase, velocidad implausible, superposición con SAT, roles/ocupantes, orden y actores de eventos); 18 casos compartidos de paridad; mensajes sin culpa.
- **Tabla de clases** `vehicle_classes.json` generada desde 47 fichas técnicas (`data/vehicles/models_raw.json`, 43 oficiales), con `origen` por campo y respaldos `supuesto` documentados; `croquis-data vehicles build --check` en CI.
- **Migraciones** (`migrate.ts` / `migrate.py`): motor encadenado con fixture 0.9.0 compartido; registro vacío mientras solo exista 1.0.0.
- **Croquis 2D** (`@croquis/croquis-2d`): plantillas de vía por `tipo_via` (recta, curva, X, T, glorieta, incorporación, retorno, estacionamiento, carretera, autopista), vehículos a escala real, personas, objetos, dispositivos, evidencias y puntos de impacto; arrastre y giro; cada edición marca `fuente: usuario`, `confianza: 1`.
- **Web** `/croquis`: selector de escena, editor, JSON bidireccional ("Aplicar JSON" valida contra el contrato), descarga, lista de problemas, leyenda ilustrativa con semilla.
- Docs: ADR 0004, `data/SOURCES.md` (fichas), `docs/data.md`, `docs/physics.md` (rangos de plausibilidad), README.

### Evidencia (local, Windows, 2026-10-10)

| Comando                                                                                                                                            | Resultado                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `pnpm test`                                                                                                                                        | scene-schema 113, croquis-2d 34, web 3, solver-ts 3, viewer 4 → **157 pruebas** en verde                                     |
| `uv run pytest`                                                                                                                                    | **48 pruebas** en verde (incluye paridad semántica, codegen y tabla al día)                                                  |
| `pnpm lint` / `pnpm typecheck`                                                                                                                     | 5 paquetes sin errores                                                                                                       |
| `uv run ruff check . && uv run ruff format --check . && uv run pyright`                                                                            | limpio (pyright strict)                                                                                                      |
| `pnpm --filter @croquis/web test:e2e`                                                                                                              | 3 pruebas Playwright en verde (portada + 2 de `/croquis`: arrastre sin pérdida de datos; JSON a mano y errores del contrato) |
| `pnpm --filter @croquis/scene-schema generate:check`, `uv run croquis-scene-schema-generate --check`, `uv run croquis-data vehicles build --check` | al día                                                                                                                       |
| `pnpm --filter @croquis/web build`                                                                                                                 | rutas `/`, `/croquis` estáticas                                                                                              |

Criterio de aceptación F1 (PLAN §13): las 10 escenas validan en ambos lados ✔; editar en el croquis y volver al JSON no pierde datos ✔ (prueba de propiedad con 40 secuencias aleatorias por escena + e2e).

### Pendientes registrados

- Normalización completa de unidades a SI (`normalizar(spec)`) se implementa con el solver en F2 (hoy `check` convierte localmente).
- Snapshots visuales del croquis: se harán junto con los del visor 3D en F3 (misma infraestructura de Playwright).
- Exportar el croquis como SVG/PNG/PDF tipo parte de tránsito (PLAN §7.7) queda para F9 con el resto de exportaciones.
- Clases con rangos `supuesto` (autobús, tractocamión, bicicleta, scooter): buscar fichas con tara/dimensiones cuando aparezcan; el formato ya lo soporta.
- La tabla de clases usa márgenes fijos (masa ×0.75/×1.35 o PBV; dimensiones ×0.9/×1.1); revisar cuando E2/E3 den datos reales de masas de prueba.

### Decisiones

- Ver ADR 0004 (sin `allOf`, generador Zod propio, procedencia compartida en compuestos, tabla de clases generada, migraciones).
- `check` recibe la tabla por parámetro y usa `vehicle_classes.json` por defecto; `{}` la desactiva (pruebas de paridad usan una tabla pequeña explícita).
- Los campos `SEXO`, `ALIENTO`, `CINTURON` del "presunto responsable" de ATUS y cualquier noción de culpa quedan fuera del contrato y de los mensajes.

### Resumen para René (F1)

- **Qué quedó:** el contrato completo con tipos generados en los dos lenguajes, diez escenas listas para la demo, un validador que explica en lenguaje llano qué no cuadra, y el croquis editable en `/croquis` sincronizado con el JSON.
- **Cómo probarlo:** `pnpm dev` y abre http://localhost:3000/croquis; cambia de escena, arrastra el vehículo A y mira cómo cambia el JSON (y cómo la posición queda marcada como tuya); pega un JSON roto y verás los errores del contrato. Pruebas: `pnpm test`, `uv run pytest`, `pnpm --filter @croquis/web test:e2e`.
- **Qué necesito de ti:** nada para F2. Sigue pendiente lo de la lista de bloqueados (llave de API para F6, AWS/Vercel y personas para F11).

## F2 — Solver de referencia

### Plan

Archivos: `solver/croquis_solver/{models,impact,crash3,friction,preimpact,postimpact,fixed_object,pedestrian,stiffness,reconstruct}.py`, `data/friction.json`, cliente de la Vehicle Crash Test Database de NHTSA (`data/croquis_data/nhtsa_ctd.py`), E2 (`eval/croquis_eval/e2_barrier.py`), `docs/physics.md`, ADR 0005.

Pruebas: propiedades con Hypothesis (conservación de momento lineal y angular, energía no creciente, simetría), casos con solución cerrada (choque central, barrera, derrape, CRASH3 uniforme, cotas de Searle), reconstrucción de las 10 escenas con determinismo bit a bit, E2 con CSV sintético y reproducción byte a byte de la tabla de rigidez.

Riesgos: (1) restitución de Newton + Coulomb puede ganar energía (paradoja de Kane) → candidatos que nunca la ganan. (2) La API de NHTSA es lenta y devuelve 404 con `sortBy` → descarga reanudable por prueba, sin ordenar. (3) Sin pruebas de barrera rígida para lateral y trasera → respaldo marcado `supuesto`.

### Hecho

- Módulos 6.1.1 (pre-impacto), 6.1.2 (impacto por impulso), 6.1.3 (CRASH3), 6.1.4 (objetos fijos), 6.1.5 (post-impacto 3 GDL) y 6.1.7 (Searle, Wood, zonas de contacto) con ecuaciones y referencias en `docs/physics.md`.
- Orquestador `reconstruct(spec)` → `Reconstruction` (trayectorias, ΔV, PDOF, perfiles de daño, proyección de peatón, eventos y banderas) para las 10 escenas canónicas.
- Descarga completa de las pruebas vehículo contra barrera de NHTSA (3388 pruebas, 0 fallidas) y E2 con dejar-uno-fuera por clase. La tabla `solver/croquis_solver/data/stiffness_classes.json` sale de E2.
- `data/SOURCES.md` (NHTSA y derivados), `docs/data.md` (filtros y límites de E2), README con resultados medidos, ADR 0005.

### Evidencia (local, Windows, 2026-10-13)

| Comando                                                                 | Resultado                                                               |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `uv run pytest`                                                         | **195 pruebas** en verde (solver 73, eval y data 17, resto de paquetes) |
| `uv run ruff check . && uv run ruff format --check . && uv run pyright` | limpio (pyright strict)                                                 |
| `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test`         | limpio; 157 pruebas TS en verde                                         |
| `uv run croquis-data nhtsa download --workers 4`                        | `listadas 3388, nuevas 3388, en caché 0, fallidas 0`                    |
| `uv run croquis-eval e2-barrier`                                        | 1316 pruebas usadas de 3388; salida en `eval/results/e2_barrier.json`   |

E2 (de `eval/results/e2_barrier.json`), error absoluto medio dejando una prueba fuera:

| Clase           | Pruebas | A (kgf/cm) | B (kgf/cm²) | Error velocidad (km/h) | Recta global (km/h) |
| --------------- | ------: | ---------: | ----------: | ---------------------: | ------------------: |
| camion_unitario |       5 |      82.73 |       12.09 |                  10.55 |                9.22 |
| hatchback       |      93 |      75.66 |       12.33 |                   8.69 |                 9.9 |
| pickup          |     158 |      89.45 |       12.09 |                   8.76 |               10.14 |
| sedan_compacto  |     155 |      65.14 |        9.89 |                   7.94 |                8.28 |
| sedan_mediano   |     386 |      75.25 |       11.48 |                   7.77 |                8.51 |
| suv_compacta    |     248 |       85.7 |       13.92 |                   8.37 |                9.71 |
| suv_grande      |     201 |      91.11 |       13.12 |                    8.2 |                9.27 |
| van             |      70 |      82.05 |       11.59 |                   6.63 |                6.71 |

Global: **8.1 km/h** contra 9.03 km/h de la recta global y 27.74 km/h de la regla de Emori. En aplastamiento: 75.4 mm contra 74.4 mm (sin mejora).

Criterio de aceptación F2 (PLAN §13): conservación < 1e-9 ✔ (Hypothesis, 400 configuraciones); E2 con error reportado contra la línea base ✔.

### Pendientes registrados

- Rigidez lateral y trasera medida: buscar pruebas de barrera deformable móvil o coeficientes publicados (hoy `supuesto`).
- E2 no mejora la predicción de aplastamiento frente a la recta global; revisar en F7 si un b0 por clase o la forma del perfil reducen el error.
- Usar el tiempo de percepción-reacción para ubicar el inicio de frenado cuando el relato no lo da (hoy 0.6 s fijos con bandera); entra con la inversión de F7.
- Inercia de guiñada medida por clase (hoy placa rectangular).
- Port TS del solver y paridad (E7): F9, como marca PLAN §13.

### Decisiones

- Ver ADR 0005 (Python con `math` para facilitar el port, candidatos anti-Kane, t = 0 en el impacto, arrastre post-impacto 0.35 μ, tabla de rigidez generada y verificada).
- E2 acepta `LOAD CELL BARRIER` además de `FLAT BARRIER`: ambas son barreras planas rígidas (la primera con celdas de carga). Con ambas quedan 1316 pruebas; los descartes por criterio están en `conteos`.

### Resumen para René (F2)

- **Qué quedó:** el solver físico que convierte una escena en trayectorias, daños y tiempos, y la primera evidencia medida: con rigidez por clase sacada de pruebas reales de NHTSA, la velocidad de impacto se estima con 8.1 km/h de error medio.
- **Cómo probarlo:** `uv run pytest solver` y `uv run croquis-eval e2-barrier`. Para regenerar todo desde cero: `uv run croquis-data nhtsa download` y `uv run croquis-data nhtsa process`.
- **Qué necesito de ti:** nada para F3–F5.

## F3 — Visor base

### Plan

Archivos: contrato del resultado (`packages/scene-schema/resultado.schema.json`, Zod generado, resultados versionados de las 10 escenas), `packages/viewer` (módulos puros: geometría de vía, vehículos procedurales, maniquí, muestreo, línea de tiempo, reloj, sol, cámaras, grafo de escena, elección de backend; componente React Three Fiber), página `/visor`, e2e y capturas visuales, E6 (`eval/e6_performance.mjs`), ADR 0006.

Pruebas: unitarias y de propiedades del visor sin GPU (el grafo de escena se prueba en Node), componentes de interfaz con Testing Library, Playwright sobre las 10 escenas, capturas visuales en Linux, E6 en la laptop de referencia.

Riesgos: (1) el visor mostraría choques sin sentido si el solver no coloca bien los vehículos → se corrigió el contacto (zonas CDC) y la geometría de los fixtures. (2) WebGPU en GPU integrada → se mide y se elige backend. (3) Capturas visuales que difieren entre sistemas → se generan y comparan en Linux.

### Hecho

- **Correcciones del solver que el visor dejó a la vista:** el punto de contacto de cada vehículo (zona CDC) llega al impacto, ya no su centro de masa (antes los autos se encimaban y el choque no generaba giro); vueltas de 90° con recta posterior; seguimiento de carril en curva y glorieta; desvío inferido marcado como bandera; superficies planas con la normal de la superficie; **signo del término de altura de Searle** (D − μh, como Wood); trayectorias de peatones coherentes con Searle; rejilla alineada a t = 0.
- **Modelo de vía compartido** solver ↔ croquis ↔ visor (curva con centro en (0, −R), glorieta con borde por el origen); fixtures corregidos para que cada vehículo arranque en su carril y los objetos queden fuera de la calzada; los accesos de la glorieta del croquis ya conectan con el anillo.
- **Contrato del resultado** con Zod generado, validación en Python y TS, equivalencia Ajv↔Zod con mutaciones y resultados versionados verificados en CI con tolerancia numérica (Linux y Windows coinciden).
- **Visor 3D** `/visor`: vía, banquetas, rayas y pasos peatonales; vehículos genéricos de 14 clases con dimensiones reales y piezas nombradas; maniquí neutro; objetos y dispositivos básicos; evidencias declaradas; sol por fecha, hora y lugar; cielo físico horneado; cámaras libre, cenital, del conductor y cinematográfica; línea de tiempo con cámara lenta, cuadro por cuadro y marcadores; tabla de resultados con fuentes; leyenda ilustrativa sobre el lienzo; calidad y backend automáticos por medición; modo pantalla completa y bucle por URL.

### Evidencia (local, Windows, 2026-10-13)

| Comando                                     | Resultado                                                                                       |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `uv run pytest`                             | **244 pruebas** en verde                                                                        |
| `pnpm test`                                 | **273 pruebas** en verde (visor 102)                                                            |
| `pnpm --filter @croquis/web test:e2e`       | 16 pruebas en verde en Windows; en CI (Linux) corren las 26, incluidas las 10 capturas visuales |
| `uv run croquis-solver reconstruct --check` | resultados al día (también en CI Ubuntu y Windows)                                              |
| `node eval/e6_performance.mjs`              | `eval/results/e6_performance.json`                                                              |

E6 (de `eval/results/e6_performance.json`; Intel(R) Core(TM) i5-10210U CPU @ 1.60GHz, 7.8 GB, GPU ANGLE (Intel, Intel(R) UHD Graphics (0x00009B41) Direct3D11 vs_5_0 ps_5_0, D3D11)), 1920×1080 a pantalla completa, cámara en movimiento, sin tope de vsync:

| Backend | Calidad | fps mínimo entre escenas | fps mediana | Escena más lenta | Carga inicial máx. (MB) |
| ------- | ------- | -----------------------: | ----------: | ---------------- | ----------------------: |
| WebGPU  | baja    |                    145.3 |       197.8 | glorieta         |                    0.77 |
| WebGPU  | media   |                     61.9 |        81.3 | glorieta         |                    0.77 |
| WebGPU  | alta    |                     28.3 |          35 | glorieta         |                    0.77 |
| WebGL 2 | baja    |                    211.4 |       324.5 | motociclista     |                    0.77 |
| WebGL 2 | media   |                     76.4 |        85.6 | frontal_curva    |                    0.77 |
| WebGL 2 | alta    |                     36.2 |        43.8 | peaton_cruce     |                    0.77 |

Presupuesto §7.8 con el backend que elige el modo automático en esta laptop (media: webgpu, alta: webgl; verificación en el visor a pantalla completa: «WebGPU · elegido por medición (WebGPU 108 fps)»): media ≥ 60 fps → ✔; alta ≥ 30 fps → ✔; carga inicial ≤ 8 MB → ✔.

Criterio de aceptación F3 (PLAN §13): las 10 escenas se ven ✔ (e2e); capturas visuales ✔ (10 referencias en Linux, comparadas en CI); E6 dentro de presupuesto ✔.

### Pendientes registrados

- Volcadura, ragdoll de peatones y ocupantes visibles: F5 (hoy el vehículo de la volcadura derrapa sin volcar y el maniquí no se articula).
- Texturas PBR (Poly Haven) para asfalto y pasto, alumbrado y faros con luz real, fases de semáforo: F8.
- Pipeline de Blender (§7.2) para assets de entorno o mallas más densas si F4 lo necesita; hoy los vehículos son procedurales (ADR 0006).
- El backend WebGPU de three.js rinde menos que WebGL 2 en Intel UHD; en calidad media WebGPU apenas pasa los 60 fps en la glorieta (margen estrecho; si una sesión mide menos, el modo automático cambia a WebGL 2). Revisar en cada actualización de three.js con E6.
- R3F 9 usa `THREE.Clock` (aviso de obsolescencia en consola); se va con la próxima versión de R3F.

### Decisiones

- Ver ADR 0006. Destacan: contrato del resultado separado del de entrada, modelo de vía compartido sin cambiar el contrato, vehículos procedurales, `WebGPURenderer` con elección de backend por medición, grafo de escena probado sin GPU, capturas generadas en Linux por CI.

### Resumen para René (F3)

- **Qué quedó:** las diez escenas se ven en 3D en `/visor`, con línea de tiempo, cámaras y la tabla de resultados; el solver ahora coloca bien el contacto entre vehículos y la geometría de las escenas es coherente con cada relato.
- **Cómo probarlo:** `pnpm dev` y abre http://localhost:3000/visor; cambia de escena y de cámara, reproduce en cámara lenta y salta a los eventos. Para medir el rendimiento: `pnpm --filter @croquis/web build` y `node eval/e6_performance.mjs`.
- **Qué necesito de ti:** nada para F4–F5.

## F4 — Daño

### Plan

Archivos: `dano.centro_m` en el resultado (esquema 1.1.0), carrocerías densas por secciones (`loft.ts`), campo de deformación y medición del perfil (`damage.ts`), materiales de daño en TSL (`damage-material.ts`), rig de daño por vehículo (`damage-rig.ts`), bolsas de aire (`airbag.ts`), marcas en el piso (`ground-marks.ts`), restos con Rapier (`debris.ts`, `debris-scene.ts`), cámara de acercamiento al daño, panel con bolsas de aire, capturas de daño, ADR 0007.

Pruebas: perfil C1–C6 medido sobre la malla deformada contra el del solver en las 10 escenas; propiedad de compresión sin pliegues; umbrales del IIHS; reglas de faros, parabrisas y bolsas en escenas reales; marcas por tiempo; horneado de Rapier reproducible; capturas de daño por escena en Linux.

Riesgos: (1) mallas sin vértices interiores → loft denso. (2) convención de C1 → fijada en el esquema y probada con un perfil asimétrico. (3) costo del daño en GPU integrada → E6 repetido.

### Hecho

- **Deformación plástica** desde el perfil del solver, horneada como morph target y animada en los 0.12 s de contacto; llantas que se recorren si el aplastamiento las alcanza.
- **Superficie** en TSL: transferencia de pintura en vetas, rayones con metal expuesto y abolladuras finas.
- **Vidrios:** parabrisas agrietado en telaraña (cabeza del peatón o frente aplastado ≥ 0.3 m), vidrios laterales que estallan, faros rotos con astillas.
- **Piezas desprendidas y restos** con Rapier determinista horneado (defensas, espejos, plásticos en el punto de impacto).
- **Bolsas de aire** con umbrales del IIHS (ΔV como sustituto de la velocidad equivalente contra barrera), visibles en la escena y explicadas en el panel.
- **Marcas en el piso** desde las trayectorias: frenado sin ABS, derrape y guiñada después del impacto, charcos de radiador.
- **Cámara** «Acercamiento al daño» y noches legibles (luz ambiental de alumbrado o de luna).

### Evidencia (local, Windows, 2026-10-13)

| Comando                               | Resultado                                                                                                        |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `uv run pytest`                       | **244 pruebas** en verde                                                                                         |
| `pnpm test`                           | **311 pruebas** en verde (visor 139)                                                                             |
| `pnpm --filter @croquis/web test:e2e` | 16 pruebas en verde en Windows; en CI (Linux) corren las 36, incluidas 20 capturas (10 del impacto y 10 de daño) |
| `node eval/e6_performance.mjs`        | `eval/results/e6_performance.json` (con daño)                                                                    |

Prueba numérica de F4: en las 10 escenas, el perfil medido sobre la malla de cada vehículo dañado coincide con el C1–C6 del solver dentro de 2 cm o 6 % (motos y bicis excluidas: su deformación es ilustrativa).

E6 con daño (`eval/results/e6_performance.json`, mejor de 2 corridas por configuración, 1920×1080, cámara en movimiento, sin tope de vsync):

| Backend | Calidad | fps mínimo entre escenas | fps mediana | Escena más lenta     |
| ------- | ------- | -----------------------: | ----------: | -------------------- |
| WebGPU  | baja    |                     92.5 |       147.4 | lateral_interseccion |
| WebGPU  | media   |                     39.2 |        66.4 | frontal_curva        |
| WebGPU  | alta    |                     24.1 |        30.1 | glorieta             |
| WebGL 2 | baja    |                    174.2 |       242.8 | glorieta             |
| WebGL 2 | media   |                     69.4 |        79.2 | peaton_cruce         |
| WebGL 2 | alta    |                       33 |        42.6 | glorieta             |

Con la política automática por escena (WebGPU si alcanza 60 fps; si no, el más rápido): calidad media **64.4 fps** mínimo (WebGL 2 y WebGPU; escena más lenta lateral_interseccion); alta **33 fps** (WebGL 2); carga inicial máxima **2.36 MB** (incluye el WASM de Rapier). Presupuesto: media ≥ 60 ✔, alta ≥ 30 ✔, ≤ 8 MB ✔.

Criterio de aceptación F4 (PLAN §13): capturas de daño por escena ✔; perfil C1–C6 del visor coincide con el del solver (prueba numérica sobre la malla) ✔.

### Pendientes registrados

- Calibrar las reglas ilustrativas (faros, parabrisas, piezas, vidrios, bolsas) con E5 contra autos reales en F10 (ADR 0018).
- Colisiones de restos con banquetas elevadas (hoy el piso de colisión es plano).
- Deformación de motos y bicis con su propio modelo (hoy ilustrativa) cuando el solver tenga rigideces para dos ruedas.
- Fluidos distintos del radiador y marcas de arrastre de volcadura: F5 (volcadura).

### Decisiones

- Ver ADR 0007: deformación en CPU horneada como morph target (probada numéricamente, exportable a glTF) y efectos de superficie en TSL; reglas ilustrativas declaradas; umbrales de bolsas del IIHS; restos con Rapier determinista horneado.

### Resumen para René (F4)

- **Qué quedó:** cada choque deja el daño que calculó el solver: carrocería hundida con la forma y la profundidad del perfil C1–C6, pintura transferida, vidrios rotos, piezas en el piso, bolsas de aire y marcas.
- **Cómo probarlo:** `pnpm dev`, abre http://localhost:3000/visor, elige «Acercamiento al daño» y recorre la línea de tiempo alrededor de 0 en cámara lenta.
- **Qué necesito de ti:** nada para F5.

## F5 — Personas y visibilidad

Criterio de aceptación (PLAN §13): proyección del ragdoll dentro de los límites de Searle en ≥ 95 % de corridas con semilla; E4 corrido; análisis de visibilidad con prueba en la escena del árbol.

### Plan (orden de trabajo)

1. **Solver, peatón y jinete (6.1.7).** Banda de distancias de Searle para una velocidad y un rango de fricción; proyección de motociclistas y ciclistas en choques vehículo–vehículo (hoy solo se proyecta al peatón).
2. **Solver, ocupantes (6.1.8).** Cinemática relativa al habitáculo con y sin cinturón: pulso de choque desde ΔV y aplastamiento, desplazamiento hacia el punto de impacto y zona de contacto probable. Sin predicción de lesiones (§10, §16.2).
3. **Solver, visibilidad (6.1.9).** Línea de vista 2.5D desde el ojo de cada conductor (alturas AASHTO) hacia cada actor en el tiempo. Oclusores: árboles (tronco y copa), postes, muros, vehículos estacionados y en movimiento. Límites: noche (alcance y cono de faros, alumbrado), lluvia o niebla (`entorno.visibilidad`). Responde desde cuándo y a qué distancia se podía ver.
4. **Solver, volcadura (6.1.6).** Criterio de inicio por velocidad lateral contra la velocidad crítica de deslizamiento (SSF); la secuencia 3D va en Rapier en el visor, etiquetada como ilustrativa.
5. **Contrato del resultado 1.2.0.** `personas[].ocupante`, proyección de jinetes, `visibilidad` y `vehiculos[].volcadura`; regenerar los fixtures.
6. **Cuerpos.** Pipeline en Python sobre la malla base, los targets y el rig de MakeHuman (CC0, `LICENSE.ASSETS.md` del repositorio oficial): variantes por edad y sexo, complexión como _morph target_, esqueleto reducido para animar y para el ragdoll, glTF cuantizado. Ropa neutra por regiones, sin anatomía.
7. **Visor.** Animaciones de caminar, estar de pie, manejar y montar; ragdoll Rapier con límites articulares, calibrado contra la banda de Searle (horneado con semilla); ocupantes con su movimiento y marcadores neutros de contacto; volcadura en Rapier; cámara de conductor con la visibilidad sobrepuesta; panel de visibilidad y ocupantes.
8. **Evaluaciones.** E4 (proyección de peatón contra datos publicados accesibles; alternativa: Searle sola), tasa de éxito del ragdoll con semillas y E6 de nuevo con personas.
9. **Pruebas.** Hypothesis para las propiedades de ocupantes y visibilidad, prueba de visibilidad en `objeto_fijo_arbol`, `peaton_cruce` (camión estacionado) y casos sintéticos, pruebas del ragdoll y capturas visuales nuevas.

Riesgos: rendimiento con mallas con piel en GPU integrada (se mide con E6; hay LOD si hace falta); datos públicos de E4 escasos (se documenta cuál se usó y su licencia).

### Qué se hizo (F5)

- **Solver (Python, referencia):**
  - **Jinetes:** proyección de motociclistas y ciclistas en choques vehículo–vehículo (fase `montado` y luego Searle).
  - **Banda de Searle** (`searle_distance_band`, forma cerrada convexa en μ).
  - **Ocupantes** (`occupant.py`): pulso senoidal desde ΔV y aplastamiento; espacio de vuelo de Michie sin cinturón; holgura más resorte con cinturón; zona y velocidad relativa de contacto; dos variantes si no se declara el cinturón.
  - **Visibilidad** (`visibility.py`): línea de vista 2.5D desde alturas de ojo AASHTO; oclusores exactos; noche (faros) y clima.
  - **Volcadura** (`rollover.py`): velocidad crítica de deslizamiento con bandera de consistencia.
  - **Objetos del entorno** (`scene_objects.py`): geometría compartida con el visor.
  - **Otros:** vía 0.84 × ancho, igual que el visor. Resultado **1.2.0**.
- **Cuerpos** (`assets/pipeline`, CC0 de MakeHuman):
  - **Descarga:** commit fijo con candado SHA-256.
  - **Forma:** _macro targets_ con el algoritmo de MakeHuman; sexo neutro y etnias a 1/3.
  - **Salida:** tres variantes por edad (762 KB cada una), complexión como _morph target_ y rig reducido a 16 segmentos.
  - **Reproducibilidad:** CI descarga los insumos y reconstruye byte a byte.
- **Visor:**
  - **Animación:** posturas por direcciones de segmento; marcha con curvas de Winter.
  - **Ragdoll:** Rapier con límites AAOS aplicados por el módulo, calibrado contra la banda de Searle y sin volver a chocar con los vehículos de su propio evento.
  - **Ocupantes:** en su asiento, con el desplazamiento del solver y aros neutros de contacto.
  - **Volcadura:** ilustrativa en Rapier.
  - **Cámaras:** "Seguir a la persona", y la del conductor con líneas de vista y aros verde o naranja.
  - **Panel:** personas y visibilidad en lenguaje neutro.
- **Rendimiento:** E6 mostró que el visor está limitado por la CPU por objeto dibujado. Para devolver el margen:
  - los ocupantes no proyectan sombra;
  - rines, faros, calaveras y vidrios salen del pase de sombras;
  - cada rueda es una malla y los aros son una sola `InstancedMesh`;
  - las posturas se recalculan solo cuando cambian.
- **Port TS:** `packages/solver-ts/src/pedestrian.ts` (Searle y banda) con paridad probada contra los resultados del solver.
- **Fixtures corregidos con su relato:** el peatón de `peaton_cruce` sale de detrás del camión estacionado; la vegetación de `frontal_curva` pasa al interior de la curva.

### Evidencia y números medidos

- **Criterio del ragdoll** (`pnpm --filter @croquis/eval-js ragdoll` → `eval/results/ragdoll_searle.json`): 460 corridas con semilla (100 en escenas canónicas y 360 en el barrido de 20–70 km/h con tres cuerpos).
  - **Con calibración:** **100.0 %** dentro de la banda de Searle. Es casi por construcción, porque la calibración apunta al centro de la banda.
  - **Sin calibrar** (física sola, k = 1): **94.6 %**.
  - **Factor k:** mediana 0.9527 (rango 0.8574–1) y 2.14 horneados en promedio.
  - **Casos sin calibrar por debajo del 90 %:** adulto/30kmh (70 %), mayor/30kmh (50 %).
  - **Criterio de F5** (≥ 95 %): ✔.
- **E4** (`uv run croquis-eval e4-pedestrian` → `eval/results/e4_pedestrian.json`): 17 casos publicados en dominio.
  - **Velocidad desde la distancia:** error absoluto medio de Croquis **5.215 km/h** (sesgo +3.125), con su intervalo cubriendo **65 %** de los casos (ancho medio 12.685 km/h). Searle sola: 5.813 km/h, cobertura 24 % (ancho 5.831 km/h). Wood: 6.156 km/h.
  - **Por fuente:** IPTM 2.501 frente a 8.549 km/h; Eubanks y Haight 5.058 frente a 4.229; Randles 8.485 frente a 3.677. Croquis sobreestima en los casos reales de baja velocidad.
  - **Distancia desde la velocidad:** Croquis 2.543 m (banda que cubre 47 %), Searle sola 2.912 m; el ragdoll sin calibrar da 2.423 m.
  - **Factor de proyección:** 0.9; el óptimo de la muestra es 0.92 y reajustarlo da 6.5 km/h dejando uno fuera, así que se conserva.
- **Visibilidad en la escena del árbol** (criterio de F5): `test_visibilidad_en_la_escena_del_arbol`. El conductor de la pickup (ojo a 1.40 m) ve el árbol durante toda la aproximación, desde más de 50 m.
  - **Árbol que tapa:** con un segundo árbol frondoso entre ambos, lo tapa un tramo (`test_visibilidad_con_otro_arbol_que_tapa_el_del_impacto`).
  - **Camión estacionado:** en `peaton_cruce` tapa al peatón hasta 1.8 s antes del impacto (se ve a 21.6 m).
- **E6 con personas** (`eval/results/e6_performance.json`, mejor de 2 corridas, 1920×1080, cámara en movimiento, sin tope de vsync):

| Backend | Calidad | fps mínimo entre escenas | fps mediana | Escena más lenta |
| ------- | ------- | -----------------------: | ----------: | ---------------- |
| WebGPU  | baja    |                    102.5 |       118.3 | glorieta         |
| WebGPU  | media   |                     44.8 |        56.7 | frontal_curva    |
| WebGPU  | alta    |                     17.5 |        22.9 | nocturno_lluvia  |
| WebGL 2 | baja    |                    117.5 |       169.6 | nocturno_lluvia  |
| WebGL 2 | media   |                     61.4 |        69.5 | glorieta         |
| WebGL 2 | alta    |                     30.3 |        37.6 | glorieta         |

Con la política automática por escena: calidad media **61.4 fps** mínimo (escena más lenta objeto_fijo_arbol); alta **30.3 fps**; carga inicial máxima **3.1 MB** (incluye cuerpos y el WASM de Rapier). Presupuesto: media ≥ 60 ✔, alta ≥ 30 ✔, ≤ 8 MB ✔.

- **Pruebas:** pytest **286**, TS **336** (visor 157, web 11, solver-ts 7) y e2e **17** locales (las 20 capturas se generan en Linux por CI). Lint, tipos, Prettier y reproducibilidad de los cuerpos en verde.

### Dependencias y herramientas (F5)

- **Paquete Python `croquis-assets`** (`assets/pipeline`; NumPy y httpx, ya en el stack).
- **Paquete JS `@croquis/eval-js`** (`eval/js`; tsx del catálogo) para evaluaciones que usan el visor.
- **pypdf y PyMuPDF**, solo de forma efímera con `uv run --with`, para leer las tablas de los artículos de E4. No quedan en el proyecto.

### Decisiones (ver ADR 0008)

- Cuerpos de MakeHuman sin Blender (pipeline Python reproducible).
- Sin suponer sexo ni etnia.
- Ragdoll calibrado que ignora a los vehículos de su propio evento.
- Visibilidad calculada por el solver con geometría compartida con el visor.
- Volcadura como criterio físico en el solver y vueltas ilustrativas en el visor.

### Pendientes declarados

- **Visibilidad:** campo visual del conductor (pilares, espejos) y deslumbramiento.
- **Fase previa:** deslizamiento lateral, para que la volcadura de `volcadura` salga del criterio y no solo del relato.
- **Cinturón:** calibrar holgura y rigidez cuando haya datos accesibles de pruebas.
- **Volcadura 3D:** E5 no cubre volcaduras (ADR 0018). Validarla con casos de volcadura de CISS si traen medidas útiles; si no, queda como límite declarado.
- **E4:** sumar más casos publicados en cuanto haya conjuntos abiertos más grandes.
- **E6 con margen estrecho:** 61.4 fps en media y 30.3 en alta, contra 60 y 30; la laptop varía ±15 % según su temperatura. Siguientes optimizaciones sin bajar calidad, si una fase nueva lo empuja abajo: LOD de los cuerpos para ocupantes lejanos y fusión de más piezas fijas de los vehículos (el renderer está limitado por CPU por objeto).

### Resumen para René (F5)

Las personas ya son cuerpos articulados de MakeHuman (CC0, sin rasgos de sexo ni etnia, con ropa neutra):

- **Peatones:** caminan y salen proyectados con un ragdoll que cae dentro de los límites de Searle.
- **Ocupantes:** van en su asiento y se mueven en el impacto con aros azules neutros donde tocan el interior.
- **Conductores:** su cámara muestra qué podían ver y qué lo tapaba.
- **Volcadura:** se ve como secuencia ilustrativa.

Para probarlo:

1. Corre `pnpm dev` y abre `/visor?escena=peaton_cruce&camara=persona`; luego cambia a "Vista del conductor A" antes del impacto.
2. Revisa los paneles "Personas" y "Visibilidad".
3. Corre las evaluaciones: `uv run croquis-eval e4-pedestrian` y `pnpm --filter @croquis/eval-js ragdoll`.

No necesito nada nuevo de ti para F5. Lo bloqueado sigue en la tabla de arriba.

## F6 — Comprensión del relato

Criterio de aceptación (PLAN §13): E1 publicado con las tres alternativas (reglas, Haiku, Sonnet); fuga de PII medida; contrafactuales medidos.

### Plan (orden de trabajo)

1. **Glosario de español mexicano** versionado (`extraction/glosario.json`): expresión, variantes, significado y campo del contrato que afecta. Lo usan la línea base de reglas y el prompt.
2. **Redacción de PII local.** Referencia en Python y port TS con paridad, porque corre en el navegador antes de que el texto salga del dispositivo. Cubre nombres (diccionario con fuente), placas mexicanas, teléfonos, correos, CURP/RFC y direcciones con número.
3. **Relatos-MX.** Formato, herramientas y ≥ 300 relatos con su `EscenaSpec` de referencia, distribuidos como los tipos de ATUS:
   - **Relatos:** escritos a mano por el agente (marcados como sintéticos), con variaciones de registro (formal, coloquial, faltas de ortografía, desorden temporal) y contrafactuales de sexo, edad y tipo de vehículo.
   - **Partición y congelamiento:** división dev/test; el test se congela con hash antes de la primera evaluación.
4. **Línea base de reglas:** del relato redactado a una `EscenaSpec` parcial con evidencia literal.
5. **Verificador de evidencia:** todo campo con `fuente: relato` debe citar un fragmento literal; si no, baja a `supuesto`. Mide la tasa de alucinación de campo.
6. **Cliente de Claude:**
   - **Salida y modelos:** salida estructurada contra el esquema; modelo configurable (`claude-sonnet-5-5` por omisión; comparar con `claude-haiku-5-5`).
   - **Respuestas grabadas:** grabación y reproducción, que es lo que usa CI.
   - **Controles:** límite de gasto y medición de costo y latencia.
7. **Preguntas al usuario:**
   - **Contradicciones:** las banderas del solver se convierten en preguntas, no en acusaciones.
   - **Sensibilidad:** el solver muestrea con semilla los campos inciertos y estima cuánto reduce cada respuesta la varianza de la velocidad de impacto y las posiciones finales. Máximo 3 preguntas por ronda.
8. **E1:** F1 por campo, exactitud de categorías, error en numéricos, alucinación de campo, fuga de PII, cobertura de preguntas útiles, costo por 1 000 relatos, latencia p50/p95 y diferencia contrafactual. La línea base se mide ya; Haiku y Sonnet se graban cuando haya llave.
9. **Web:** página del relato con redacción en el navegador, extracción (reglas, o Claude si hay llave), preguntas y paso al croquis y al visor.

Riesgos: sin llave no hay columnas de Claude en E1 (queda bloqueado y documentado). Un benchmark escrito por el propio agente puede favorecer a la línea base de reglas: se mitiga con registros y estructuras variadas y declarándolo en las limitaciones.

### Qué se hizo (F6)

- **Relato en el dispositivo** (`packages/relato`, nuevo paquete `@croquis/relato`):
  - **Redactor y glosario en TypeScript:** port del redactor de datos personales y del glosario, que corren en el navegador antes de que el texto salga.
  - **Datos compartidos con Python:** patrones y pistas en `packages/relato/data/pii.json`. Se usa un subconjunto de regex que se comporta igual en `re.ASCII` y en `RegExp` sin `u`, y los espacios Unicode se normalizan uno a uno.
  - **Paridad:** `croquis-extraction golden build|check` escribe `fixtures/golden.json` (Relatos-MX completo más casos difíciles) y Vitest compara redacción, tramos y glosario en 517 textos.
  - **Cobertura del redactor:** nombres (diccionario de 491 nombres de DataMX, CC0, más pistas de contexto, minúsculas tras "se llama" y correferencia), placas, teléfonos (incluido 3-3-2-2), correos, CURP, RFC y números de domicilio. Los nombres de calles y lugares no se tocan.
- **Glosario de español mexicano** versionado (1.4.0): expresiones con su significado, el campo del contrato que afectan y la pregunta sugerida si son ambiguas ("camión" sin más, "camioneta", "se me cerró", "de noche"…).
- **Extracción:**
  - **Hechos:** representación de hechos con cita (`facts.py`) y constructor determinista de `EscenaSpec` (`spec_builder.py`): lo dicho va como `relato` con su cita literal; lo demás, como `supuesto` o `default`.
  - **Línea base de reglas** (`baseline.py`), ajustada solo con el dev.
  - **Verificador de evidencia** (`verify.py`).
  - **Cliente de Claude** (`claude_client.py`):
    - **Salida:** estructurada (`output_config.format`) sobre un esquema pequeño de hechos, que pasan por el mismo constructor (ADR 0009).
    - **Grabación:** grabación y reproducción por relato, hash del texto y huella del prompt.
    - **Gasto y respaldo:** tope de gasto diario y respaldo ante rechazos del servidor para Sonnet.
    - **Lotes:** `croquis-extraction claude record --split test` graba por lotes cuando haya llave.
- **Preguntas** (`questions.py`), máximo tres por ronda y sin culpa:
  - **Contradicciones:** salen de avisos estructurados que ahora emite el solver (`Reconstruction.avisos`, solo en Python; el resultado no cambia).
  - **Sensibilidad:** varía un campo a la vez con semilla y mide qué parte de la varianza de la velocidad al impacto y de la posición final explica.
  - **Ambigüedad:** sale de las expresiones ambiguas del glosario.
  - **Respuestas:** `apply_answers` las aplica como `fuente: usuario`.
- **Relatos-MX** (`data/relatos-mx`):
  - **Contenido:** 320 relatos sintéticos (160 dev, 160 test), distribuidos como los tipos de ATUS 2025 con mínimos para las categorías raras, en cinco registros, con 82 relatos con PII sintética y 197 variantes contrafactuales.
  - **Autoría y auditoría:** los lotes de test los escribieron agentes que no vieron la línea base, el glosario ni el redactor, y otros agentes los auditaron (52 correcciones) antes de congelar.
  - **Congelamiento:** el test está congelado sobre su contenido fuente (`test.lock`, `3454a815…`): mejorar el constructor no lo rompe.
  - **Licencia:** CC BY 4.0.
  - **Guía de anotación:** en su README.
- **E1** (`eval/croquis_eval/e1_extraction.py`):
  - **Métricas:** F1 por campo con equivalencias de valores genéricos, error de los números, número de vehículos, alucinación de campo antes y después del verificador, diferencia contrafactual, fuga de PII, cobertura de preguntas útiles, latencia y costo.
  - **Claude:** las columnas se miden solas en cuanto haya grabaciones.
- **API** (`services/api`):
  - **`POST /relato/extraer`:** vuelve a redactar en el servidor; usa Claude si hay llave y presupuesto (con límite por hora) y si no, reglas; verifica y devuelve las preguntas.
  - **Otras rutas:** `POST /relato/responder` y `POST /reconstruir`.
  - **CORS:** orígenes configurables.
- **Web** (`/relato`):
  - **Redacción a la vista:** escribes el relato y ves en vivo lo que se enviará, con los datos quitados.
  - **Glosario:** las expresiones ambiguas se marcan.
  - **Resultado:** se muestran los hechos con su fuente y su cita, y las preguntas se contestan ahí mismo.
  - **Croquis:** la escena se abre en `/croquis?fuente=relato` o se descarga.
- **Solver:** avisos estructurados con código y datos para cada bandera (`clase_sin_tabla`, `desvio_lateral`, `zonas_no_se_tocan`, `frenado_sin_distancia`, `frenado_detiene_antes`, `proyeccion_vs_velocidad`, `evento_sin_resolver`, `sin_reposo`, `persona_sin_posicion`, `volcadura_sin_velocidad`, `volcadura_no_mencionada`).

### Evidencia y números medidos (`eval/results/e1_extraction.json`, test congelado de 160 relatos; `e1_extraction_dev.json`, dev)

| Métrica (test congelado)                              | Reglas          | Claude Haiku 5.5 | Claude Sonnet 5.5 |
| ----------------------------------------------------- | --------------- | ---------------- | ----------------- |
| F1 micro / macro                                      | 0.714 / 0.557   | 0.852 / 0.878    | **0.875** / 0.904 |
| Precisión / exhaustividad (micro)                     | 0.816 / 0.635   | 0.901 / 0.808    | 0.898 / 0.853     |
| Número de vehículos exacto                            | 69.4 %          | 92.5 %           | 91.9 %            |
| Citas sin respaldo literal (antes del verificador)    | 0 de 997        | 8 de 1416        | 0 de 1468         |
| Citas sin respaldo tras el verificador                | 0               | 0                | 0                 |
| Diferencia contrafactual / al repetir el mismo relato | 3.8 % / 0.0 %   | 15.6 % / 21.2 %  | 11.2 % / 11.2 %   |
| Preguntas: errores cubiertos / no redundantes         | 32.8 % / 94.7 % | 8.6 % / 92.4 %   | 5.4 % / 92.1 %    |
| Latencia p50 / p95                                    | 2.3 / 4.2 ms    | 10.6 / 14.3 s    | 4.5 / 10.6 s      |
| Costo por 1,000 relatos                               | $0              | $1.31            | $9.96             |

Redactor de PII (común a los tres): **7.3 %** de fuga en el test (8 de 110: 6 NOMBRE, 2 PLACA), 2 tramos de más; en el dev, 0 de 64. Reglas en el dev: F1 micro 0.759.

Grabación de Claude (2026-10-14): 962 respuestas (por modelo, 160 relatos, 160 contrafactuales y 160 repeticiones del test, más una prueba en el dev). Gasto total registrado en `extraction/grabaciones/gasto.json`: **$5.33**, dentro del tope diario.

Lectura honesta:

- **Claude contra reglas:** Claude supera a las reglas en casi todos los campos (zonas de impacto, frenado, velocidad, clima, cinturón, casco, distancias).
- **Clase de vehículo:** es la excepción (F1 0.638 Sonnet, 0.614 Haiku, 0.802 reglas). Con un modelo nombrado ("Aveo", "Jetta"), el prompt v1 no trae la tabla modelo → clase y pide no precisar lo que no se dice, así que Claude omite la clase. Lo vio el coordinador al revisar pares agregados del test; por PLAN §5.2 no se ajustó el prompt contra el test.
- **Diferencia contrafactual:** en Claude es igual o menor que su propia variación al repetir el mismo relato (los modelos 5.5 no aceptan temperatura 0). No hay diferencia atribuible a sexo, edad o vehículo más allá del ruido. En las reglas, que son deterministas, el 3.75 % sí viene del cambio de palabras.
- **Brecha dev–test:** la línea base y el redactor se ajustaron solo con el dev; la brecha frente al test (0 % → 7.3 % de fuga; 0.759 → 0.714 de F1) mide cuánto generalizan. No se miró el contenido de las fugas del test.
- **Lo que vio el coordinador:** leyó los reportes de los auditores, que mencionan detalles de algunos relatos de test; después solo se cambió la línea base con evidencia del dev.
- **Cobertura de preguntas:** es baja con Claude porque sus errores restantes son sobre todo la clase omitida (dato que sí pregunta solo cuando pesa en la física) y valores que el relato dice y la extracción no tomó.
- **Autoría del benchmark:** todo el benchmark lo escribieron modelos; E9 lo contrastará con relatos de personas.

### Dependencias y herramientas (F6)

- **Paquete JS `@croquis/relato`:** sin dependencias nuevas (Vitest y fast-check del catálogo).
- **Python:** `croquis-extraction` ahora depende de `croquis-solver` (preguntas por sensibilidad). `anthropic` 1.13 ya estaba en el stack; la API se verificó con la documentación oficial del SDK.
- **Agentes de redacción y auditoría de Relatos-MX:** subagentes de Claude Code (8 escritores y 4 auditores). Las instrucciones quedaron en el scratchpad de la sesión; sus reglas están en `data/relatos-mx/README.md`.

### Decisiones (ver ADR 0009)

- **Claude produce hechos con cita**, no la `EscenaSpec` completa. El mismo constructor que usan la línea base y la referencia arma la spec; así el modelo nunca produce geometría ni números físicos.
- **Paridad de la redacción por datos compartidos** más salidas doradas, en vez de mantener dos copias de las regex.
- **Congelamiento sobre el contenido fuente**, no sobre la spec construida.
- **Puntuación justa:**
  - lo que la referencia trae como inferencia no castiga a quien lo afirma con el mismo valor;
  - un conductor de otro vehículo no es error;
  - los valores genéricos citados reciben crédito después de precisarse.
- **Caída de pasajero** como `inicio_frenado` o `arrastre`, porque el contrato no tiene un evento propio.

### Pendientes declarados

- **Prompt v2:** agregar la tabla modelo → clase (`modelos.json`) y aclarar que deducir la clase de un modelo nombrado no es adivinar. Se valida en el dev y se mide en el test nuevo de F7 (relatos adaptados de CISS), con su propio candado; el test actual queda con v1.
- **Relatos adaptados de casos CISS** (PLAN §5.2): se agregarán en F7, cuando se ingieran los datos de CISS, como un test aparte con su propio candado (el test actual ya está congelado).
- **Visor con escenas arbitrarias:** hoy la escena del relato se abre en el croquis; para verla en 3D, el visor necesita aceptar una spec y un resultado externos (la API ya tiene `POST /reconstruir`). Queda para F9 (demo y casos precargados), donde el visor deja de depender de las escenas canónicas.
- **Gasto persistente en el despliegue:** el tope se lleva en `extraction/grabaciones/gasto.json`; en F11 pasará a almacenamiento persistente del servidor.
- **Redactor:**
  - nombres comunes que también son palabras ("Rosa" al inicio de una oración);
  - nombres que no están en el diccionario de 2012 (por ejemplo, nombres jóvenes) y aparecen sin pista.

  La fuga del test (7.3 %) es la medida vigente.

- **Línea base:** zonas de impacto (F1 0.42), maniobras (0.57) y frenado (0.58) son los campos más débiles, y el clima (0.49).
- **Voz** (PLAN §5.1, paso 7): fase posterior.

### Resumen para René (F6)

Croquis ya entiende el relato:

1. **Redacción en tu dispositivo:** escribes en `/relato` y los datos personales se quitan en el navegador antes de enviar. Ves exactamente qué sale.
2. **Extracción:** Claude extrae los hechos con su cita literal y un verificador baja a "supuesto" lo que no esté en tu texto.
3. **Preguntas:** se pregunta, como máximo tres veces por ronda y sin culpar, lo que más cambia la reconstrucción.
4. **Croquis:** la escena se abre en el croquis.

En el test congelado de Relatos-MX:

- **Extracción:** Claude Sonnet 5.5 llega a F1 0.875, Haiku 5.5 a 0.852 y las reglas a 0.714.
- **Citas:** ninguna cita sin respaldo pasa el verificador.
- **Costo:** $9.96 por cada 1,000 relatos con Sonnet y $1.31 con Haiku.
- **Sesgo:** cambiar sexo, edad o vehículo no mueve velocidades ni maniobras más de lo que varía el modelo consigo mismo.
- **Datos personales:** el redactor deja pasar 7.3 % (nombres raros y dos placas); es lo más débil y se sigue midiendo.

Para probarlo:

1. Corre `uv run uvicorn croquis_api.main:app --port 8000` (con tu `.env.local` cargado) y `pnpm dev`.
2. Abre `/relato`.
3. Revisa los números con `uv run croquis-eval e1-extraction --split test`.

Gasté $5.33 de la API en grabar E1, dentro del tope que pusiste. No necesito nada nuevo de ti para F6.

## F7 — Inversión, Monte Carlo y consistencia

Criterio de aceptación (PLAN §13): E3 contra EDR y WinSmash; banderas de inconsistencia con pruebas.

### Plan (orden de trabajo)

1. **Ingesta de CISS 2017–2024** (`data/croquis_data/ciss.py`). Descarga los CSV de NHTSA con candado SHA-256 y arma una tabla por vehículo y evento con:
   - perfil de aplastamiento C1–C6, ancho, PDOF, plano CDC y objeto;
   - masa y dimensiones del vehículo;
   - ΔV de WinSmash (`CDC.DVTOTAL/DVLONG/DVLAT`, `DVBASIS`);
   - ΔV del EDR (`EDREVENT.MAXDVLONG/MAXDVLAT`, ligado por `CDCEVENT`);
   - el otro vehículo del evento.
2. **Inversión** (`solver/croquis_solver/inversion.py`, módulo 6.1.10):
   - **ΔV desde el daño:** CRASH3 con rigidez por clase y su dispersión, para choques entre dos vehículos y contra objeto.
   - **Velocidades desde la evidencia:** mínimos cuadrados robustos (SciPy `least_squares` con pérdida `soft_l1`) a partir de daños, posiciones finales, marcas de frenado y distancia de proyección.
   - **Distribución:** se obtiene muestreando las entradas inciertas con semilla.
3. **Monte Carlo** (módulo 6.1.11): muestrea todo campo con rango (masas, velocidades, fricción, frenado, rigidez) con semilla y da percentiles de la velocidad al impacto, ΔV y posiciones finales en el resultado. Cambia `resultado.schema.json` a 1.3.0, con el Zod generado, el panel del visor y las pruebas.
4. **Consistencia** (módulo 6.1.12): banderas cuando lo declarado no cabe en ninguna muestra física (marcas contra velocidad, reposo inalcanzable, proyección contra velocidad, daño contra velocidad), explicadas en lenguaje llano y sin culpa, con una prueba por bandera.
5. **E3** (`eval/croquis_eval/e3_ciss.py`): ΔV de Croquis desde el daño medido contra el ΔV del EDR, comparado con WinSmash contra el EDR. Reporta error absoluto medio, sesgo por rango de ΔV y cobertura del intervalo.
6. **Hipótesis en el visor:** comparar dos escenas (por ejemplo 40 contra 60 km/h) con vehículos fantasma y la diferencia de resultados en un panel.
7. **Pendientes de F6:**
   - **Relatos-MX:** test nuevo adaptado de narrativas públicas de CISS, con su propio candado.
   - **Prompt v2:** con la tabla modelo → clase, validado en el dev y medido en ese test nuevo.

Riesgos:

- **Datos de CISS:** solo una parte de los casos tiene EDR, y su ΔV es longitudinal y lateral por separado y con códigos centinela (888/997). Se filtra y se documenta cada exclusión.
- **Clases de vehículo:** la clasificación de CISS (BODYTYPE) es distinta de la nuestra y hace falta una tabla de correspondencia con fuente.
- **Rendimiento:** Monte Carlo es costoso en la laptop y su número de muestras se elige midiendo el tiempo.

### Hecho

- **CISS 2017–2024** (`data/croquis_data/ciss.py`, `croquis-data ciss download|build [--check]`):
  - CSV oficiales de NHTSA con candado SHA-256 por año, registrados en `data/SOURCES.md`.
  - Tabla por vehículo y evento en `data/processed/ciss/e3_vehiculos.csv` (8,975 filas), con perfil C1–C6, ancho, PDOF, objeto, masa, ΔV de WinSMASH, ΔV del EDR ligado por `CDCEVENT` y el otro vehículo.
  - Las exclusiones se cuentan en `e3_conteos.json`.
- **Inversión** (`solver/croquis_solver/inversion.py`, módulo 6.1.10):
  - **ΔV desde el daño:** CRASH3 con rigidez de NHTSA muestreada por bootstrap (A y B juntas) y error de modelo calibrado en CISS dev.
  - **Velocidades y rumbos desde la evidencia:** posición y rumbo final, marcas de frenado (fijan la distancia de frenado), proyección y daño. Mínimos cuadrados robustos (`soft_l1`) sobre el solver completo.
  - **Identificabilidad por Laplace:** "la evidencia no basta" en vez de un intervalo de los límites de búsqueda; las estimaciones en el límite se marcan.
  - **Distribución:** 12 reestimaciones con semilla por el método de la cuerda, con respaldo de ajuste completo.
- **Monte Carlo** (`montecarlo.py`, 6.1.11): 64 muestras uniformes con semilla y rangos según la fuente del dato. Resultado 1.3.0 con `incertidumbre`; el visor muestra el rango del 80 % bajo cada valor.
- **Consistencia** (`consistency.py`, 6.1.12): seis banderas contra el rango físico, en llano y sin culpa:
  - `detenido_con_velocidad`, `marcas_vs_velocidad`, `proyeccion_vs_velocidad`;
  - `dano_vs_velocidad`, `velocidad_vs_evidencia`, `reposo_inalcanzable`.

  En `/relato` son las primeras preguntas de cada ronda. La evidencia que una bandera ya cubre no se vuelve a preguntar con el aviso del solver.

- **Resultado 1.4.0:** `inversion` y `consistencia`, precalculados en las diez escenas; Zod regenerado. La API acepta `POST /reconstruir {analisis: true}`, con límite propio por hora (`CROQUIS_ANALYSIS_RATE_LIMIT_PER_HOUR`).
- **Visor:**
  - Panel "Lo que dice la evidencia física": evidencia usada, valor de partida contra lo que fija la evidencia, y "Datos que no cuadran".
  - Comparación de hasta tres hipótesis como vehículos fantasma (azul, naranja y violeta) con la diferencia en un panel (PLAN §7.6).
- **E3** (`eval/croquis_eval/e3_ciss.py`): ΔV de Croquis y de WinSMASH contra el EDR. Calibra en 2017–2021 y reporta en 2022–2024, por grupo de plano, contacto y rango de ΔV.
- **F7 en las escenas** (`eval/croquis_eval/f7_inversion.py`): parámetros identificables, banderas, tiempos y el intervalo sin la regla de identificabilidad.
- **Arreglo del solver:** un poste o árbol a muy baja energía disparaba una aserción (energía bajo el umbral de deformación permanente). Se acepta perfil cero y hay prueba de regresión con Hypothesis.
- **Documentación:** `docs/physics.md` §10–§12, ADR 0010 y README (filas y lectura honesta de E3, "Qué hay hoy").

### Evidencia (local, Windows, 2026-10-14)

| Comando                                                         | Resultado                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `uv run ruff check .` · `ruff format --check .` · `pyright`     | sin errores                                                                                                                                                                                                                                                      |
| `uv run pytest`                                                 | **436 pruebas** en verde (inversión 19, consistencia 8, Monte Carlo 5, preguntas 12, API 12, objeto fijo con regresión)                                                                                                                                          |
| `pnpm lint` · `pnpm typecheck` · `pnpm test` · `format:check`   | en verde; **899 pruebas** (relato 547, scene-schema 126, viewer 160, croquis-2d 35, web 24, solver-ts 7)                                                                                                                                                         |
| Playwright (`visor.spec.ts`: hipótesis y volcadura)             | en verde: dos hipótesis se suman y se quitan (fantasmas contados en la escena); la bandera de reposo inalcanzable se ve en la volcadura                                                                                                                          |
| `uv run croquis-solver reconstruct --check`                     | resultados 1.4.0 de las diez escenas al día (con `incertidumbre`, `inversion` y `consistencia`)                                                                                                                                                                  |
| `uv run croquis-eval e3-ciss`                                   | test 2022–2024, 2,205 vehículos: Croquis 11.49 km/h de error medio (WinSMASH 8.19); EDR ≥ 48 km/h: sesgo −3.14 (WinSMASH −14.37); traseros 16.59 (7.26); cobertura p10–p90 81.7 %                                                                                |
| `uv run croquis-eval f7-inversion`                              | en las diez escenas: 3 banderas (2 `velocidad_vs_evidencia`, 1 `reposo_inalcanzable`); sin la regla de identificabilidad, el p10–p90 sale 0.8–200 km/h (poste) y 0.2–200 (árbol); inversión más lenta 38.95 s (glorieta), Monte Carlo 10.16 s (frontal en curva) |
| `uv run croquis-eval e1-extraction --split test` (reproducción) | las preguntas ahora empiezan por la consistencia: cobertura sobre reglas 32.8 % → **33.9 %** (59 de 174); Sonnet y Haiku sin cambio (5.4 % y 8.6 %). README actualizado; la tabla de F6 queda como registro de su commit                                         |

Capturas revisadas (no versionadas): el visor con una hipótesis (fantasmas azules desplazados 4 m del vehículo real, tabla de diferencias) y el panel de evidencia en `peaton_cruce` y `glorieta` (velocidad que fija la evidencia, "la evidencia no basta", estimación en el límite).

Incidente: una corrida local de `pnpm test` falló una vez en `debris.test.ts` (horneado con Rapier, choque de frente) y no se reprodujo en 5 corridas más. Se dio a esas pruebas un límite explícito de 30 s por si fue el de 5 s por omisión. Si reaparece con otro mensaje, se investiga como bug.

### Pendientes registrados

1. **Relatos-MX, segundo test y prompt v2 (pendiente de F6). Hecho el 2026-10-14** (ver "F7 (continuación)" y ADR 0012).
   - **Fuente:** los CSV de CISS no traen narrativas y NHTSA no publica una API documentada para las del Crash Viewer (su API documentada es la de FARS). El test se construirá desde los campos codificados de CISS (maniobra, tipo de choque, superficie, luz, clima, clase): la verdad viene de NHTSA, no del autor de los relatos.
   - **Prompt v2:** con la tabla modelo → clase, validado en dev y medido en ese test nuevo.
2. **Rigidez lateral y trasera desde pruebas de NHTSA** (FMVSS 214 lateral y FMVSS 301 trasera). Es la debilidad medida en E3. No se ajusta con el EDR de CISS para no mezclar validación y calibración. Cambiará resultados y capturas. **Hecha el 2026-10-15:** lateral (ADR 0013) y trasera (ADR 0014).
3. **Inercia de guiñada medida** (Heydinger et al., SAE 1999-01-1336) en lugar de la placa uniforme. Cambia todas las trayectorias posteriores al impacto y las capturas. **Hecha el 2026-10-15** (ADR 0015).
4. **Marcas de derrape en la inversión.** El contrato no dice si son anteriores o posteriores al impacto; hace falta un campo y una versión del contrato. **Hecho el 2026-10-15** (ADR 0016).
5. **Procedencia del rumbo final.** Hoy es parte de la pose declarada. Si E9 muestra que las personas no lo dicen, se separa en el contrato.
6. **Port TS** de inversión, Monte Carlo y las banderas de consistencia que muestrean: F9, con E7. Con la migración (ADR 0011) ya no hay servidor Python al cual llamar.
7. **CMA-ES** si aparecen escenas multimodales; en las diez canónicas el ajuste local converge.

### Decisiones

- ADR 0010: partición por año en E3, rigidez muestreada, inversión sobre el solver completo, identificabilidad explícita, método de la cuerda, consistencia contra rangos, resultado 1.4.0 e hipótesis con fantasmas.
- La rigidez lateral y trasera se queda como `supuesto` hasta tener una fuente física. No se calibra con el EDR.
- Las hipótesis se reconstruyen en el servidor. En la demo sin red llegarán con el port TS (F9). **Actualizado por la migración (ADR 0011):** ahora se reconstruyen en el navegador, en un Web Worker con el solver TS.

### Resumen para René (F7)

Croquis ya no da un solo número cuando no lo sabe:

1. **Rangos:** cada velocidad, ΔV y posición final trae el intervalo del 80 % (Monte Carlo con semilla).
2. **Lo que dice la evidencia:** con posiciones finales, marcas de frenado, distancia de proyección o daño, Croquis busca las velocidades y direcciones con las que el solver la reproduce. Cuando la evidencia no basta (por ejemplo, contra un poste), lo dice en vez de inventar un intervalo.
3. **Datos que no cuadran:** se marcan en lenguaje llano, sin culpar, y en `/relato` se convierten en preguntas. Ejemplo: en el cruce peatonal, las marcas y la distancia de proyección piden 51–56 km/h y el relato dice "como a 40".
4. **Hipótesis:** en `/visor`, "¿y si iba a 60?" dibuja la otra reconstrucción como fantasma de color (hasta tres) y compara velocidades, ΔV y posición final.

E3 con 2,205 casos reales de NHTSA (2022–2024):

- **En conjunto:** Croquis estima el ΔV con 11.49 km/h de error medio, contra 8.19 de WinSMASH (la herramienta de NHTSA).
- **Choques fuertes:** Croquis tiene mucho menos sesgo (−3.14 contra −14.37 km/h).
- **Traseros:** son su punto débil, porque no hay rigidez medida para atrás ni para los lados.
- **Intervalo:** cubre el 81.7 % de los casos.

Cómo probarlo:

- **Visor:** `pnpm --filter @croquis/web dev` y abre `/visor?escena=peaton_cruce`. Mira el panel "Lo que dice la evidencia física".
- **Hipótesis:** necesitan la API corriendo (`uv run uvicorn croquis_api.main:app`).

Qué necesito de ti: nada nuevo. Siguen pendientes AWS y Vercel y las personas para E9.

## Migración a Vercel solo (decisión de René, 2026-10-14)

Despliegue solo en Vercel: la web y la API van juntas como Route Handlers de Next.js, sin AWS, CDK ni FastAPI, y en producción no corre Python (`CLAUDE.md` y `PLAN.md` nuevos). El solver Python y la extracción Python quedan como referencia para pruebas, paridad y evaluaciones.

René eligió portar ya el núcleo del solver a TS, para que nada deje de funcionar en Vercel: las preguntas por sensibilidad y las contradicciones de `/relato`, y las hipótesis del visor. La inversión y Monte Carlo en TS siguen en F9, como él pidió. Las banderas de consistencia que dependen de ellos (daño contra velocidad, reposo inalcanzable y velocidad contra evidencia) llegan a TS con ese port.

### Plan (orden de trabajo)

1. **Hecho:** `CLAUDE.md` y `PLAN.md` nuevos; `packages/relato` pasa a `packages/extraction` (`@croquis/extraction`).
2. **`packages/extraction` en TS:**
   - Hechos, constructor de `EscenaSpec`, verificador de evidencia, línea base de reglas y conversión de la salida de Claude.
   - Cliente de Claude con salida estructurada. Reproduce las grabaciones existentes, con la misma huella de prompt que Python.
   - Tope de gasto detrás de una interfaz: archivo en local y Upstash Redis en Vercel. Conectar Upstash requiere la cuenta de René.
   - **Paridad:** salidas doradas de Python sobre todo Relatos-MX (reglas y respuestas grabadas de Haiku y Sonnet), comparadas en Vitest sin llamar a la API.
3. **Núcleo del solver en `packages/solver-ts`:** todo lo que usa `reconstruct` (pre-impacto, impulso, CRASH3, objeto fijo, post-impacto, contacto, vía, objetos, personas, ocupantes, visibilidad y volcadura). Paridad E7 contra los resultados de las 10 escenas canónicas, con tolerancia documentada.
4. **Preguntas en TS:**
   - Contradicciones por los avisos del solver, sensibilidad con Mersenne Twister idéntico al `random` de Python, glosario, banderas de consistencia que no dependen de inversión ni Monte Carlo, y aplicación de respuestas.
   - **Paridad:** contra Python con el mismo conjunto de banderas.
5. **Route Handlers:**
   - `apps/web/src/app/api/relato/extraer` (con streaming) y `/api/relato/responder`, con límite de peticiones (Upstash en Vercel, memoria en local).
   - Las hipótesis del visor se reconstruyen en el navegador con solver-ts en un Web Worker.
6. **Evaluaciones:** E1 mide el pipeline TS desde Node (Python solo puntúa) y debe dar los mismos números. Si no, se depura. El test congelado no se toca.
7. **Limpieza:** se borran `services/api`, `infra/` y lo de AWS; se actualizan CI, `.env.example`, la documentación y ADR 0011 (Vercel solo); merge con todo en verde y regreso a F7.

Riesgos:

- **Regex Python contra JS:** `\b`, `\w` y lookbehind se comportan distinto. Se mitiga trabajando sobre el texto plegado y con la paridad dorada.
- **Posiciones:** Python cuenta puntos de código y JS unidades UTF-16. Se convierten al escribir la evidencia.
- **Paridad numérica del solver:** `Math` de V8 contra `libm`, que se amplifica en el contacto iterativo. La tolerancia se documenta en E7.

### Hecho

Los siete pasos del plan están terminados, y están en ADR 0011.

- **`packages/extraction` (TS):**
  - Hechos, constructor, verificador, línea base de reglas, conversión de la salida de Claude y preguntas, con paridad exacta contra Python sin llamar a la API.
  - Del lado del servidor: Claude con streaming, grabaciones, tope de gasto (Upstash o `gasto.json`) y límite de peticiones (Upstash o memoria).
  - El prompt y las grabaciones se mudaron al paquete; la huella del prompt no cambió y todas las grabaciones siguen valiendo.
- **`packages/solver-ts`:**
  - Núcleo completo del solver con paridad E7 en las diez escenas.
  - Aritmética con la semántica de CPython (`pymath`: suma compensada, redondeo al par, `%`, `radians`/`degrees`, `isclose`, `pvariance` exacta) y el Mersenne Twister de Python (`pyrandom`), todo contra valores que escribió CPython.
- **Banderas en TS:** las tres banderas de consistencia que no muestrean. Las otras llegan en F9 con la inversión y Monte Carlo.
- **Route Handlers:** `POST /api/relato/extraer` (NDJSON en streaming) y `POST /api/relato/responder`. La página del relato muestra el avance mientras Claude escribe.
- **Visor:** las hipótesis se reconstruyen en un Web Worker con el solver TS.
- **E1:** mide el pipeline TS (`scripts/e1-predict.ts`). `--pipeline py` puntúa la referencia.
- **Limpieza:** se borró `services/api` (FastAPI) y lo de AWS. Se actualizaron `.env.example` (Upstash), CI (verificación de los módulos generados de prompts y tablas del solver), README, ADR 0001, 0002 y 0011, y `docs/responsible-ai.md`.
- **Bug de la referencia encontrado por el port:** con la normal del impacto tomada de la velocidad relativa, el signo del ruido de redondeo de v_t decidía la fricción del contacto. Dos normales a un bit de distancia daban 15 540 J o 27 568 J disipados. Los dos solvers tratan ahora |v_t| ≤ 1e−9·|v_n| como cero. Hay prueba de regresión con el caso real, que falla sin el arreglo, y los resultados canónicos no cambian.

### Evidencia (local, Windows, 2026-10-14)

| Comando                                                                 | Resultado                                                                                                                                                                        |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm --filter @croquis/extraction test`                                | paridad del pipeline en todo Relatos-MX (reglas, Haiku, Sonnet; con control negativo), huella del prompt idéntica, 70 rondas de preguntas idénticas, servidor con dobles del SDK |
| `pnpm --filter @croquis/solver-ts test`                                 | E7 en las diez escenas con la tolerancia de `reconstruct --check` (con control negativo), aritmética de CPython bit a bit                                                        |
| `pnpm --filter @croquis/solver-ts e7`                                   | 61,888 números comparados; diferencia máxima 4.3e-5 (un impulso en N·s); 0 diferencias de estructura o texto (`eval/results/e7_parity.json`)                                     |
| `uv run croquis-eval e1-extraction --split test` (TS) y `--pipeline py` | métricas idénticas salvo la latencia de las reglas (0.85 ms p50 en TS, 2.56 ms en Python); idénticas también a las publicadas antes de la migración, así que E1 sigue vigente    |
| Playwright `relato` e `hipótesis`                                       | en verde sobre el build de producción; el Web Worker del solver funciona con Turbopack                                                                                           |

### Pendientes registrados

1. **Análisis bajo pedido** (`/reconstruir {analisis: true}`, de F7): se fue con FastAPI y vuelve con la inversión y Monte Carlo en TS (F9). Los resultados de las escenas canónicas los siguen trayendo precalculados.
2. **Banderas que muestrean en TS** (daño, reposo, velocidad contra evidencia): F9. En el test de E1 no cambian ninguna métrica.
3. **Vercel:** René tiene que conectar el repo, configurar las variables (`ANTHROPIC_API_KEY`, el tope y las de Upstash) y elegir el plan. Sin Upstash, en producción solo responde la línea base de reglas.

## F7 (continuación) — Relatos-MX: test CISS y prompt v2

Rama `feat/f7-relatos-ciss`. Es el pendiente 1 de F7. La migración a Vercel ya se fusionó (PR #10).

### Plan

1. **Fichas desde CISS** (`data/croquis_data/ciss_relatos.py`, `croquis-data ciss relatos [--check]`):
   - Selección con semilla y por estratos de los casos 2017–2024, para que los tipos se parezcan a la distribución de ATUS.
   - Cada código de NHTSA se traduce al vocabulario del contrato, usando las etiquetas oficiales de `FORMAT24.sas`, que viene en el mismo zip, y el manual (DOT HS 813 771).
   - Lo que se traduce: ambiente (WEATHER, LIGHTCOND, SURFCOND, SURFTYPE), vía (ALIGNMENT, RELJCT2, TYP_INT), control (TRAFCONT), maniobra (PREMOVE), frenado (MANEUVER), clase (BODYTYPE con largo), zonas (GAD del primer evento), tipo y objeto (EVENT) y la velocidad antes del choque del EDR (EDRPRECRASH, código 1010).
   - Un código sin equivalente exacto deja el campo fuera de la ficha, con cada exclusión contada.
   - Salida: `data/relatos-mx/ciss/fichas.jsonl` y conteos.
2. **Relatos escritos desde las fichas:**
   - Los escriben agentes que no vieron la línea base de reglas, con los cinco registros y PII sintética.
   - Quien escribe solo pone el texto y las citas: `relatos check` exige que los hechos anotados sean exactamente los de la ficha.
   - Un segundo agente, independiente, revisa que el texto no afirme hechos fuera de la ficha.
3. **Partición `ciss` en Relatos-MX:** `fuente/ciss-*.toml`, `build/ciss.jsonl` y su propio candado `ciss.lock`. Se congela antes de la primera evaluación. El test actual no se toca: su hash solo cubre la partición `test`.
4. **E1 con `--split ciss`** sobre el pipeline TS: reglas, y Haiku y Sonnet con prompt v1 (grabaciones nuevas, dentro del tope diario).
5. **Prompt v2:** la tabla modelo → clase; se valida en dev y se mide en `ciss`.

Riesgos:

- **CISS es de EE. UU. y solo de vehículos de pasajeros remolcados.** Los relatos se adaptan a México (km/h, vías y modelos que circulan aquí) y la distribución de tipos no puede ser la de ATUS en todo: casi no hay motocicletas. Lo que no se pueda se documenta.
- **Velocidad narrada:** la gente redondea. La ficha guarda el valor del EDR y la velocidad narrada redondeada a 5 km/h, que es la verdad de la extracción. El error contra el EDR se reporta aparte.

### Avance (2026-10-14)

1. **Fichas, hecho.** `croquis-data ciss relatos`, con pruebas sintéticas de cada traducción, exclusión, clase y acoplamiento. Al escribir y revisar salieron cuatro reglas que se aplicaron al generador y a todos los relatos (ADR 0012 §9):
   - clase del relato aparte de la de E3: carrocería que decide sola, VPIC y `modelos.json` coinciden;
   - tamaño dicho en el texto cuando el modelo no está en la tabla;
   - hechos que van juntos (velocidad 0 con detenido; dispositivo del cruce con su tipo, también en 'Intersection-Related');
   - el ciclista en su bicicleta, como choque entre vehículos.
2. **Relatos, hecho.** Los 150 pasaron por cuatro etapas:
   - escritos por seis agentes que no vieron la línea base;
   - revisados por otros seis;
   - editados para decir el tamaño y los cruces acoplados;
   - validados por la verificación contra la ficha, el esquema y el validador semántico.
     Se leyó una muestra antes de congelar.
3. **Partición `ciss`, congelada** (`ciss.lock`, `bd16632a…`). `test.lock` sigue intacto. Las salidas doradas incluyen los relatos CISS y la paridad TS pasa en reglas y redacción.
4. **Prompt v2, hecho.** Tiene versión propia en Python y TS, con huellas, paridad y grabaciones en `grabaciones/extraccion_v2/`.
   - **Grabaciones:** v1 y v2 en dev y en `ciss`, con Haiku y Sonnet. Las repeticiones van en todo, salvo v1 en dev (abajo). El libro de gasto registra $18.57 en el día (`grabaciones/gasto.json`), dentro del tope de $20.
   - **Libro de gasto seguro para grabadores en paralelo:** usa candado y escritura atómica. En Windows, abrir un candado que otro está borrando da `PermissionError`; ahora se reintenta, y lo prueba un caso propio.
5. **E1 medido.** El orden fue: dev con v1 y v2, decisión, y después `ciss`.
6. **v2 a producción** (`PROMPT_VERSION` en Python y TS, ADR 0012 §10). Los resultados sin sufijo siguen siendo de v1.

### Evidencia y números medidos (`eval/results/e1_extraction_dev*.json`, `e1_extraction_ciss*.json`)

| Medida                                                  | v1            | v2                |
| ------------------------------------------------------- | ------------- | ----------------- |
| Dev, F1 micro Sonnet / Haiku                            | 0.895 / 0.872 | **0.937 / 0.918** |
| Dev, clase Sonnet / Haiku                               | 0.638 / 0.662 | 0.944 / 0.932     |
| `ciss`, F1 micro Sonnet / Haiku                         | 0.978 / 0.968 | **0.993 / 0.986** |
| `ciss`, clase Sonnet / Haiku                            | 0.851 / 0.819 | 0.975 / 0.942     |
| `ciss`, repetir el mismo relato (de 150) Sonnet / Haiku | 0 / 5         | 1 / 5             |
| `ciss`, costo por 1,000 relatos Sonnet / Haiku          | $8.42 / $0.99 | $9.42 / $1.05     |

- **Reglas en `ciss`:** F1 0.690, clase 0.514, vehículos exactos 53.3 %.
- **Fuga del redactor:** 2 de 163 datos personales (1.2 %), los dos nombres.
- **Velocidad contra el EDR:** de 113 relatos con velocidad, Claude la extrae en todos, con 1.47 km/h de error medio contra el EDR, igual al piso del redondeo a 5 km/h. Las reglas la extraen en 104, con 3.09 km/h.
- **Suites, local:**
  - Python: ruff, pyright y pytest en verde.
  - TS: format, lint, typecheck, tests (782 en extraction) y build en verde.
  - Al día: los `generate:check`, `golden check`, `relatos check` (los dos candados intactos) y `ciss relatos --check`.

### Pendientes registrados (de esta rama)

1. **v2 en el primer test. Hecho el 2026-10-15** (ver arriba). Sirve para la continuidad de la fila de E1, no para decidir: en ese test se descubrió el problema de la clase.
2. **Repeticiones de v1 en dev. Hechas el 2026-10-15.**
3. **Clase de E3 y clase del relato.** E3 agrupa la carrocería 14 de CISS (SUV compacta) por su código y el test CISS la separa por largo. No cambia E3 (la clase solo elige rigidez), pero conviene unificarlas cuando se revise la rigidez (pendiente 2 de F7).

### Resumen para René (F7, test CISS y prompt v2)

1. **Un test cuya verdad no escribí yo.** Son 150 relatos nuevos. Los hechos salen de los campos codificados de 150 choques reales de NHTSA CISS 2024, y la velocidad, del EDR del vehículo. Otros agentes escribieron el texto; el sistema rechaza un relato si sus hechos no son exactamente los de NHTSA.
2. **El problema de la clase quedó resuelto.** Claude omitía la clase cuando el relato solo nombraba el modelo ("mi Aveo"). El prompt v2 le da la tabla de modelos. Se probó primero en dev y después en el test nuevo:
   - clase con Sonnet, de 0.851 a 0.975;
   - F1 general, de 0.978 a 0.993.
     Ya es el prompt de producción.
3. **Velocidad:** Claude extrae la velocidad narrada sin error. Contra el EDR queda a 1.47 km/h, que es justo lo que se pierde al redondear a 5 km/h como lo diría una persona.

Cómo probarlo:

- `uv run croquis-eval e1-extraction --split ciss` reproduce los números desde las respuestas grabadas, sin gastar.
- `uv run croquis-extraction relatos check` verifica que los dos tests congelados siguen intactos.

Qué necesito de ti: nada nuevo. El gasto en Claude del día fue $18.57 de los $20 del tope. Siguen pendientes Vercel y Upstash y las personas para E9.

## F7 (continuación) — Rigidez lateral (pendiente 2)

Rama `feat/f7-rigidez-lateral`. ADR 0013.

### Plan

1. **Bajar las pruebas `ITV`** de la Vehicle Crash Test Database (impactor contra vehículo): `croquis-data nhtsa download|process --config ITV`.
2. **Derivar la rigidez con la inversa exacta del cálculo del solver** (`eval/croquis_eval/e2_mdb.py`, `croquis-eval e2-mdb`):
   - momento en 1-D con restitución cero;
   - CRASH3 con corrección por PDOF;
   - forma de WinSMASH con el $d_0$ de NHTSA.
3. **Escribir las zonas en `stiffness_classes.json`** sin pisar la frontal, en cualquier orden.
4. **Validar con E3** (test 2022–2024, que no ajusta nada); regenerar escenas canónicas, tablas del port TS y E7.

Riesgo: la API no trae el aplastamiento de la cara de la barrera deformable, así que la parte de energía que absorbe necesita una fuente.

### Hecho

1. **Datos:** 2,517 pruebas ITV (`data/processed/nhtsa/itv_tests.csv`; crudos en `data/raw/nhtsa/itv/`, no versionados). Quedan 1,265 pruebas laterales de FMVSS 214 y NCAP en 8 clases; los conteos de cada filtro están en `e2_mdb.json`.
2. **Método:**
   - la barrera se lleva el 13.6 % de la energía (Johnson 2011, 70 pruebas con el aplastamiento de la cara medido; NHTSA supone 5 %, y como sensibilidad se reportan esos coeficientes);
   - $d_0 = 63.3\ \sqrt{N}$ de NHTSA;
   - una prueba unitaria verifica que el solver reproduce el ΔV de cada prueba con su propia rigidez.
3. **Equilibrio de fuerzas, descartado antes de mirar E3:** daba a la barrera 54 % de la energía, incompatible con lo medido.
4. **La tabla de rigidez la escriben `e2-barrier` y `e2-mdb`;** una prueba exige que salga idéntica desde los CSV en los dos órdenes.
5. **Regenerados:**
   - E3 (σ recalibrado en dev a 0.4658);
   - las escenas `glorieta`, `lateral_interseccion`, `motociclista` y `volcadura`;
   - las tablas del port TS y E7.

   F7 en las escenas no cambia, salvo los tiempos.

### Evidencia (local, Windows, 2026-10-15)

| Comando                                        | Resultado                                                                                                                                                                                                                                           |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `uv run croquis-eval e2-mdb`                   | 1,265 pruebas laterales; dejar uno fuera: ΔV con error medio 6.19 km/h, contra 14.95 con el respaldo genérico                                                                                                                                       |
| `uv run croquis-eval e3-ciss` (test 2022–2024) | costados 11.04 → **8.51 km/h** (sesgo +6.26 → +2.44; ±10 km/h 56.3 % → 69.2 %; WinSMASH 7.32); conjunto 11.49 → **10.30** (WinSMASH 8.19); EDR ≥ 48 km/h 19.56 → 19.94 (sesgo −3.14 → −5.19); traseros sin cambio (16.45); cobertura p10–p90 82.0 % |
| `pnpm --filter @croquis/solver-ts e7`          | 61,888 números, diferencia máxima 4.3e-5, 0 diferencias de estructura                                                                                                                                                                               |
| suites                                         | ruff, pyright, pytest (455 en verde; las salidas doradas de extracción fallan solo en local, por las grabaciones sin versionar de la otra rama), format, lint, typecheck, tests TS, `generate:check`, build                                         |

- **La tabla en el navegador:** crece a ~170 KB y queda en un fragmento de 104 KB del worker del solver. El worker solo se crea con la primera hipótesis, así que la carga inicial de E6 no cambia.

### Pendientes

1. **Rigidez trasera desde los reportes PDF de FMVSS 301** (siguiente paso).
   - La API trae 170 pruebas desde 2007 sin masa, largo ni perfil del vehículo. Las completas son de modelos 1978–1994, y desde 1995 solo hay 8.
   - Cada prueba tiene un reporte PDF (~5 MB) con el peso de prueba, la masa de la barrera, la velocidad medida y el aplastamiento en tres puntos (izquierda, centro, derecha). Ejemplo: prueba 9643, Acura RDX 2008, 1,983.5 kg, barrera de 1,357.5 kg a 79.44 km/h, aplastamiento 384/418/311 mm.
   - Plan: bajar los reportes, extraer esos campos con un lector por laboratorio, validar contra la API donde coincidan, y aplicar el mismo método (la barrera deformable de la trasera se lleva la fracción medida en costados, como supuesto declarado).
2. **Fracción de la barrera por prueba:** hoy es un promedio. Si en algún momento la API o los reportes dan el aplastamiento de la cara, puede salir de cada prueba.
3. **Unificar la clase de E3 con la del test CISS** (carrocería 14 de CISS), como se anotó en el pendiente 3 del test CISS.

### Resumen para René (F7, rigidez lateral)

Los costados ya no usan una rigidez inventada. Sale de 1,265 choques de prueba de NHTSA contra el costado (FMVSS 214 y NCAP), con un método que reproduce cada prueba.

Contra lo que registraron los EDR de choques reales (CISS 2022–2024, que no se usó para ajustar nada):

- en costados, Croquis se equivoca 8.51 km/h en promedio, antes 11.04; WinSMASH, la herramienta de NHTSA, 7.32;
- en conjunto, 10.30 contra 11.49 antes;
- en los choques más fuertes empeoró un poco, y los traseros siguen igual.

La parte trasera es lo siguiente. Los datos modernos están en los reportes PDF de NHTSA y hay que leerlos uno por uno.

Cómo probarlo: `uv run croquis-eval e2-mdb` y `uv run croquis-eval e3-ciss` reproducen los números desde los CSV versionados.

Qué necesito de ti: nada nuevo.

## F7 (continuación) — Rigidez trasera (pendiente 2)

Rama `feat/f7-rigidez-trasera`. ADR 0014.

### Hecho

1. **Reportes PDF de FMVSS 301 revisados** en los tres laboratorios (casi todas las pruebas modernas tienen reporte).
   - Calspan trae el aplastamiento del vehículo en tres puntos.
   - KARCO trae el aplastamiento al centro y el de la cara de la barrera, que llega cerca del fondo.
   - MGA no trae el aplastamiento del vehículo en el texto.

   La parte de energía de la barrera deformable en la trasera es grande y no se conoce por prueba, así que no se usaron.

2. **Trasera desde las pruebas FMVSS 301 con barrera rígida** (no absorbe energía): 136 pruebas de modelos 1975–2004 en 6 clases, con el mismo método de ADR 0013.
3. **Regla fijada antes de correr E3:** adoptar solo si mejora los traseros del dev de E3. En el dev pasó de 13.20 a 7.21 km/h; se adoptó. El test solo se reporta.
4. **Regenerados:**
   - E3 (σ = 0.4319);
   - la escena `alcance`, la tabla del port TS y E7.

   F7 en las escenas no cambia, salvo los tiempos.

### Evidencia (local, Windows, 2026-10-15)

| Comando                                        | Resultado                                                                                                                                                                                                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `uv run croquis-eval e2-mdb`                   | trasera: 136 pruebas; dejar uno fuera: ΔV con error medio 4.57 km/h, contra 33.94 con el respaldo                                                                                                                                     |
| `uv run croquis-eval e3-ciss` (test 2022–2024) | traseros 16.45 → **7.68 km/h** (sesgo +11.40 → −0.75; ±10 km/h 53.5 % → 78.1 %; WinSMASH 7.26); conjunto 10.30 → **8.85** (WinSMASH 8.19); EDR ≥ 48 km/h 19.94 → 16.26 (WinSMASH 17.54; sesgo −11.90 contra −14.37); cobertura 81.5 % |
| `pnpm --filter @croquis/solver-ts e7`          | 61,888 números, diferencia máxima 4.3e-5, 0 diferencias de estructura                                                                                                                                                                 |

### Pendientes

1. **Flota moderna para la trasera:** la rigidez viene de modelos 1975–2004. Se podría usar la de los reportes de Calspan (perfil de tres puntos) cuando haya una forma medida de repartir la energía con la barrera deformable cerca del fondo de su cara.
2. **SUV grande y autobús** siguen con el respaldo en la trasera (una prueba cada uno).

### Resumen para René (F7, rigidez trasera)

La parte trasera ya no usa una rigidez inventada. Sale de 136 choques de prueba de NHTSA contra la parte trasera con una barrera rígida.

Contra los EDR de choques reales (CISS 2022–2024):

- en traseros, Croquis se equivoca 7.68 km/h en promedio (antes 16.45; WinSMASH 7.26);
- en conjunto, 8.85 km/h contra 8.19 de WinSMASH.

El límite: esas pruebas son de autos de 1975–2004, porque las modernas no traen los datos necesarios. Por eso la regla para adoptarla se fijó antes, sobre los años de desarrollo.

Qué necesito de ti: nada nuevo.

## F7 (continuación) — E1 del prompt v2 en el primer test y contrafactuales pareados

Rama `feat/f7-e1-v2-test`.

### Hecho

1. **Grabaciones:** v2 en el primer test (relatos, contrafactuales y repeticiones) y las repeticiones de v1 en dev, con los dos modelos, dentro del tope diario (`grabaciones/gasto.json`).
2. **E1 en el primer test con v2** (`e1_extraction_v2.json`): Sonnet 0.875 → **0.919** (clase 0.638 → 0.921), Haiku 0.852 → **0.896** (clase 0.614 → 0.882). Se midió después de decidir el prompt.
3. **Contrafactuales pareados con la repetición:** E1 cuenta, por tipo (sexo, edad, vehículo), los pares en que cambia solo el contrafactual o solo la repetición del mismo relato, y aplica McNemar exacto. En los de sexo, también en qué versión sale más rápido el vehículo.
   - El sexo del relato base se lee de las palabras que cambian (`base_sex`); se probó contra los 102 pares de sexo de Relatos-MX.
   - Resultado: ningún tipo difiere del ruido. En el primer test, Sonnet v2 da 6 contra 2 en sexo (p = 0.29) y 7 contra 2 en edad (p = 0.18). Hubo 3 casos de velocidad más alta con hombre y 0 con mujer (p = 0.25), no concluyente.
   - Las reglas cambian con el modelo del vehículo en 6 de 52 pares (p = 0.03).

### Pendientes

1. **Más pares contrafactuales de sexo:** el sentido observado en Sonnet v2 (3 contra 0) no se puede confirmar ni descartar con 56 pares. Habría que ampliarlos en el dev, sin tocar los tests congelados, y repetir la medición.
2. **Reglas que dependen del modelo del vehículo:** revisar qué patrón de la línea base cambia con el nombre del modelo y corregirlo en el dev.

## F7 (continuación) — Inercia de guiñada medida (pendiente 3)

Rama `feat/f7-inercia-guinada`. ADR 0015.

### Hecho

1. **Datos:** la base de parámetros inerciales de vehículos ligeros de NHTSA (VRTC), con 495 vehículos (`croquis-data inercia download|build`, `data/processed/nhtsa/inercia.csv`).
   - El PDF oficial se baja del Internet Archive, fijado por SHA-256: NHTSA rechaza descargas automáticas.
   - Las tres tablas del PDF se emparejan por la posición de cada fila y se verifican campo por campo.
   - Dependencia nueva: `pypdf` en `croquis-data` (ADR 0001).
2. **Modelo y evaluación** (`croquis-eval inercia-guinada`): radio de giro $k = c\,L$ por grupo de carrocería, con 164 vehículos tras los filtros. Dejando uno fuera, el error de la inercia es 5.3 %, contra 10.0 % de la placa uniforme y 7.8 % de $m\,a\,b$.
3. **Solver y port TS:** `inertia.py` e `inertia.ts` leen la misma tabla. Cambian siete escenas canónicas, y la paridad E7 se mantiene (61,909 números, diferencia máxima 4.1e-5). F7 en las escenas cambia un poco.

### Pendientes

1. **Muestrear la dispersión de $c$ en Monte Carlo** (±3.5 % en el radio de giro).
2. **Vehículos actuales:** la base es de modelos 1971–1998.

## F7 (continuación) — Fase de las marcas (pendiente 4)

Rama `feat/f7-marcas-derrape`. ADR 0016.

### Hecho

1. **Contrato 1.1.0:** `evidencias[].fase` opcional (`antes_impacto` o `despues_impacto`).
   - Sin fase, el significado de 1.0.0: las de frenado, de antes del impacto; las de derrape, desconocidas.
   - La migración 1.0.0 → 1.1.0 está registrada en TS y Python (el registro estaba vacío). Una prueba migra una escena 1.0.0 y la valida.
   - Zod y Pydantic se regeneraron.
2. **Resultado 1.5.0:** la evidencia `marcas_despues:<vehículo>`.
3. **Solver:**
   - **Inversión:** las marcas de después del impacto restringen lo que el vehículo se desliza hasta el reposo, con σ = 1.5 m (supuesto).
   - **Consistencia (Python y TS):** solo compara las marcas de frenado de antes del impacto con la velocidad.
   - Hay pruebas de cada caso.
4. **Fixtures y regenerados:**
   - las siete marcas canónicas llevan su fase según el relato;
   - los constructores de specs emiten 1.1.0;
   - se regeneraron Relatos-MX (los dos candados intactos), las salidas doradas, los resultados de las escenas y E7 (sin cambios: 61,909 números, diferencia máxima 4.1e-5);
   - F7 en las escenas cambia solo en `motociclista`.

### Pendientes

1. **Moto caída que se desliza** (siguiente paso): con la raspadura como evidencia, el residuo de `motociclista` es −3.4 σ. **Hecho** (ADR 0017); el residuo queda en −3.1 σ.
2. **La fase en la extracción:** prompt, reglas y anotación del dev, sin tocar los tests congelados.
3. **Marcas de derrape de antes del impacto:** pedirían un modelo de velocidad crítica en curva.
4. **Ruido numérico entre máquinas en la inversión:** el álgebra lineal con varios hilos suma en otro orden. Ya pasó con `en_limite`, que se arregló con una tolerancia en unidades del parámetro (PR #15). Si vuelve a aparecer en otra clasificación, fijar un solo hilo en el solver de referencia.

## F7 (continuación) — Moto caída que se desliza

Rama `feat/f7-moto-caida`. ADR 0017.

### Hecho

1. **Arrastre medido:** Peck, Focha y Gloekler 2014 (ifz Forschungsheft 16), nominal 0.45 y rango 0.36–0.56.
   - Es `primaria` en asfalto y `supuesto` en otras superficies.
   - Está en `friction.json` (copiada al port TS) y registrado en `data/SOURCES.md`.
2. **Solver (Python y TS):** después del impacto, una motocicleta o un scooter se deslizan con todos sus contactos bloqueados y ese arrastre. La bicicleta conserva el modelo de llantas.
3. **Incertidumbre:** el arrastre se muestrea en Monte Carlo (`parametros.friccion_moto_caida`) y en cada reestimación de la inversión. Se sortea al final para no mover los demás sorteos.
4. **Resultado 1.6.0:** el parámetro `friccion_moto_caida` y la etiqueta en el panel del visor.
5. **Regenerados:** los resultados de las escenas, las salidas doradas, E7 y F7. Solo cambia `motociclista`: la moto se desliza 1.33 m y la raspadura dice 6 m (−3.1 σ).
6. **Pruebas:**
   - Python: tabla, monotonía del deslizamiento con el arrastre, auto sin cambios, parámetro solo con moto y muestreo en Monte Carlo.
   - TS: `friction.test.ts`.

### Pendientes

1. **Arrastre de una bicicleta caída:** falta una medición con fuente.
2. **Moto que cae antes del impacto y llega deslizándose:** pide una fase previa con caída que el contrato no describe.
3. **Separar en `motociclista`** un error del modelo de impacto moto–auto de un largo de raspadura impreciso. Hace falta un caso con datos medidos (por ejemplo, un expediente con raspadura y EDR).

## Decisión de René (2026-10-15) — BeamNG sale del proyecto

ADR 0018. PLAN.md y CLAUDE.md quedan con las versiones que dio René.

- **E5** ahora compara la deformación contra autos reales. La **F10** pasa a ser "Validación del daño contra autos reales".
  - **Fuentes:** los reportes de pruebas de NHTSA (fotos y aplastamiento medido) y los casos CISS con C1–C6.
  - **Conjuntos:** uno de desarrollo y uno de prueba que se congela antes de medir.
  - **Métricas:** error por punto C1–C6, profundidad máxima, ancho y área, por tipo de impacto, contra dos líneas base (deformación lineal y uniforme).
  - **Primer paso:** el inventario de muestras en `docs/data.md`.
- **Lo que existía de BeamNG:** solo una carpeta vacía `tools/beamng-bridge`, sin versionar; se borró. No había `eval/damage-beamng`. Las menciones en el README, en `docs/` y en este archivo se cambiaron al plan nuevo, y la licencia salió de "Bloqueado — necesita a René".
- **La volcadura 3D pierde su validación prevista:** E5 no cubre volcaduras. Queda como límite, salvo que CISS traiga casos con medidas útiles.

## Vercel conectado (2026-10-15)

René pidió que yo hiciera la conexión. La sesión de la CLI ya era suya (`renecanof-2888`).

- **Proyecto `croquis`** en `renecanof-gmailcoms-projects`: raíz `apps/web`, Next.js y Node 24.x.
  - Conectado al repo de GitHub: cada push a `main` despliega producción y cada rama, una vista previa.
- **Variables de producción y vista previa:**
  - `ANTHROPIC_API_KEY`, como secreto. Se cargó desde `.env.local` sin imprimirse.
  - `CROQUIS_LLM_MODEL=claude-sonnet-5-5`.
  - `CROQUIS_LLM_DAILY_BUDGET_USD=2`, el tope por omisión de `.env.example`; el de $20 era solo para las evaluaciones locales.
  - `CROQUIS_LLM_RATE_LIMIT_PER_HOUR=20`.
- **Producción:** https://croquis-sage.vercel.app, desplegada desde `main` (PR #17). La compilación tardó 58 s.
  - **Prueba de humo:** la página responde 200 y `POST /api/relato/extraer` devuelve una escena con `metodo: reglas`.
- **Upstash, hecho el mismo día:** René aceptó los términos y se instaló Upstash for Redis.
  - **Recurso:** plan gratuito, región `iad1`, recurso `croquis-redis`, conectado a producción y vista previa con `KV_REST_API_URL` y `KV_REST_API_TOKEN`. `budget.ts` ya acepta esos nombres.
  - **Despliegue:** se redesplegó con `vercel redeploy`, que no sube archivos.
  - **Prueba de humo:** `POST /api/relato/extraer` responde con `metodo: claude`; el tope de $2 al día y el límite por hora quedan en Redis.
  - **Archivos que no se pidieron:** la CLI instaló en el repo dos "skills" de Upstash para agentes (`.agents/`, `.claude/skills/` con enlaces y `skills-lock.json`). Son instrucciones de terceros que nadie pidió; no se versionaron y se borraron con el visto bueno de René (el proyecto usa su propio `budget.ts`).
- **Notas:**
  - Los despliegues desde la CLI quedaron bloqueados 24 h por el límite de subidas del plan gratuito (más de 5,000 archivos). Los de GitHub no pasan por ese límite.
  - `vercel link` agregó `.env*` al final de `.gitignore`, después de la excepción `!.env.example`; se revirtió porque el `.gitignore` existente ya ignora `.vercel` y `.env.local`.

## F7 (continuación) — La extracción lee la fase de las marcas

Rama `feat/f7-fase-extraccion`. ADR 0019.

### Hecho

1. **Campo `evidencias.marcas_fase`** en hechos, constructor de specs (Python y TS) y verificador. La cita de la fase va como segundo fragmento de la procedencia de las marcas.
2. **Reglas (Python y TS):** buscan la fase en la oración de las marcas y la anterior; lo explícito gana a lo deducido. Se escribieron antes de leer el lote nuevo.
3. **Prompt v3** = v2 más la regla de las marcas. v1 y v2 conservan esquema, huella y grabaciones.
4. **E1:**
   - puntúa la fase solo donde la referencia la anota (`ANNOTATED_ONLY`);
   - reporta `f1_micro_sin_campos_parciales` para comparar con versiones que no la conocen.
5. **Dev de 190 relatos:**
   - 6 relatos con marcas anotados;
   - lote `dev-006` con 30 relatos de marcas, escritos por un agente que no vio reglas, glosario ni prompts.

   Hay grabaciones de v1, v2 y v3 para todo el dev, con contrafactuales y repeticiones. v3 también se grabó en los dos tests congelados.

6. **Decisión con el criterio fijado antes de medir** (ADR 0019): v3 no empeora en dev ni en CISS y **pasa a producción**. Los números están en el README (filas de E1) y en el ADR.
   - **Fase en dev:** Sonnet F1 0.824, Haiku 0.868, reglas 0.182, sin ninguna inventada.
   - **Primer test, medido después:** Sonnet 0.924 y Haiku 0.902.
7. **README:**
   - las filas de E1 pasan a v3;
   - la fila de E7 se corrigió a lo medido: 61,912 números y 4.1e-5, porque se había quedado con los valores de antes de los PR #16 y #17.
8. **Gasto en Claude:** $15.00 el 2026-10-15 y $6.63 el 2026-10-16 (`grabaciones/gasto.json`).

### Pendientes

1. **Patrones de largo de las marcas en las reglas:** solo encuentran 4 de 36 en dev. Mejorarlos con relatos nuevos, no con el lote dev-006.
2. **Un test con la fase anotada,** congelado antes de medir.
3. **Qué vehículo deja las marcas:** hoy el constructor se las asigna al primero.
4. **Memoria de la laptop:** las grabaciones largas en segundo plano se detuvieron dos veces por falta de memoria. Correrlas por lotes, un modelo a la vez y con pocos programas abiertos.

### Resumen para René

- **Qué quedó:**
  - la extracción lee si las marcas fueron antes o después del choque;
  - producción ya usa el prompt v3;
  - Vercel y Upstash están conectados: https://croquis-sage.vercel.app extrae con Claude, con tope de $2 al día.
- **Cómo probarlo:** escribe en la app un relato con marcas ("después del golpe la moto se fue arrastrando como seis metros") y revisa la fase en la evidencia del croquis. Para la medición, `uv run croquis-eval e1-extraction --split dev --prompt extraccion_v3`.
- **Qué necesito de ti:** nada nuevo. Siguen pendientes la licencia MIT y el nombre, y las personas para E9.

## F8 — Entorno completo (plan)

Rama `feat/f8-entorno` y ramas por subfase. Criterio de aceptación (PLAN §13): una escena en una intersección real de Toluca generada desde OSM, con atribución, y capturas de clima.

Estado de partida (inventario del 2026-10-16):

- **Ya existe:** el sol según fecha, hora y lugar; la niebla exponencial; el piso oscuro y menos rugoso con lluvia; las luminarias que brillan de noche; y las banquetas, líneas y pasos peatonales.
- **Falta:**
  - OSM;
  - la atribución;
  - las partículas de lluvia y granizo;
  - el piso mojado según `estado_superficie`. Hoy `poste` dice mojado y sale seco;
  - la niebla según `visibilidad`;
  - las luces reales de alumbrado y faros;
  - las fases del semáforo y una malla por cada señal;
  - las guarniciones, el camellón elevado y las líneas como dispositivo;
  - los árboles instanciados;
  - las texturas PBR;
  - las capturas de clima.

Subfases, cada una con su PR, pruebas y E6 cuando toque el visor:

1. **F8a, clima y superficie:**
   - piso mojado desde `estado_superficie`;
   - niebla según `visibilidad`;
   - lluvia y granizo como partículas por nivel de calidad;
   - parámetros de URL `clima` e `iluminacion` para las capturas;
   - capturas de niebla, granizo, lluvia de día y noche sin alumbrado;
   - ADR 0020.
2. **F8b, alumbrado y faros con luz real:** luminarias con tope por nivel de calidad, faros según `luces_encendidas` y estacionados apagados. Se vuelve a medir E6.
3. **F8c, dispositivos y vía completa:**
   - semáforo con la luz de su fase en el tiempo;
   - una malla por cada señal;
   - guarniciones, camellón elevado y líneas;
   - árboles instanciados.
4. **F8d, vía desde OpenStreetMap:**
   - Overpass a geometría para `ubicacion_real`;
   - escena de una intersección real de Toluca;
   - atribución ODbL en pantalla y registro en `data/SOURCES.md`.
5. **F8e, texturas y cierre:** texturas PBR CC0 de Poly Haven en `assets/ASSETS.md`, E6 con todo y el resumen de la fase.

Riesgos:

- **Presupuesto E6:** WebGL alta queda en 30.3 fps en `nocturno_lluvia`. Las luces y partículas se limitan por nivel de calidad y se vuelve a medir.
- **Overpass en producción:** respuesta externa y no determinista. Se decide en el ADR de F8d.

## F8 — Estado (2026-10-16)

Las ramas van una encima de otra y se fusionan en este orden, cada una con su PR y CI en verde:

1. **`feat/f8-entorno`, PR #20, F8a y F8b** (ADR 0020 y 0021):
   - clima, piso según el estado, niebla por visibilidad, lluvia y granizo;
   - faros y alumbrado con luz real;
   - CI en verde y capturas revisadas.
   - **Falta E6** antes de fusionar: hay que medir el rendimiento con la lluvia y las luces.
2. **`feat/f8c-dispositivos`, F8c** (ADR 0022):
   - semáforos con fase en el tiempo y una placa por señal;
   - rayas del manual de la SEDATU/SCT, guarniciones, camellón elevado y árboles instanciados.
   - **Faltan** el PR, las capturas que cambian y su revisión.
3. **`feat/f8d-osm`, F8d** (ADR 0023):
   - **Contrato y datos:** contrato 1.2.0 (fuente `mapa`, `lugar.red_vial`), `croquis-data osm` y la conversión de Overpass.
   - **Dibujo y física:** la red de OSM en 2D y 3D con atribución, y la revisión `fuera_de_la_via_del_mapa` en Python y TS (resultado 1.7.0).
   - **Escena `interseccion_toluca`:** la undécima. E7 compara 68,127 números en 11 escenas, sin diferencias de estructura.
   - Revisión visual en el navegador hecha: atribución visible, calles de OSM y semáforos en su lugar.
   - **Faltan** el PR y las capturas.
4. **`feat/f8e-texturas`, F8e** (ADR 0024):
   - **Pipeline:** texturas PBR CC0 de Poly Haven (asfalto, concreto y pasto) con `croquis-assets textures`. Descarga fijada por MD5, WebP de 512 px reconstruido byte a byte en CI y registro en `assets/ASSETS.md`.
   - **Calibración:** el visor escala cada textura para que su promedio sea el color y la rugosidad calibrados del material liso. La textura agrega detalle y relieve sin cambiar el tono (seco y mojado, día y noche).
   - **Calidad y captura:** solo en calidad media y alta; `__croquisReady` espera a que se apliquen.
   - **Evidencia local:** todos los pasos de CI en verde, incluidas las 203 pruebas del visor, `textures check` y pytest completo. Se revisaron las capturas en el navegador: cruce seco, alcance mojado con lluvia y Toluca al atardecer, comparada con la versión sin texturas, mismo tono.
   - **Faltan** el PR, las capturas que cambian en calidad media (CI) y su revisión.

**E6 con F8 completo (2026-10-16): no cumple en calidad media** (ADR 0025).

- **Resultado:** `nocturno_lluvia` quedó en 50.8 fps de promedio, contra ≥ 60. Alta y carga inicial sí cumplen. La corrida está en `eval/results/e6_performance_f8_antes.json`; el `e6_performance.json` oficial sigue siendo el de antes de F8.
- **Ya corregido en `feat/f8-entorno` y llevado por merge a F8c, F8d y F8e:**
  - Los paneles se volvían a dibujar 15 veces por segundo y causaban tirones de JavaScript.
  - De noche ya no se calcula la sombra de la luna: no se ve (`eval/results/e6_sombra_luna.json`) y cuesta un pase completo.
- **En `feat/f8e-texturas`:** se probó un corte de las texturas por nivel de mip. No se nota a la vista (`eval/results/e6_corte_texturas.json`), pero es más lento en la GPU de referencia, así que se revirtió.
- **Segunda corrida de E6 (2026-10-17, René, terminal aparte):** no cumple. Media queda en 55.7 fps y alta en 27.3, las dos en `nocturno_lluvia` (`eval/results/e6_performance_f8_corte_mip.json`). Las escenas con más suelo bajaron aunque el equipo rindió más: el corte por mip las hizo más lentas en la GPU de referencia y se revirtió (ADR 0024 y 0025).
- **Por qué no hay números nuevos:** durante la sesión la batería bajó de 34 % a 27 % estando conectada. La laptop limitó su rendimiento y las mediciones de tiempo dejaron de ser comparables.

**Cambio de criterio de René (2026-10-17, ADR 0026):**

- **La laptop es el piso, no el techo.** Hay cuatro niveles (baja, media, alta y ultra), elegidos por la GPU y con cambio manual.
- **Alta y ultra:** máxima calidad visual, sin recortes por la laptop.
- **Baja y media:** se ajustan a la laptop (media ≥ 60 y baja ≥ 30 fps), primero optimizando sin cambiar el aspecto.
- **E6:** mediana de 3 repeticiones, re-medición si hay tirones externos y condiciones de la prueba registradas.
- **Tercera corrida de E6 (sin el corte por mip):** no se usa como resultado. WebGPU en alta dio repeticiones contradictorias (~20 contra ~65 fps), y WebGL 2 en media tuvo 13–15 tareas largas por escena, contra 0–4 en la corrida anterior (`eval/results/e6_performance_f8_tercera.json`).

**Estado de `feat/f8f-calidad` (PR #24):**

- **Hecho:** cuatro niveles (ultra y elección por GPU); alta y ultra completos (sombra de la luna, sombras de focos, GTAO y resplandor); E6 robusto.
- **Decisiones de medición** (ADR 0026, decisión 6): un navegador nuevo por medición y modo de energía «Mejor rendimiento» durante E6, restaurado al terminar.
- **Línea base real de media**, con navegador nuevo, en «Equilibrado» y mediana de 3: `glorieta` 54.4, `nocturno_lluvia` 55.6, `frontal_curva` 59.3 y `alcance` 59.8 fps.
- **Qué cuesta en `glorieta`:** sin las texturas del entorno gana ~4 ms por cuadro. El reparto entre color, normal, rugosidad y ruido no se pudo separar en «Equilibrado».

- **Reparto del costo en media:** medido con `eval/e6_ab.mjs`, con variantes intercaladas e IC 90 %.
  - `glorieta`: MSAA 4× 4.75 ms, texturas 3.07 ms y sombras del sol 1.91 ms.
  - `nocturno_lluvia`: MSAA 4× 6.22 ms, texturas 3.97 ms y los dos focos de faros 3.12 ms.
- **Intentos sin cambio visible:**
  - Rama de los focos: descartada porque cambiaba la imagen.
  - SMAA en lugar de MSAA: sin ahorro significativo.
- **Decisión de René (ADR 0026, decisión 7):** media usa MSAA 2× y superficies sin textura; alta y ultra conservan todo.
- **Antes → después** en media, mismas condiciones: `nocturno_lluvia` 54.2 → 62.7, `frontal_curva` 58.1 → 79.2, `alcance` 59.5 → 86.0 y `glorieta` 59.9 → 85.4 fps (`eval/results/e6_media_decision7_*.json`).
- **Regla nueva en `CLAUDE.md`:** los ajustes solo de baja o media que cumplen §7.8 se deciden sin preguntar y se documentan con antes y después.

**E6 oficial (2026-10-17, René, terminal aparte; `eval/results/e6_performance.json`, commit `78a9a5d`): cumple.**

- **Mínimo entre las 11 escenas en modo automático:** baja 104.5 fps y media 69.8 (`poste`); carga inicial 3.13 MB.
- **Condiciones válidas:** conectada al inicio y al final, «Mejor rendimiento» durante la medición y «Equilibrado» restaurado. Se re-midieron 21 repeticiones por tirones externos; quedan registradas.

### Resumen para René (F8)

- **Qué quedó:** entorno completo con su ADR y sus pruebas.
  - Clima con niebla por visibilidad, lluvia, granizo y piso según su estado (ADR 0020).
  - Faros y alumbrado con luz real (ADR 0021).
  - Semáforos con fase, señales, rayas del manual, guarniciones, camellón y árboles instanciados (ADR 0022).
  - Vía real de OpenStreetMap con la escena de Toluca y atribución ODbL (ADR 0023).
  - Texturas PBR CC0 con tono calibrado (ADR 0024).
  - Cuatro niveles de calidad, con alta y ultra completos: GTAO, resplandor, sombras de focos y luz de luna (ADR 0026).
- **Rendimiento:** E6 cumple en la laptop (baja ≥ 30 y media ≥ 60). Las correcciones de rendimiento están en ADR 0025 y 0026.
- **Cómo probarlo:** `pnpm dev` y abrir `/visor`. Para forzar ambientes: `?escena=nocturno_lluvia&calidad=ultra` o `?escena=interseccion_toluca`, y `?clima=granizo` o `?iluminacion=noche_sin_alumbrado`.
- **Qué necesito de ti:** la computadora de demo, para medir alta y ultra (meta ≥ 60 fps; en «Bloqueado»).
- **Pendientes de F8 que siguen abiertos** (lista de arriba): OSM en producción, rayas y banquetas sobre OSM, semáforo peatonal, textura de grava, corte del camellón en cruces y texturas en caras verticales.

**Siguiente paso:** fusionar #20 a #24 en orden (cada uno con CI en verde) y empezar F9 con el plan de `docs/PROGRESS.md` (sección F9, que se agrega al empezar).

1. `pnpm --filter @croquis/web build; node eval/e6_performance.mjs` (~70 min) en `feat/f8e-texturas`. Se corre en una terminal de PowerShell aparte, fuera de Claude Code: dentro de Claude Code, un proceso largo en segundo plano se detiene cuando falta memoria.
2. Si `nocturno_lluvia` sigue por debajo de 60 fps en media, decidir con René qué entra en cada nivel de calidad. Es una decisión de alcance y no se toma sin él.

**Siguiente paso concreto:**

- Con E6 medido: fusionar #20 y abrir los PR de F8c y F8d en orden. Para cada uno, regenerar las capturas en CI, revisarlas y fusionar.
- Al final, el PR de F8e con sus capturas, E6 con las texturas (el peso de carga cuenta para el presupuesto de ≤ 8 MB) y el resumen de cierre de F8 para René.
- **Pendientes de F8:**
  - OSM en producción (consultar al crear una escena del usuario con coordenadas, con caché);
  - rayas y banquetas sobre las calles de OSM;
  - semáforo peatonal;
  - sombras de los focos en alta;
  - texturas en caras verticales (guarnición, barda) con proyección triplanar, si E9 muestra que hacen falta.
  - grava suelta: las manchas de ruido de F8a (ADR 0020) se ven como camuflaje en el acercamiento de `objeto_fijo_arbol`; conviene una textura de grava CC0 en su lugar;
  - corte del camellón en los cruces peatonales (refugio a nivel de calle), visto en la captura de `peaton_cruce`.

## F9 — Demo offline y exportaciones (plan)

**Criterio (PLAN §13):** la demo funciona sin red; E7 (paridad) y E8 (determinismo) en verde.

**Alcance (PLAN §3, §7, §13):**

- **Port TS completo del solver:** los módulos que faltan son `inversion.py` (876 líneas) y `montecarlo.py` (230). Ya existen en TS `consistency`, `pyrandom` (el generador de Python) y el resto.
- **Web Workers:** Monte Carlo e inversión corren fuera del hilo principal.
- **E7 sin exclusiones:** hoy `parity.test.ts` excluye los bloques `incertidumbre`, `inversion` y `consistencia`. En F9 se comparan todos, con la misma tolerancia (relativa 1e-6, absoluta 1e-5).
- **E8:** misma escena y semilla ⇒ mismo resultado bit a bit en Chromium, Firefox y WebKit (Playwright). Abarca el solver TS y el horneado de Rapier (restos, volcaduras, ragdolls).
- **Casos precargados y sin red:** las escenas canónicas, sus resultados, los modelos (cuerpos de MakeHuman, vehículos) y las texturas quedan en caché con un service worker. La demo abre y reconstruye sin conexión; la extracción con Claude es lo único que requiere red, y la interfaz lo dice.
- **Exportaciones**, siempre con la leyenda de reconstrucción ilustrativa (PLAN §10):
  - informe PDF generado en el navegador: croquis, línea de tiempo, parámetros con fuente, supuestos, rangos, banderas, semilla, hash de entradas y atribución de OSM cuando aplique;
  - video WebM con MediaRecorder, y MP4 con ffmpeg.wasm;
  - cuadros PNG;
  - escena glTF con `GLTFExporter`;
  - croquis 2D en SVG, PNG y PDF.

**Riesgo principal y decisión propuesta (ADR 0027):**

- **El problema:** `inversion.py` usa `scipy.optimize.least_squares` (región de confianza reflectiva con límites y pérdida `soft_l1`), además de `pinv` y `lstsq` de NumPy. No hay equivalente en el navegador, y dos optimizadores distintos no coinciden a 1e-6 si paran por número de evaluaciones o siguen caminos distintos.
- **Propuesta:** la referencia Python deja SciPy en la inversión y usa un optimizador propio, escrito en Python puro y portado línea por línea a TS:
  - Levenberg–Marquardt con límites (proyección) y pérdida `soft_l1` por mínimos cuadrados reponderados;
  - álgebra lineal densa pequeña (Cholesky o QR con pivoteo) también propia.
- **Así,** la paridad se prueba como en el resto del solver: mismo algoritmo, misma aritmética de doble precisión y mismo orden de operaciones.
- **Por qué no basta un optimizador «equivalente»:**
  - `fit_evidence` usa `max_nfev=40`, así que muchas veces el ajuste para por presupuesto y no por convergencia: el valor final depende del camino exacto.
  - Además, `_chord_refit` usa `lstsq` (solución de norma mínima por SVD) y `_laplace` usa `pinv`. Con jacobianos de rango deficiente, eso no lo reproduce una solución por ecuaciones normales.
- **Álgebra lineal propia:** SVD de Jacobi de un lado (las matrices son de unos cuantos residuos por ≤ 6 parámetros), con `lstsq` y `pinv` encima, idéntica en Python y TS. Se prueba contra NumPy con Hypothesis a 1e-12.
- **Detalles que el port debe copiar tal cual:** la caché de residuos redondea el punto a 9 decimales; el jacobiano es de diferencias hacia adelante con paso fijo por tipo (hacia atrás junto al límite); y los cuantiles son `statistics.quantiles(..., method="inclusive")`.
- **Cómo se valida el cambio de optimizador:**
  - Pruebas de propiedades (Hypothesis): el nuevo encuentra el mismo mínimo que SciPy en problemas sintéticos con solución conocida.
  - E3 se vuelve a correr completo con el optimizador nuevo, y la diferencia contra el E3 actual se reporta tal cual en el README.
- **Alternativa descartada:** comparar la inversión con una tolerancia más laxa que el resto. Rompe la regla de una sola tolerancia para E7 y esconde diferencias de camino.

**Orden de trabajo (ramas `feat/f9-*`):**

1. **Optimizador propio en Python con pruebas de propiedades;** la inversión lo usa; E3 de nuevo y regeneración de resultados (`reconstruct --check`).
2. **`inversion.ts` y `montecarlo.ts`:** paridad E7 sin exclusiones en las 11 escenas.
3. **Web Workers** para el solver: la interfaz no se congela durante Monte Carlo (prueba e2e que mide las tareas largas, como E6).
4. **E8:** script `eval/e8_determinism.mjs` con Chromium, Firefox y WebKit, resultado en `eval/results/e8_determinism.json` y paso en CI.
5. **Service worker y modo sin red:** prueba e2e con la red cortada (`context.setOffline(true)`).
6. **Exportaciones:** PDF, video, PNG, glTF y croquis, con pruebas que abren cada archivo generado y verifican que lleva la leyenda.

**Dependencias nuevas previstas** (se verifican en su documentación oficial y se registran en el ADR 0001 al instalarlas): un generador de PDF para el navegador, `@ffmpeg/ffmpeg` para MP4 y el `GLTFExporter` de three.js (ya incluido).

**Paso 4 — E8 (2026-10-17, rama `feat/f9-e8`, ADR 0029):**

- **Qué se midió primero:** con `Math` nativo, el solver daba el mismo resultado en Chromium, Firefox y WebKit en 8 de 11 escenas. Firefox difería en `frontal_curva`, `glorieta` y `motociclista` desde el sexto decimal (`eval/results/e8_determinism_antes_dmath.json`).
- **Causa:** el estándar deja a cada motor la precisión de `Math.sin`, `cos`, `atan2`, `exp`, `log`, `hypot`, `pow`, etc. En el horneado, el ragdoll del motociclista también difería en Firefox en el último bit de `k` y de la distancia (`Math.hypot`).
- **Qué se hizo:**
  - `packages/solver-ts/src/dmath.ts`: port de fdlibm 5.3 (`sin`, `cos`, `tan`, `atan`, `atan2`, `acos`, `exp`, `log`) y `hypot`/`hypotN` con el algoritmo de V8. Es igual a `Math` de V8 bit a bit (pruebas con tabla de bits y propiedades), así que Chromium no cambia.
  - `** 1.5` → `q·√q`, `pow2` exacto en `ratioToDouble` y `√` en la distancia a segmento de `red-vial.ts`.
  - `packages/viewer/src/dthree.ts`: `quatFromAxisAngle`, `applyAxisAngle` y `slerp` de three.js r186 sobre `dmath`. Lo usan los archivos del horneado: restos, volcaduras, ragdolls, posturas y daño. El visor depende ahora de `@croquis/solver-ts` para usar `dmath`.
  - Regla de ESLint en el solver y en esos archivos: prohíbe `Math` del motor, `**` no entero y los ayudantes trigonométricos de three.js.
  - `eval/e8_determinism.mjs` empaqueta con esbuild el solver y el horneado (`eval/e8_hornear_entry.mjs`) y los corre en los tres navegadores con `page.route`; `--esperado` y `--check` para CI. Trabajo nuevo de CI: «E8 (mismo resultado en Chromium, Firefox y WebKit)».
  - `eval/e8_costo_dmath.mjs`: costo por función y del solver completo contra el commit anterior (800d41b), y comprobación de que en V8 el resultado no cambia.
  - Pendiente del paso 3: prueba e2e de que el cálculo completo no bloquea el hilo principal. Corre el worker del visor en una página sin 3D con la escena más costosa (`interseccion_toluca`) y exige que el cálculo dure más de 500 ms y que el mayor hueco entre latidos del hilo principal (cada 10 ms) sea menor que la mitad del cálculo.
- **Evidencia:**
  - `node eval/e8_determinism.mjs` → `{"cumple":true,"solver":"11/11","horneado":"11/11","igual_por_calidad":true}` (commit e840b4f).
  - `node eval/e8_costo_dmath.mjs --rondas 5` → total 9,064 → 11,075 ms (×1.222), `resultado_identico_en_v8: true`.
  - `pnpm lint`, `pnpm typecheck`, `pnpm test` y `pnpm format:check` en verde.
- **Instalado:** `esbuild` 0.28.2 como dependencia de desarrollo de la raíz (ADR 0001), y Firefox y WebKit de Playwright en `D:\dev-cache\ms-playwright`.

**Paso 5 — Demo sin red (2026-10-17, rama `feat/f9-offline`, ADR 0030):**

- **Service worker con Serwist 9.5.13.** Es la opción de la guía oficial de PWA de Next.js para Turbopack.
  - `src/sw.ts` define la precarga, con los parámetros de `/visor` ignorados salvo `_rsc`, `/` como respaldo y `/api` fuera.
  - `src/app/serwist/[path]/route.ts` lo genera en `next build`.
  - Se registra después de `load` y con el navegador ocioso.
  - Una versión nueva espera a que se cierren las pestañas.
- **El worker del solver deja el arranque de Turbopack.**
  - **El problema:** su configuración viaja en `#params=` y se pierde al servirlo desde la caché. Sin red, la escena propia fallaba con «Missing worker bootstrap config».
  - **La solución:** `apps/web/scripts/build-worker.mjs` lo empaqueta en `public/workers/reconstruct.js` antes de `next build` y `next dev`. El archivo está en `.gitignore`.
- **`/relato` sin red:** aviso y botón desactivado (`useEnLinea`), con prueba unitaria.
- **Playwright:** `serviceWorkers: "block"` global, porque `page.route` no ve lo que atiende un service worker. `sin-red.spec.ts` lo permite.
- **Evidencia:**
  - **Precarga:** `node eval/f9_precarga.mjs` → `{"cumple":true,"entradas":67,"mb_archivos":11.05,"faltan":0}`.
  - **Costo:** el A/B en E6 (con el service worker contra bloqueado) no muestra costo medible en media. En baja con WebGPU cuesta 0.10 ms por cuadro (IC 90 % 0.05 a 0.98). Ver la tabla del ADR 0030.
  - **Pruebas:** e2e `sin-red`, `visor-propia` y `relato` en verde; lint, tipos y unitarias en verde.
  - **WebGPU en media:** dio 37 fps en las dos variantes (GPU Intel; WebGL 75.2). Queda anotado para la próxima corrida completa de E6.
- **Instalado:** `serwist` 9.5.13, `@serwist/turbopack` 9.5.13 y `esbuild` 0.28.2 en `apps/web` (dev, ADR 0001). También `e6_ab.mjs` acepta la variante de contexto `_serviceWorkers`.

**Paso 6a — Cuadros PNG y glTF (2026-10-17, rama `feat/f9-exports`, ADR 0031):**

- **Leyenda compartida:** `packages/scene-schema/src/legend.ts` (`legendFor`, `legendLines` y `legendString`). La web la reexporta.
- **Visor:**
  - `SceneViewer` recibe `onExport` y entrega `captureFrame`, que dibuja un instante con `advance` y copia el lienzo en la misma tarea, y `exportGlb`.
  - `packages/viewer/src/export/`: `png.ts` (iTXt UTF-8 con CRC-32), `legend-band.ts` (franja con la marca), `capture.ts` (PNG con la marca) y `gltf.ts` (copia con `SkeletonUtils`, materiales clásicos y animación de posición, rotación, escala y pesos de daño a 30 cuadros por segundo).
- **Web:** panel «Exportar» (`export-panel.tsx`) y `lib/download.ts`.
- **Evidencia:**
  - **Unitarias:** 8 nuevas del viewer (PNG; glTF de `volcadura` y del peatón con esqueleto) y 3 de la leyenda.
  - **e2e:** `exportar.spec.ts` (2), que abre el PNG y el `.glb` descargados.
  - **WebGPU:** revisión local con GPU real. WebGPU y WebGL 2 dan el mismo cuadro a 1920 × 1080 con la marca.
  - lint, tipos y pruebas de todos los paquetes en verde.

**Paso 6b — Video (2026-10-17, rama `feat/f9-video`, ADR 0031):**

- **Video** (`packages/viewer/src/export/video.ts`): `renderVideo` usa WebCodecs con Mediabunny (MP4 con H.264 primero; WebM con VP9 primero) y cae en `recordWithMediaRecorder` si no hay WebCodecs.
  - **Cómo se recorre:** `captureSequence`, en el visor, cambia el tamaño una vez y dibuja cada instante k/fps.
  - **Respaldo:** `retimeWebm` vuelve a fechar la grabación de MediaRecorder sin recodificar.
- **Panel:** formato, tamaño (720p, 1080p, 4K), cuadros por segundo (24, 30, 60), avance y cancelar.
- **Defectos que encontraron las pruebas:**
  - **El respaldo grababa solo la cabecera.** El ciclo no cedía el hilo cuando dibujar tardaba más que un periodo.
  - **El respaldo perdía un cuadro de 124.** MediaRecorder codifica en tiempo real con la CPU ocupada. Ahora espera un periodo completo después de cada cuadro y avisa si aun así se pierden.
  - **Esperar el evento `start` bloqueaba.** Chrome no lo emite hasta recibir un cuadro; se descartó.
- **Evidencia:**
  - `exportar-video.spec.ts`: 3 en verde; el respaldo, 3 de 3 repeticiones con 124 cuadros.
  - Unitarias del video en verde.
- **Instalado:** `mediabunny` 1.61.6 (viewer; dev de web para las pruebas), registrado en ADR 0001.
- **Observación:** en una corrida de `pnpm test` con todos los paquetes en paralelo, `extraction/src/pipeline-parity.test.ts` (1,264 relatos) falló una vez en la laptop. Sola y en la siguiente corrida completa pasó (816 de 816). No se tocó `extraction`. Queda anotado por si se repite (posible límite de 30 s con la máquina cargada).

**Paso 6c — Croquis exportable (2026-10-17, rama `feat/f9-croquis-export`, ADR 0031):**

- **`croquis-2d`:**
  - **Modo `standalone` del componente `Croquis`:** `xmlns`, tamaño en píxeles, fondo como rectángulo y sin edición.
  - **Leyenda compartida y legible:** la de `@croquis/scene-schema` (texto, y semilla con el hash) sobre una franja clara.
  - **Barra de escala nueva:** `scaleBarMeters`.
  - **`croquisSvg`:** en la subruta `@croquis/croquis-2d/export`.
- **Web:**
  - **Botones en el croquis:** SVG, PNG y PDF.
  - **`lib/croquis-export.ts`:** el PNG a 2× con `iTXt`.
  - **`lib/pdf.ts`:** pdfmake con la marca al pie de cada página y en los metadatos.
- **Evidencia:**
  - **Pruebas:** 6 unitarias nuevas en `croquis-2d` y 3 e2e que abren cada archivo (el PDF con pdf.js).
  - **Revisión visual del PDF:** se corrigió la legibilidad de la marca sobre el asfalto con una franja clara.
- **Instalado:**
  - **En `apps/web`:** `pdfmake` 0.3.11 y, como dev, `@types/pdfmake` 0.3.3 y `pdfjs-dist` 6.4.299.
  - **La fuente:** Roboto 3.014 (OFL 1.1), registrada en `assets/ASSETS.md`.

**Paso 6d — Informe PDF (2026-10-17, rama `feat/f9-informe`, ADR 0031):**

- **`lib/informe.ts`:** `informeContenido` es una función pura que se prueba sin navegador; `informePdf` usa pdfmake y el croquis vectorial.
- **Textos compartidos:** `lib/textos-resultado.ts` concentra los textos de los paneles (clases, parámetros, fuentes, hora de reloj, evidencia y estimaciones) y `campoIncierto`, que dice en palabras los datos inciertos del Monte Carlo.
- **Visor:** botón «Informe PDF» en «Exportar». En la escena propia espera el resultado completo.
- **Evidencia:**
  - **Pruebas:** 8 unitarias nuevas (informe y datos inciertos) y una e2e que abre el PDF con pdf.js.
  - **Revisión visual** de las dos páginas.
  - **Correcciones de esa revisión:** el punto doble en la fecha y las rutas internas en los supuestos.
- **e2e locales:** viewer y exportaciones, 26 en verde.

### Resumen para René (F9)

- **Qué quedó:**
  - **Sin red:** la demo funciona sin internet (service worker). Solo entender el relato con Claude pide red, y la página lo dice.
  - **En el navegador:** el solver completo (Monte Carlo e inversión) corre en un Web Worker, con paridad con Python (E7) y el mismo resultado en Chromium, Firefox y WebKit (E8). Tu escena del relato o del croquis se ve en 3D.
  - **Exportaciones:** informe PDF, video MP4 o WebM, cuadros PNG, escena glTF animada y croquis en SVG, PNG y PDF, todos con la marca de reconstrucción ilustrativa, la semilla y el hash.
- **Cómo probarlo:**
  - **El visor:** en https://croquis-sage.vercel.app/visor, elige una escena y usa «Exportar» (informe, video, cuadro y glTF).
  - **El croquis:** en /croquis, usa SVG, PNG o PDF, o «Ver en 3D».
  - **Sin red:** abre la demo una vez con red, desconéctate y recarga.
- **Qué necesito de ti:** nada nuevo para F9. Sigue pendiente la computadora de la demo para medir alta y ultra (E6) y las pruebas con personas (E9).

**Pendientes de F8 que siguen abiertos:** OSM en producción, rayas y banquetas sobre calles de OSM, semáforo peatonal, textura de grava, corte del camellón en cruces y texturas en caras verticales. Las sombras de los focos ya están en alta y ultra (ADR 0026).

## F10 — Validación del daño contra autos reales (plan)

**Criterio (PLAN §13):** E5 publicado con tamaño de muestra, error por tipo de impacto contra las dos líneas base y galería de comparaciones con las fotos reales. Corre en la laptop, sin software con licencia.

**Qué existe (revisión del 2026-10-17):**

- **NHTSA** (`data/processed/nhtsa/vtb_tests.csv`, `itv_tests.csv`):
  - **Medidas:** perfil medido DPD1–DPD6, largo del daño L, desplazamiento D del centro, aplastamiento máximo y código CDC.
  - **Cobertura:** 2,820 pruebas contra barrera con seis puntos y L. En las de impactor (laterales y traseras) hay que quitar las filas de la barrera móvil.
  - **Fotos:** `get-multimedia-files/{prueba}` da fotos con nombre descriptivo («Post-Test Front View…») y el reporte PDF. Las pruebas viejas no traen fotos.
- **CISS** (`data/processed/ciss/e3_vehiculos.csv`): 8,975 vehículos con C1–C6 y L. Falta la posición del daño en la cara (`FIELDLD`, `CDCLONGLAT`, `CDC`); se vuelve a extraer de los zips que ya están en `data/raw/ciss/`.
- **Croquis:**
  - **Solver:** calcula el perfil (`perfil_m`, `ancho_m`, `centro_m`) desde la energía, la rigidez por clase y la forma según la zona del CDC.
  - **Visor:** deforma la malla y ya la mide con `measureCrushProfile` (prueba en `damage.test.ts`).
  - **Línea base uniforme:** existe en el solver (`uniform_crush_for_energy`).

**Definiciones (se fijan antes de medir, en el ADR 0032):**

- **Tipos de impacto:** frontal completo, frontal desplazado, lateral, alcance (trasero) y poste.
- **Reproducción:** cada caso se arma como escena de Croquis con la misma clase, masa, velocidad, ángulo y obstáculo (barrera rígida, barrera desplazada, poste o barrera móvil); en CISS, la energía del ΔV del EDR. El solver TS calcula el daño, el visor deforma la malla y el perfil se mide sobre la malla en las mismas seis estaciones donde se midió el vehículo real (D ± L/2).
- **Métricas por caso:**
  - error por punto (C1–C6, cm);
  - error en profundidad máxima;
  - error en ancho dañado (donde el aplastamiento pasa de 2 cm);
  - error en área del perfil.

  Se reportan por tipo de impacto, con mediana, media e IC del 90 % por bootstrap con semilla.

- **Líneas base** (PLAN §8):
  - **Deformación uniforme en la zona de impacto:** la misma energía repartida en profundidad constante sobre el ancho dañado.
  - **Deformación lineal simple:** perfil triangular con la misma energía, máximo en el centro del daño y cero en los bordes.
- **Desarrollo y test:**
  - **CISS:** 2017–2021 son de desarrollo y 2022–2024 de test, como en E3.
  - **NHTSA:** partición determinista por hash del número de prueba con semilla, 60/40 y estratificada por tipo.
  - **Congelado:** la lista del test se versiona con su SHA-256 antes de cualquier medición y no se vuelve a tocar.
  - **Ajuste:** caída, ancho y arrugas (y la elección de forma por zona del CDC) se ajustan solo con desarrollo.

**Orden de trabajo (ramas `feat/f10-*`):**

1. **Inventario:**
   - en `nhtsa_ctd.py`, descargar con caché la lista de multimedia de cada prueba candidata, sin las fotos todavía;
   - en `ciss.py`, extraer D, la zona horizontal y el CDC completo;
   - `croquis-eval e5-inventario` → `eval/results/e5_inventario.json` y una sección E5 en `docs/data.md` con el tamaño de muestra por fuente y tipo, y cuántos casos tienen foto útil.
2. **Partición congelada y ADR 0032:** métricas, líneas base y partición. La lista del test y su hash quedan versionados.
3. **Reproductor en TS** (`eval/js`): escena → solver TS → malla deformada → perfil medido, más las dos líneas base. Pruebas unitarias del reproductor con casos sintéticos de solución conocida.
4. **Desarrollo:** medición y ajuste de la deformación solo con desarrollo; cada cambio, con sus números de antes y después.
5. **Test:** una sola corrida → `eval/results/e5.json`, la fila de E5 en el README y PROGRESS.
6. **Galería** (PLAN E5 c):
   - **Fotos:** se descarga solo la foto posterior a la prueba del lado dañado, para una muestra del test estratificada por tipo, en `data/raw`.
   - **Render:** con la misma vista, generado con Playwright.
   - **Publicación:** derivados reducidos versionados, página o documento de galería con la marca ilustrativa, y licencia y fuente en `data/SOURCES.md`.

**Riesgos:**

- **Llamadas a la API:** la lista de multimedia es una llamada por prueba (~5,500). Va con caché, pausas y reintentos.
- **Espacio en la laptop:** las fotos pesan ~2 MB y se guardan en `D:`, solo las necesarias.
- **CISS sin velocidad:** CISS no trae la velocidad de impacto. Se usa la energía del ΔV del EDR (como E3), así que E5-CISS mide la forma y el reparto, no la cinemática.

**Paso 1 — Inventario (2026-10-17, rama `feat/f10-inventario`):**

- **Lista de multimedia:** `croquis-data nhtsa media` descargó la de las 5,274 pruebas con perfil medido completo, sin fallas.
  - **Hallazgo:** casi todos los laboratorios suben las fotos numeradas (`v10050P009.jpg`). La vista de cada número está en la lista de fotografías del reporte PDF, comprobado en la prueba 10050.
  - **Consecuencia:** los reportes (varios MB cada uno) se leerán solo para la muestra de la galería.
- **CISS:** columnas nuevas con la batalla, el CDC completo, la zona horizontal, el centro del daño D y CMAX. La tabla de E3 se regeneró (`ciss build --check` al día) y E3 no cambia: lee las columnas por nombre.
- **Casos e inventario:**
  - `eval/croquis_eval/e5_casos.py`: casos y tipo de impacto, con reglas escritas antes de medir.
  - `e5_inventario.py`: conteos, estado de las fotos y la convención de D comprobada contra `FIELDLLOCATION`.
- **Evidencia:** `uv run croquis-eval e5-inventario` y 28 pruebas nuevas (multimedia, casos e inventario); ruff, pyright y pytest de `data` y `eval` en verde.

**Paso 2 — Método y partición congelada (2026-10-17, rama `feat/f10-particion`, ADR 0032):**

- **ADR 0032**, escrito antes de medir:
  - **Reproducción:** misma etapa de daño que la reconstrucción y misma malla del visor. Croquis no recibe el L ni el D medidos.
  - **Métricas:** error por punto, profundidad máxima, ancho y área, por tipo, con IC del 90 % por bootstrap.
  - **Líneas base:** uniforme y triangular, con la misma energía, ancho y centro.
  - **Exclusiones, partición y galería.**
- **Partición** (`eval/croquis_eval/e5_particion.py`, `croquis-eval e5-particion`):
  - **NHTSA:** por vehículo (marca, modelo y año), para que un auto no caiga en los dos lados. 852 vehículos tienen más de una prueba. El 40 % de los vehículos va a test.
  - **CISS:** por año, como E3.
  - **Congelada:** archivo con SHA-256 fijo, `-text` en `.gitattributes` y fuera de Prettier. Hay pruebas de que coincide con su hash, de que los datos la reproducen y de que nunca parte un vehículo.

**Paso 3 — Reproductor en TS (2026-10-18, rama `feat/f10-reproductor`):**

- **`eval/js/e5/reproducir.ts`:** reproduce cada caso con la etapa de daño de la reconstrucción del solver TS:
  - **Barreras:** `planarImpact` con la PDOF del caso.
  - **Postes:** `narrowObject`.
  - **Barrera móvil:** con el criterio de E2.
  - **CISS:** la energía del ΔV del EDR, repartida por rigidez.
  - **Medición:** la malla del visor se mide en las estaciones del vehículo real. Las dos líneas base comparten energía, ancho y centro.
  - **Exportes del solver:** `crushShapeAndWidth`, `crushCenter` y sus constantes de impacto, sin cambio de comportamiento.
- **`eval/js/e5_dano.ts`:** agrega por fuente y tipo, con IC del 90 % por bootstrap y diferencias pareadas. El test solo corre con `--test-final`. Si hay cambios sin commit, el commit del resultado lleva el sufijo `-modificado`.
- **Reglas de validez, añadidas al ADR 0032 antes de cualquier corrida del test:**
  - centinelas de la fuente (perfiles de 9999 mm, L de 100 m, ancho −10 mm, masa 0);
  - zona «9» de CISS → la zona por defecto del solver;
  - barreras móviles fuera de las dos de E2: una plana rígida de cualquier masa se reproduce, y las caras deformables sin calibrar se excluyen y se cuentan.
- **Pruebas:**
  - el reproductor con solución conocida: energía, orden de C1–C6, estaciones, y la ida y vuelta en frente y costado con error < 2 cm;
  - la regla de adopción del ajuste;
  - la clasificación de barreras en Python.

**Paso 4 — Desarrollo y ajuste (2026-10-18, ADR 0033):**

- **Hallazgos** (ADR 0033):
  - **La malla no es la fuente del error:** reproduce el perfil del solver con una mediana por zona de 0.04 a 0.31 cm por estación, salvo frente/trasera C con la regla nueva (0.86 cm); el p95 es de a lo más 1.47 cm (`e5_desarrollo.json`, `diagnostico_desarrollo`).
  - **CISS mide frente y trasera de esquina a esquina de la defensa:** D = 0 en 3,600 de 3,609 casos y la mediana de L va de 0.75 a 0.80 del ancho.
  - **Diferencia de convención de energía:** E2 calibró con ½ m ΔV² y el solver usa la energía disipada. Explica −4.3 cm de aplastamiento medio en NHTSA frontal, que está dentro de muestra; con la de CRASH3 serían +0.4 cm (`uv run croquis-eval e5-energia` → `e5_convencion_energia.json`). No se cambia: CISS y E3, que son choques reales, no tienen sesgo con la convención actual. Queda como límite de E5-NHTSA.
- **Ajuste** (`eval/js/e5_ajuste.ts` → `eval/results/e5_ajuste.json`):
  - **Candidatos:** ancho igual a la mediana medida, con las cinco formas de Croquis o la empírica de desarrollo.
  - **Regla de adopción:** se adopta solo si ninguna métrica empeora.
  - **Cambian:** frente/trasera C (uniforme, 0.89 del ancho) y costados D (centro, 0.62), P (centro, 0.52), Z (uniforme, 0.37) y B (uniforme, 0.21).
  - **Se quedan como estaban:** las demás zonas del frente y la trasera, porque con el ancho real el error por punto empeoraba.
  - **Código:** la regla es una tabla en el solver Python y en el port TS, con pruebas en los dos.
- **Antes y después en desarrollo** (medianas en cm; `e5_desarrollo_antes_ajuste.json` en `1fb05ad`, `e5_desarrollo.json` en `54cba9f`):

  | Fuente y tipo            | Métrica            | Antes | Después |
  | ------------------------ | ------------------ | ----- | ------- |
  | CISS lateral             | por punto          | 4.99  | 4.67    |
  | CISS lateral             | ancho              | 93.43 | 78.67   |
  | CISS lateral             | área               | 6.33  | 5.90    |
  | NHTSA lateral            | profundidad máxima | 8.96  | 7.45    |
  | NHTSA lateral            | ancho              | 65.73 | 57.27   |
  | NHTSA frontal desplazado | profundidad máxima | 14.16 | 14.29   |
  | NHTSA frontal desplazado | ancho              | 24.24 | 24.83   |

  Los demás tipos no cambian. El frontal desplazado de NHTSA empeora poco y se reporta tal cual.

- **Lo que dice el desarrollo, sin el test:**
  - Croquis no le gana en todo a las líneas base.
  - **Lineal simple:** con la misma energía, ancho y centro, tiene menor error en la profundidad máxima en NHTSA (8.76 contra 11.47 cm) y en el ancho de CISS (48.87 contra 55.53 cm).
  - **Croquis:** gana en el error por punto en CISS (6.33 contra 6.66 de la uniforme y 7.21 de la lineal).
  - El test dirá lo que sea y se publica igual.
- **Regenerados:**
  - **Resultados de las escenas:** cambian solo el perfil y el ancho del daño; las trayectorias son idénticas.
  - **E8:** sigue cumpliendo, 11/11 en solver y horneado y en los tres navegadores, con hashes nuevos.
  - **E7:** la paridad no cambia; solo variaron los tiempos, por la carga de la máquina, así que se conserva el resultado versionado.
- **Incidente:** el sistema detuvo una corrida por falta de memoria. Se repitió una a la vez, sin otros procesos pesados.
- **Corrección:** tres números de este paso salieron primero de análisis sueltos: la fidelidad de la malla, el D de CISS y el sesgo por la convención de energía. Ahora salen de scripts versionados (`e5_dano.ts` en desarrollo y `croquis-eval e5-energia`). Los valores medidos corrigen lo que decían antes: la fidelidad en frente/trasera C es de 0.86 cm, no ≤ 0.3, y D vale 0 en 3,600 de 3,609 casos, no en todos.
- **CI:** cambió una sola referencia visual, `lateral_interseccion` con daño, que se regeneró en Linux y se revisó a ojo. El daño lateral de la pickup ahora se reparte en 0.62 del largo y es menos profundo (13.5 → 10.9 cm). Por eso la cámara de daño, que enfoca el aplastamiento mayor, muestra ahora el frente del hatchback. PR #44 fusionado con CI en verde.

**Paso 5 — Test de E5, una sola corrida (2026-10-18, rama `feat/f10-test`):**

- **Comprobaciones antes de correr:**
  - `e5-particion --check` en verde;
  - los casos reexportados son idénticos (mismo SHA-256);
  - el árbol estaba limpio en `e74d971` (main con el PR #44).
- **Corrida:** `pnpm --filter @croquis/eval-js e5 -- --test-final` → `eval/results/e5.json`. Fueron 5,613 casos, de los que se evaluaron 5,260, en 1,145 s. No se volvió a correr.
- **Resultado** (medianas en cm; detalle por tipo, IC y diferencias pareadas en el JSON y en el README):

  | Fuente             | Métrica            | Croquis  | Uniforme | Lineal simple |
  | ------------------ | ------------------ | -------- | -------- | ------------- |
  | CISS (3,208 casos) | por punto          | **7.50** | 7.69     | 8.03          |
  | CISS (3,889)       | profundidad máxima | 9.77     | 9.66     | **8.81**      |
  | CISS (3,889)       | ancho              | 52.24    | 50.57    | **45.91**     |
  | CISS (3,889)       | área (cm·m)        | **6.63** | 6.79     | 6.97          |
  | NHTSA (1,371)      | profundidad máxima | 11.38    | 11.99    | **8.71**      |
  | NHTSA (1,371)      | ancho              | 32.51    | 35.40    | **30.34**     |
  | NHTSA (1,371)      | área (cm·m)        | 13.76    | 13.98    | **13.22**     |

- **Pendiente** (ya no se puede ajustar con este test): la lineal simple predice mejor la profundidad máxima y el ancho, porque los perfiles reales tienen un pico más marcado que las formas de Croquis.
  - **Qué haría falta:** un modelo de forma con el pico más marcado.
  - **Cómo validarlo:** con datos que el test no haya visto, por ejemplo CISS 2025 cuando se publique, o una partición nueva registrada antes de medir.
  - **Poste:** queda peor que la uniforme en NHTSA (39 pruebas, IC amplio).

### Resumen para René (F10, pasos 3 a 5)

- **Qué quedó:** E5 medido.
  - **Cómo se mide:** cada auto real se reproduce con el mismo cálculo de daño que la reconstrucción y la misma malla del visor, y se mide en los puntos donde se midió el auto real.
  - **Muestra del test:** 5,260 casos (1,371 de NHTSA y 3,889 de CISS).
  - **Croquis mejora a las dos líneas base:** en el perfil punto por punto y en el área.
  - **Croquis queda peor:** en la profundidad máxima y el ancho, donde gana el perfil triangular.
  - **Publicación:** el resultado se publica tal cual en el README.
- **Cómo probarlo:**
  1. `uv run croquis-eval e5-casos`.
  2. `pnpm --filter @croquis/eval-js e5` para el desarrollo. El test ya se corrió y no se repite.
  3. `uv run croquis-eval e5-energia`.
- **Qué necesito de ti:** nada para el paso 6, la galería.

**Paso 6 — Galería (2026-10-18, rama `feat/f10-galeria`):**

- **`eval/croquis_eval/e5_galeria.py`** (`uv run croquis-eval e5-galeria` → `eval/results/e5_galeria.json`):
  - toma una muestra con semilla del test de NHTSA, 3 por tipo, entre las pruebas que Croquis reproduce;
  - busca la foto posterior de la cara dañada, por el nombre del archivo o en la lista de fotografías del reporte PDF;
  - guarda derivados de 960 px sin metadatos.
- **Hallazgos al armarla:**
  - **Nombres de archivo:** en las pruebas viejas llevan el número de la prueba con ceros a la izquierda (`v04887P007.jpg`).
  - **Números de foto:** el del reporte no siempre es el del archivo. Por eso hay revisión visual versionada (`eval/e5/galeria_revision.json`), con 6 fotos rechazadas: anteriores a la prueba, de maniquíes o de la parte de abajo.
  - **Reportes ilegibles:** hay algunos que son archivos de Word y otros truncados; se cuentan como ilegibles.
- **Renders** (`pnpm --filter @croquis/eval-js e5:galeria`):
  - el vehículo con la malla, los materiales y la pintura dañada del visor (`vehicleMaterials` ahora se exporta), con el daño que predice Croquis;
  - desde la vista de la foto, con la leyenda ilustrativa;
  - en Chromium con SwiftShader.
- **Resultado:** 9 pares (3 frontales, 3 laterales y 3 de poste). En frontal desplazado y alcance no hay foto verificable: casi ninguna prueba del test trae fotos, y las dos del desplazado que se encontraron eran de otra vista.
- **Lectura cualitativa:**
  - **Frontales:** Croquis deforma mucho menos que los autos reales, lo que coincide con E5.
  - **Laterales y postes:** el lugar y la forma del hundimiento se reconocen.
- **Fuentes:** fila nueva en `data/SOURCES.md` (reportes y fotos de NHTSA, datos públicos del gobierno de EE. UU.).
- **Pruebas:** la lectura de la lista de fotografías, la vista que corresponde a cada cara y los nombres de archivo con y sin ceros.

### Resumen para René (F10)

- **Qué quedó:** E5 completo.
  - **Medición:** cada auto real se reproduce con el mismo cálculo de daño y la misma malla del visor, y se mide en los puntos reales. Hay 5,260 casos en el test congelado.
  - **Resultado:** Croquis mejora a las dos líneas base en el perfil punto por punto y en el área. Pierde contra el perfil triangular en la profundidad máxima y el ancho.
  - **Publicación:** todo está en el README, con su lectura honesta, y la galería de fotos reales junto a Croquis está en `docs/galeria-e5/README.md`.
- **Cómo probarlo:**
  1. `uv run croquis-eval e5-casos`.
  2. `pnpm --filter @croquis/eval-js e5` para el desarrollo; el test no se vuelve a correr.
  3. `uv run croquis-eval e5-galeria` y `pnpm --filter @croquis/eval-js e5:galeria` para la galería.
- **Qué necesito de ti:** nada para F10. Siguen pendientes la computadora de demo (E6 en alta y ultra) y las pruebas con personas (E9).

## F11 — Producto final (plan)

**Criterio (PLAN §13):**

- página de historia, recorrido técnico, README completo y despliegue en Vercel (preview y producción);
- E9 con usuarios reales y guiones de video;
- el checklist del README (§15) completo con enlaces y el sitio en vivo.

**Orden de trabajo (ramas `feat/f11-*`):**

1. Historia y recorrido técnico (ADR 0034).
2. Demo «Tú eres…» con casos precargados sin servidor.
3. README contra el checklist de §15, con todos los enlaces.
4. Guiones de los tres videos en `docs/guiones/`: presentación, demo y recorrido técnico.
5. Kit de E9 listo para que René lo corra: protocolo, consentimiento, tareas, SUS e instrumentación del tiempo hasta la primera reconstrucción. La corrida con personas sigue «Bloqueado — necesita a René».
6. Pendientes abiertos de F8.

**Paso 1 — Historia y recorrido técnico (2026-10-18, rama `feat/f11-recorrido`, ADR 0034):**

- **`/recorrido`:** E1–E9 con barras generadas desde `eval/results/`.
  - La mejor barra se marca aunque no sea Croquis.
  - Cada evaluación enlaza su resultado.
  - E9 aparece como pendiente.
- **`/historia`:** sigue a una persona ficticia en la escena de Toluca.
  - **Datos de ATUS:** salen de `atus_summary.json`.
  - **CROQUIS letra por letra:** cada letra enlaza a su parte del producto.
  - **Imágenes:** dos capturas del visor en calidad alta (`scripts/capturas-historia.mjs`).
  - **Cierre:** «Lo que Croquis no es».
- **Generador y CI:** `apps/web/scripts/build-paginas.mjs`, con `--check` en CI (`pnpm --filter @croquis/web generate:check`).
- **Portada:** enlaza las dos páginas.
- **Sin red:** las dos páginas y sus imágenes entran a la precarga.
  - **Precarga medida de nuevo:** 80 entradas y 13.9 MiB, contra 67 y 11.05 en F9.
  - **Desglose por biblioteca** (`mib_por_modulo`): Rapier 4.33, three 1.21, pdfmake 1.01, Mediabunny 0.75 y las imágenes de la historia 0.14 MiB.
  - **De dónde sale el crecimiento:** sobre todo de las exportaciones de F9, que llegaron después de esa medición.
- **Pruebas:**
  - unitarias de formato y gráficas, incluida la que dibuja cada gráfica generada;
  - e2e de las dos páginas: textos, datos, imágenes cargadas, sin errores de consola y la mejor barra marcada en E3;
  - `sin-red` sigue en verde.

**Paso 2 — Demo «Tú eres…» (2026-10-18, rama `feat/f11-demo`, ADR 0035):**

- **Casos:** `pnpm --filter @croquis/extraction demo` → `apps/web/src/data/demo.json`, con `demo:check` en CI.
  - Son seis relatos del dev de Relatos-MX (alcance, moto, objeto fijo, peatón, volcadura y ciclista), pasados por el pipeline TS de producción con la respuesta grabada de Claude Sonnet.
  - Al generarlos, el verificador no corrigió ningún campo, y cada caso trae 3 preguntas en la primera ronda.
- **`/demo`:** el visitante elige el relato y ve cada campo con su origen (del relato, supuesto o por omisión) y la cita de donde salió.
  - **Preguntas:** las contesta en el navegador. `src/lib/responder.ts` ahora lo comparten la ruta del servidor y la demo.
  - **Croquis y 3D:** abre el croquis o el visor 3D con la escena propia, y desde ahí compara hipótesis.
- **Sin red:** la demo entra a la precarga, que queda en 83 entradas y 14.05 MiB (`f9_precarga.json`). La prueba `sin-red` contesta una ronda con la red cortada.
- **Enlaces:** la portada y la historia enlazan la demo.
- **Pruebas:**
  - unitarias de `DemoApp`: elegir un caso, contestar sin servidor y abrir el visor;
  - e2e: la demo completa hasta el visor sin ninguna petición a `/api/`, más `sin-red`, `relato` y `home`, todo en verde.

**Paso 3 — README contra PLAN §15 (2026-10-18, rama `feat/f11-readme`):**

| Punto de §15                                   | Dónde está                                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Problema con fuentes                           | «Problema» (ATUS, `atus_summary.json`)                                                                       |
| Cómo probarlo en vivo y en local               | «Cómo probarlo»: producción con demo, historia y recorrido; comandos locales; cada evaluación con su comando |
| Resultados contra alternativas simples (E1–E9) | «Resultados medidos» y el recorrido técnico; E9 pendiente                                                    |
| Mapa del repo                                  | «Mapa del repo»                                                                                              |
| Datos con fuente y licencia y lo que no cubren | «Datos y lo que no cubren», `data/SOURCES.md` y `docs/data.md`                                               |
| IA responsable                                 | «IA responsable» y `docs/responsible-ai.md`                                                                  |
| Límites y siguiente paso                       | «Límites y siguiente paso» (medidos y de diseño)                                                             |
| Respaldo de cada afirmación                    | `eval/results/`, ADR, `docs/physics.md` y `PROGRESS.md` (en «Mapa del repo»)                                 |
| Pruebas                                        | «Pruebas»                                                                                                    |
| Licencia y atribución                          | «Licencia y atribución»                                                                                      |

- **Corrección:** el README decía «diez escenas canónicas»; son once desde la de Toluca (F8).

**Paso 4 — Guiones de video (2026-10-18, rama `feat/f11-guiones`):**

- **`docs/guiones/01-presentacion.md`** (≈ 2 min): de la historia de Toluca a CROQUIS, al recorrido técnico y a la leyenda.
- **`docs/guiones/02-demo.md`** (≈ 4 min): la demo «Tú eres…», el croquis, el visor, las hipótesis y las exportaciones.
- **`docs/guiones/03-recorrido-tecnico.md`** (≈ 6 min): E1–E8 con sus límites, los ADR y CI.
- **Cifras:** cada guion dice que las suyas salen de `eval/results/` y que se revisan contra el README del día antes de grabar.

**Paso 5 — Kit de E9 (2026-10-18):**

- **`/e9`** (sin indexar), para quien facilita:
  - código de participante y casilla de consentimiento;
  - mientras dura la sesión, la app anota solo el momento de cinco eventos en `localStorage`: relato enviado, ronda contestada, croquis abierto, corrección en el croquis y primera reconstrucción visible en 3D;
  - al final, el SUS (traducción propia, declarada como no validada), el resumen, la descarga del JSON y el borrado.
- **Ganchos:** en el relato, el croquis y el visor. No hacen nada sin una sesión activa (`src/lib/e9.ts`).
- **`uv run croquis-eval e9`** lee `data/e9/sesiones/` y calcula tiempo hasta la primera reconstrucción, correcciones, rondas y SUS, y si se cumple el mínimo de 5 personas.
  - **Validación:** rechaza archivos con campos de más, como el texto del relato.
  - **Sin sesiones:** no escribe nada, porque E9 sigue pendiente.
- **Documentos:** `docs/e9/protocolo.md` (procedimiento, consigna, qué se anota y límites) y `docs/e9/consentimiento.md`.
- **Pruebas:**
  - unitarias de `e9.ts`, con el mismo caso que la de Python;
  - pytest de la agregación y la validación;
  - e2e: una sesión completa hasta el 3D, SUS y descarga con solo métricas.

**Paso 6a — Grava suelta (2026-10-18, rama `feat/f8-grava`, ADR 0036):**

- **`road-surface.ts`:** las manchas de grava tienen grano de piedra (2.5 cm), bordes suaves (`edge`) y opacidad parcial (`opacity`). Los demás estados del piso no cambian.
- **Textura «Gravel Stones»** (Poly Haven, Amal Kumar, CC0): entra al pipeline (`polyhaven.lock.json`, `texturas.json`).
  - **Cuándo se carga:** solo con `grava_suelta` (`SceneGraph.wantedTextures` y `loadEnvTextures(…, names)`).
  - **Cómo se usa:** en alta y ultra llena las manchas con su color normalizado y su relieve.
- **Diagnóstico y medición:** el interruptor `gravaPrevia` (`window.__croquisDiag`) dibuja las manchas de antes para medir en E6 (`e6_ab_grava_*_webgpu.json`, sobre `5157fee`).
- **Precarga:** 87 entradas y 14.31 MiB (`f9_precarga.json`), porque la grava también se precarga para la demo sin red.
- **Revisión visual:** capturas con la GPU real en media (grano) y alta (textura). Las referencias de CI de `objeto_fijo_arbol` se regeneran en Linux y se revisan.
- **Pruebas:**
  - el aspecto de la grava;
  - la textura que solo se pide con grava;
  - el relieve de las manchas con y sin textura de asfalto;
  - el interruptor de diagnóstico.
- **Incidente:** una corrida local de las pruebas del visor dio 234 de 238 y tres más dieron 238 de 238. No se reprodujo. Se suma al antecedente de `debris.test.ts` (F3).

**Paso 6b — Corte del camellón en los pasos peatonales (2026-10-18, rama `feat/f8-camellon`, ADR 0037):**

- **El refugio:** donde un paso peatonal cruza el camellón, se corta a nivel de calle, sin guarniciones.
- **Las rayas:** las centrales y de carril se interrumpen en el paso; las orillas siguen.
- **Las demás escenas** tienen exactamente la misma geometría (prueba).
- **Revisión visual:** con la GPU real, en la cámara de la persona de `peaton_cruce`. La cebra ya no pasa bajo el camellón ni bajo las rayas amarillas.
- **Pruebas:** el área cortada es la del paso, no quedan guarniciones del camellón dentro del paso, las rayas centrales se interrumpen y sin pasos todo queda igual.

**Paso 6c — Semáforo peatonal (2026-10-19, rama `feat/f8-semaforo-peatonal`, ADR 0038):**

- **Contrato 1.3.0:** `semaforo_peatonal`, con migración identidad en TS y Python.
  - **Regenerados:** Zod y Pydantic, escenas canónicas, constructores de spec, Relatos-MX (candados de test intactos), salidas doradas y demo.
  - **Sin cambios:** los resultados del solver (`reconstruct --check`), así que E7 y E8 no cambian.
- **Fuera del esquema del LLM** (`NOT_ASKED_DEVICES` en TS y Python): la prueba de la huella del prompt sigue en verde y las respuestas grabadas siguen valiendo.
- **Visor:** cabeza con la figura detenida y la que camina, encendidas según la fase (`pedLampAt`), mirando a la persona de su fase.
- **Croquis:** icono con dos lentes.
- **Revisión visual:** una escena de prueba (`peaton_cruce` con un semáforo peatonal) en calidad alta. La figura que camina se ve encendida en verde y la cabeza mira al peatón.
- **Pruebas:**
  - las fases peatonales;
  - la cabeza con sus dos figuras y la orientación hacia la persona en la escena;
  - las migraciones (TS y Python) hasta 1.3.0.

**Paso 6d — Rayas, banquetas y guarniciones en las calles de OSM (2026-10-19, rama `feat/f8-osm-rayas`, ADR 0039):**

- **Rayas:** solo en las calles con `lanes` de OSM, con las reglas de las plantillas.
- **Banquetas y guarniciones:** según la escena, salvo en autopistas.
- **Cortes:** en los cruces de más de 30°, sin cortar las continuaciones. Las banquetas nunca caen sobre otra calzada.
- **El croquis 2D sigue sin rayas** en las calles del mapa (pendiente).
- **E6 antes y después** en `interseccion_toluca` (interruptor `osmSoloCalzada`): 0.62 ms por cuadro en media (71.4 fps) y nada medible en baja.
- **Imágenes de la historia** capturadas de nuevo. Las referencias de CI de `interseccion_toluca` se regeneran y se revisan.
- **Pruebas:**
  - sin `lanes` no hay rayas;
  - doble y un sentido;
  - las rayas no cruzan otra calzada y las continuaciones no se cortan;
  - banquetas según la escena y no en autopistas, cortadas en los cruces y fuera del otro cuerpo de una avenida.

**Paso 6e — OSM en producción (2026-10-19, rama `feat/f8-osm-produccion`, ADR 0040):**

- **Interfaz:** sección «Calles reales (OpenStreetMap)» en el croquis, con coordenadas y radio. Necesita red, y la interfaz lo dice.
- **`GET /api/osm`:**
  - valida y redondea el punto;
  - usa la consulta de los extractos;
  - cachea en Redis o en memoria y en la CDN (30 días);
  - limita a 60 consultas por hora por IP;
  - prueba tres instancias de Overpass, 15 s cada una, y responde un 502 claro si ninguna contesta.
- **`applyMap`:** con el cruce más cercano en el origen, pone la plantilla, `ubicacion_real` y `red_vial` (fuente `mapa`, conservando la evidencia). Reproduce la red de Toluca desde coordenadas cercanas a su cruce (prueba).
- **Prueba real (2026-10-19, 15:06 UTC):** las tres instancias públicas fallaban (502, 500 y 504 o sin respuesta). La ruta respondió su 502. Se repitió en el paso 6f.
- **Pruebas:** `croquis-2d` (4 nuevas), servidor (5), navegador (4) y e2e (2, con `/api/osm` simulado por el extracto).
- **Fuentes:** fila nueva en `data/SOURCES.md`.

**Paso 6f — Prueba real de OSM en producción (2026-10-19, PR #56 y rama `feat/f11-osm-reintentos`, ADR 0040):**

- **Scripts** (no corren en CI):
  - `eval/osm_produccion.mjs` pide las calles de Toluca a la ruta en producción, reintenta como lo haría una persona y compara con el extracto;
  - `eval/osm_instancias.mjs` manda la consulta una vez a cada instancia.
- **Producción, primera versión de la ruta:**
  - con radio 150 m, la respuesta es idéntica al extracto (22 calles, 80 elementos) y la repetición sale de la CDN;
  - con 148 m, un 502 y luego 200 a los 44.23 s;
  - con 149 m y 147 m, solo 502.
- **Instancias** (dos mediciones):
  - la principal responde 200 a los 40.93 s y 42.59 s;
  - VK Maps da 504 en 1.06 s y 200 en 13.36 s;
  - private.coffee no contesta en 60 s.
- **Cambio en la ruta:**
  - mail.ru primero (15 s), la principal después (45 s) y private.coffee al final (15 s);
  - hasta dos vueltas en 50 s;
  - cabecera `X-Croquis-Overpass` con la instancia que contestó.
- **Pruebas del servidor:** 7 (segunda vuelta y tiempo total nuevas).
- **Ruta nueva desplegada:**
  - **Radio 146 m:** 200 al primer intento, a los 45.87 s, desde VK Maps; las dos calles que faltan quedan fuera del radio (146.7 m y 147.7 m).
  - **Radio 145 m:** tres 502.
  - **Conclusión:** funciona, pero las públicas fallan seguido (`osm_produccion_v3_*.json`).
- **Opción:** NextGIS (gratis, pero pide cuenta y llave; solo René).

**Pasos 6g y 6h — Rayas de OSM en el croquis 2D y paso peatonal según la NOM-034 (2026-10-19, rama `feat/f8-paso-peatonal-nom`, ADR 0041 y 0042):**

- **Rayas en 2D (ADR 0041):**
  - `map-roads.ts` en `croquis-2d` reúne `MapVia`, `stripLineOffsets`, `mapCrossings` y `mapLaneLines`; el visor la usa sin cambios de comportamiento.
  - El croquis dibuja las rayas interiores con el trazo de las plantillas, solo en calles con `lanes`, cortadas en los cruces.
  - Se calculan una vez por escena, no en cada arrastre.
  - **Pruebas:** 4 nuevas en `map-roads.test.ts`, una de ellas una propiedad con fast-check (semilla 41, 200 casos), y la red de Toluca en `Croquis.test.tsx`.
- **Paso peatonal (ADR 0042):** NOM-034-SCT2/SEDATU-2022, DOF del 19 de septiembre de 2023, consultada el 2026-10-19.
  - **Franjas:** de 40 cm cada 80 cm, centradas en la calzada.
  - **Largo (Tabla 8):** 2 m en carretera, 6 m en calle primaria y 4 m en secundaria; nunca menos que la banqueta.
  - **Supuesto:** se toma como primaria la calle de dos carriles o más por sentido.
  - **Orillas:** continuas (5.5.1).
  - **Croquis 2D:** las franjas del símbolo pasan a 40 cm.
  - **Referencias visuales:** cambian solo las de `peaton_cruce` (las dos). Se regeneraron en CI (Linux) y se revisaron; las otras 24 salieron idénticas byte por byte.

**Paso 6j — Prompt v4: semáforo peatonal (2026-10-19, rama `feat/f11-prompt-v4`, ADR 0043):**

- **Orden de trabajo, con commits:**
  1. diseño, reglas, prompt y criterio (`2bc0f26`);
  2. el lote `dev-007` (`2b36b3b`);
  3. las grabaciones y la medición.
- **Huellas:** v1–v3 no cambian (prueba en Python y TS); la de v4 es 613dc7f7bc958502.
- **Tests congelados intactos:** con la métrica común, E1 de v3 en CISS y en el primer test da los mismos números que antes.
- **Dev de 220** (`e1_extraction_dev_v{3,4}_dev007.json`), F1 micro común:
  - **Sonnet:** 0.9354 → 0.9328;
  - **Haiku:** 0.9185 → 0.9218;
  - **reglas:** 0.7442.
- **`semaforo_peatonal`:**
  - **v4:** F1 0.9778 con los dos modelos;
  - **reglas:** 0.5333, con 8 de 22.
- **Repetición puntuada contra la referencia:**
  - **Sonnet:** v3 0.9300, v4 0.9360;
  - **Haiku:** v3 0.9138, v4 0.9196.
- **Decisión:** v4 no pasa (criterio 1). Por eso no se midieron los tests con v4.
- **Grabaciones:** las de v4 en `grabaciones/extraccion_v4`, y las de v3 de `dev-007`.
- **Gasto del día:** 5.58 USD (`gasto.json`).
