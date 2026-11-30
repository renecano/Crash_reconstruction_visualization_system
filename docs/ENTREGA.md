# Entrega: cómo seguir con Croquis

Para el equipo, a partir del 29 de noviembre de 2026, ya sin Claude Code. Dice cómo está armado Croquis, cómo se corre y se publica cada parte, y qué queda pendiente. Cada afirmación lleva el archivo de donde sale. Si este documento contradice al código o a `eval/results/`, manda el código y se corrige este documento.

## 0. Dónde quedó todo (2026-11-29)

**La versión de la demo está congelada** en la etiqueta `demo-cesvi-2026-11-29` (sección 0.1).

- **La verificación final de producción salió toda ok** (2026-11-29, con todo lo de este día ya en la web y el build `db3ecf500908643f`; [`verificar-2026-11-29T21-57-07.json`](../eval/results/verif-produccion/verificar-2026-11-29T21-57-07.json)):
  - el manifiesto y sus cuatro archivos en Blob, con el puente 1.5.0;
  - el 3D, que cargó en 17.8 s;
  - el «Reposo medido» y «Automática» en la barra de cámara;
  - un letrero de versión en el 3D y, en el 2D, 11 etiquetas sin encimarse;
  - el video: en 120 s, de 1920×1080 y 13.2 s, en la Intel UHD de la laptop de 8 GB;
  - AXA y los cinco ejemplos, iguales al índice: AXA 57 (55–79), crucero 20 (1–27), alcance 53 (44–53), carambola 24 (20–32), reversa 20 (17–26) y poste 50 (47–52).
- **La tanda 15** (fijada a `2453a199`) probó que el motociclista llega a Unity y que el caso 5 ya no dice «no cuadra» en el navegador (#457). El motociclista llegó al 3D en el caso 5. Salió `final-unity` 4/6, en 18.1 min, y «comparar» en rojo (rama `resultados/t15-visor-2026-11-29-msi-k47`):
  - el caso 7 se quedó 15 min en La escena sin terminar. En la laptop de 8 GB, con la lectura grabada, termina en 1–2 min y no aparece ninguna pregunta sin contestar: no se reprodujo. La prueba ahora falla en 30 s y dice qué pide La escena (#459);
  - «daños y entorno» buscaba la cámara por la letra (`camaras-de-V1`) y no por el id de la escena (`camaras-de-veh-a`). Era la prueba: la cámara del daño de cada vehículo existe (#459);
  - «comparar» buscaba la tanda nueva en el `tandas.json` del commit fijado, que todavía no la tenía (#459).
- **La tanda 16 salió completa y en verde**, fijada a `80a6e15c` con el build `db3ecf50` (rama `resultados/t16-visor-2026-11-29-msi-k47`, `corrida.json`):
  - `final-unity`: 6 de 6, en 5.1 min, con la foto del piloto en el asiento;
  - el ensayo: sin errores;
  - «comparar»: «Todo coincide con lo publicado».
- **Lo que cambió en la app el 2026-11-29** (ninguna cifra publicada cambió):
  - **La cifra principal es la del vehículo mejor determinado** (#459, `protagonista` en `apps/web/src/lib/reconstruccion-lab.ts`). Sigue siendo la del más rápido, salvo que su rango sea más ancho que su punto medio y otro vehículo esté bien fijado (un rango de menos de la mitad de su punto medio).
    - En el caso 5 de la demo, la cifra grande es la del camión, 56 km/h (51–57). La moto se muestra con su rango: «la reconstrucción sola no fija su velocidad (entre 28 y 122 km/h)», y la cota de Searle, 35–58 km/h.
    - AXA y los cinco ejemplos conservan su cifra principal.
  - **El piloto va en el asiento** (#461). Mientras va montado, va 0.3 m detrás del centro de la moto (0.25 m en scooter y en bici; es un supuesto), en Python y en TS con paridad. La proyección sale del centro, como antes: no cambia ninguna cifra ni la cota de Searle.
  - **La casilla «Cámara lenta en el impacto» en «Descargar video»** (#460), para cualquier cámara. Va encendida por omisión con «Automática». El letrero «Cámara lenta ×5» sale solo si está encendida, y la estimación de cuánto tarda la sigue.
  - **El buscador del lugar encuentra solo los casos 2 y 3** de `docs/ronda-final/casos-para-presentar.txt`, con seguridad alta, comprobado en producción (#463, #464):
    - las narraciones nombran los lugares como OSM: el cruce de Paseo de los Matlatzincas con la Calle San Miguel, sobre la curva, y el de Avenida Tecnológico con Avenida Solidaridad Las Torres;
    - el buscador acepta «tz» o «z» («Matlazincas» en OSM);
    - los cuerpos de una avenida a menos de 150 m son un solo cruce (antes, 40 m);
    - la caché del buscador cambió de clave, para no repetir respuestas viejas.

  En el ensayo en seco con los lugares nuevos, el Jetta del caso 2 da 80 km/h (69–91) y el camión del caso 3, 19 km/h (18–22): las mismas cifras que con el lugar marcado a mano. El detalle está en [`docs/progress/W.md`](progress/W.md).

- **Antes (2026-11-28 y 29, en la mañana).** La tanda 14 salió en verde, en 13.3 min, fijada a `082c97d2`: `final-unity` 6/6, el ensayo sin errores, «comparar» igual al índice y el video en la tarjeta integrada en 42.8 s ([`t14/final_unity.json`](../eval/results/t14/final_unity.json), [`t14/video_medicion.jsonl`](../eval/results/t14/video_medicion.jsonl)).
  - `db3ecf500908643f` se publicó (#451) y se regresó (#452) porque la verificación corría en el Chromium de Playwright sin ventana, que no le da cuadros al video.
  - Desde #454 usa el Chrome instalado, y `db3ecf50` se volvió a publicar (#455).
  - El build anterior, `9b485d05`, sigue en Blob para poder revertir (sección 4).

### 0.1. La versión de la demo, congelada

- **La etiqueta vigente es `demo-cesvi-2026-11-29b`** (2026-11-29, noche, por pedido de René): el `main` con el caso 2 arreglado, la web y el manifiesto con el build `db3ecf500908643f`. Reemplaza a `demo-cesvi-2026-11-29` (`f8bf25fe`), que se conserva sin mover. En las instrucciones de abajo, usa la «b».
- **La verificación de producción de ese `main` salió toda ok** ([`verificar-2026-11-30T02-19-52.json`](../eval/results/verif-produccion/verificar-2026-11-30T02-19-52.json)):
  - el manifiesto y sus cuatro archivos en Blob;
  - el 3D, en 16.1 s;
  - el «Reposo medido» y «Automática»;
  - las etiquetas del 2D, sin encimarse;
  - el video, en 115 s;
  - AXA y los cinco ejemplos, iguales al índice (el poste, 50 (47–52)).
- **El caso 2 (árbol en Paseo de los Matlatzincas, a la altura de la Calle San Miguel), como quedó:**
  - **Siempre el mismo lugar y la misma escena.** La escena espera a las calles de Overpass, o a que fallen a los 60 s, antes de proponerse (#466). Antes se armaba con las teselas del mapa si llegaban primero, y el caso guardaba después las de Overpass.
  - **La causa de que en producción siguiera en el carril** (#468): «Confirmar» la dirección del Jetta en la lista de La escena lo volvía a poner en el punto del choque, sobre su carril, y el árbol quedaba a media calle. Ahora, después de confirmar o elegir la dirección, el objeto narrado vuelve a la orilla si quedó sobre un carril.
  - **El objeto en el lado y a la distancia narrados** (#467): el izquierdo, porque «se fue hacia el lado izquierdo… por el costado exterior de la curva»; a 3 m de la orilla de la calzada de su sentido. En Matlatzincas eso es el camellón, fuera de las dos calzadas. Si la distancia narrada cayera en la calzada contraria, va en el camellón con un aviso.
  - **La trayectoria** (#469): el Jetta arranca en su calzada (la del sentido sur) y sale de ella hacia el árbol; el impacto queda fuera del arroyo.
  - **El paso del lugar ya no se contradice** (#468): reconoce «Calle Paseo Matlazincas» de OSM como «Paseo de los Matlatzincas».
  - **Comprobado en producción** (`dbef27fb`) con la lectura en vivo y la ruta de un perito: confirmar el lugar, el choque y la dirección, y aceptar el reposo narrado. La cifra sale en 80 km/h (69–91), sin «no cuadra». En el 2D, el Jetta sale de su calzada hacia el árbol; en el 3D, el árbol y el Jetta quedan en el camellón, entre los dos cuerpos.
  - **Pruebas:** `apps/web/src/lib/escena-caso2.test.ts`, con dos lecturas grabadas de producción y las calles de OSM del lugar. Siguen la ruta del navegador: proponer, «Confirmar» la dirección y armar la escena del solver.
  - **Lo que falta:**
    - Las huellas de 18 m terminan en el impacto, unos 2 m después del borde, y no justo en la orilla. Es un cambio del solver, con paridad Python–TS (sección 8).
    - El Jetta arranca cerca del borde de su calzada, no al centro de su carril.
    - La captura del 3D de la comprobación salió del visor de respaldo (three.js), porque Unity no cargó en el navegador de la prueba. El visor Unity no se comprobó para el caso 2.
- **El límite de velocidad** (#467, #468) sale de la vía por la que circulaba el vehículo: primero el `maxspeed` de OSM; luego su clase en OSM (`secondary` y superiores, vía primaria de 50 km/h en zona urbana; las demás, 30); y el nombre, solo si OSM no da ninguna. Tollocan y Matlatzincas dan 50 km/h. Las cifras publicadas no cambian.

- **La primera etiqueta, `demo-cesvi-2026-11-29`**, marca el `main` de la tarde (`f8bf25fe`), antes de los arreglos del caso 2.
- **De ahí no se cambia nada hasta después de la demo.** Ni fusiones a `main`, ni un manifiesto nuevo, ni tandas nuevas. Lo que se encuentre se anota en la sección 8.
- **Si alguien rompe algo**, se vuelve a esa versión:
  - **La demo local:** `git fetch --tags` y `git checkout demo-cesvi-2026-11-29b`. Luego, `tools/demo-local/demo-local.ps1` (sección 3, paso 4), que toma el build del release de GitHub `visor-web-db3ecf500908643f`, no de Blob.
  - **Producción** (producción es `main`): un PR que deje el árbol de `main` igual al de la etiqueta, fusionado con CI en verde. Nunca `push --force`. Con el repo al día:
    ```
    git checkout -b revertir-a-la-demo origin/main
    git rm -r -q .
    git checkout demo-cesvi-2026-11-29b -- .
    git commit -m "revert: back to demo-cesvi-2026-11-29b"
    git diff demo-cesvi-2026-11-29b --stat   # debe salir vacío
    ```
  - **Comprobarlo:** `node tools/verificar-produccion.mjs --huella db3ecf500908643f --tope-video 30` debe salir toda ok, como en la sección 0.
  - Si solo se rompió el 3D por un manifiesto nuevo, basta con revertir el manifiesto (sección 4).

## 1. Cómo está armado

| Parte                               | Qué es                                                                                                                                                                                                                                                              | Dónde                                                                                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **La web**                          | Next.js con sus Route Handlers (la API), desplegada solo en Vercel. Es lo que usa el perito en `/cesvi`: el hecho, La escena, la reconstrucción, las versiones, el análisis y el dictamen.                                                                          | `apps/web`; [ADR 0011](adr/0011-vercel-solo.md)                                                                                                               |
| **La física**                       | El solver de referencia en Python, y su port en TypeScript, que es el que corre en producción y en el navegador. Cada cambio en Python exige el mismo cambio en TS y que pasen las pruebas de paridad.                                                              | `solver/`, `packages/solver-ts`; `CLAUDE.md`, «Reglas técnicas»                                                                                               |
| **El caso**                         | De la narración del perito a la escena y la reconstrucción: la lectura (Claude solo devuelve la escena leída, nunca números físicos), la colocación, el candado que decide si la cifra se muestra, Searle y la masa por modelo.                                     | `packages/cesvi`, `apps/web/src/lib`                                                                                                                          |
| **El visor 3D**                     | Unity 6, compilado para WebGL. **Solo reproduce** lo que calculó el solver: no recalcula nada. El visor three.js queda de respaldo y `packages/viewer` está congelado.                                                                                              | `apps/visor-unity`; [ADR 0111](adr/0111-visor-unity.md)                                                                                                       |
| **El puente**                       | El contrato entre la web y Unity, con su versión (hoy, 1.5.0). La web manda el caso (`cargarCaso`, con la versión encima como «fantasma») y Unity responde.                                                                                                         | `packages/scene-schema/visor-puente.md`                                                                                                                       |
| **Los contratos**                   | `escena.schema.json`, `resultado.schema.json` y `caso3d.schema.json`. Zod, Pydantic y C# **se generan** de ellos; no se editan a mano.                                                                                                                              | `packages/scene-schema`                                                                                                                                       |
| **El build de Unity en producción** | No vive en el despliegue. Está en Vercel Blob, en `recursos/visor-unity/<huella>/`, y la web lo encuentra por el manifiesto. Una copia de cada build queda en un release de GitHub `visor-web-<huella>`: de ahí lo toman las tandas y la demo local, nunca de Blob. | `apps/web/public/visor-unity/manifest.json`; [ADR 0107](adr/0107-vercel-produccion-y-recursos-en-blob.md), [ADR 0120](adr/0120-uso-de-vercel-y-demo-local.md) |
| **Producción**                      | Producción es `main`: cada fusión a `main` se despliega en Vercel. Si a los 6 min no aparece, el flujo `produccion.yml` dispara una vez el Deploy Hook.                                                                                                             | `.github/workflows/produccion.yml`; [ADR 0107](adr/0107-vercel-produccion-y-recursos-en-blob.md)                                                              |
| **Las cifras publicadas**           | Viven en un solo índice, con la fuente de cada una. Los documentos las marcan como `<!--cifra:clave-->…<!--/cifra-->`, y `node eval/verificar_cifras.mjs` falla si alguna no coincide.                                                                              | `eval/results/cifras.json`, `eval/cifras.mjs`; [ADR 0138](adr/0138-formateador-unico-y-cifras-publicadas.md)                                                  |

**CI.** El job «CI» de `.github/workflows/ci.yml` corre en cada PR:

- lint, tipos y pruebas unitarias de la web y los paquetes;
- las pruebas de cálculo de los ejemplos (las «pesadas», `apps/web/vitest.config.ts`, lista `PESADAS`);
- Python;
- `Croquis.Core` de Unity, con `dotnet test`;
- una e2e por flujo principal (`@flujo`, solo Chromium);
- el peso del despliegue.

Los builds de Unity no corren en CI: necesitan licencia y tardan más de 10 min ([ADR 0111](adr/0111-visor-unity.md)).

## 2. Una tanda: correrla y leer sus resultados

Una tanda es lo pesado que no cabe en CI. Se corre en la computadora del colaborador, la de la RTX 4070: el 3D con el Unity real, el video, el ensayo de la demo y la comparación contra el índice.

- **Qué tandas hay.** Están en `tools/colaborador/tandas.json`, y su campo `vigente` dice cuál corre el doble clic. Cada tanda trae:
  - su rama (`release/tNN`): main fijado a un commit, más el manifiesto con el build que se prueba;
  - sus pasos, cada uno con su comando, sus minutos estimados y su tope (`tope_min`).
- **Correrla.** Las instrucciones para el colaborador están en `LEEME-TANDA-RTX.md`. En resumen:
  1. En la carpeta del repo, `git pull` la primera vez.
  2. Doble clic en `CORRER-TANDA-EN-RTX.bat`. Arriba debe decir «Tanda vigente: tNN… (en la rama release/tNN)».
  3. Al terminar, la tanda sube sola sus resultados a la rama `resultados/<tanda>-<fecha>-<equipo>`, nunca a `main`.
- **Mientras corre una tanda**, no se tocan `tools/colaborador`, `tandas.json` ni la rama fijada.
- **Leer los resultados.** En la rama de resultados:
  - `resultados/<tanda>/<fecha>-<equipo>/corrida.json` dice el estado y los minutos de cada paso, el equipo y si su Unity coincide con el del proyecto. En la t13, el colaborador tenía Unity 6000.6.10f1 y el proyecto pide 6000.3.28f1.
  - `tanda-NN-<paso>.log` es la salida de cada paso.
  - Lo que mide cada paso queda en `eval/results/<tanda>/` y las capturas en su carpeta (`docs/cesvi/ronda-4/evidencia/<tanda>-…`), pero **en la computadora del colaborador**: hoy la tanda sube a su rama solo `corrida.json` y los registros (sección 8).
  - El paso «comparar» (`node eval/tanda_comparar.mjs --tanda <tanda>`) compara los cinco ejemplos y AXA con el índice, con una tolerancia de ±1 km/h por la precisión de los toques en el mapa, y deja `eval/results/<tanda>/comparacion.json`. Sale con 1 si algo no coincide.
  - Con varios equipos en la misma tanda: `node tools/colaborador/revisar.mjs <tanda> [fecha]`.
- **Las capturas de AXA no salen de la computadora** (las carpetas «privadas» de la tanda se comprimen ahí). Ver la sección 7.

## 3. Compilar y publicar un build de Unity

Es lo que hacía Alberto en su Mac. En Windows es igual, con `tools/unity/build-web.ps1`.

1. **Unity 6000.3.28f1**, la versión del proyecto (`apps/visor-unity/ProjectSettings/ProjectVersion.txt`), instalada con Unity Hub y su módulo WebGL. Con otra versión, Unity migra el proyecto.
2. **Compilar desde `main` al día**, con Unity cerrado (el proyecto no se abre dos veces).
   - En Windows: `powershell -File tools/unity/build-web.ps1`.
   - En Mac, la misma llamada que hace `tools/unity/comun.ps1`:
     ```
     /Applications/Unity/Hub/Editor/6000.3.28f1/Unity.app/Contents/MacOS/Unity -batchmode -quit -nographics \
       -projectPath apps/visor-unity -buildTarget WebGL \
       -executeMethod Croquis.EditorTools.ConstruirVisor.Web -logFile apps/visor-unity/Logs/build-web.log
     ```
   - El build queda en `apps/visor-unity/Build/web`. Revisa en el log que no haya errores de C#.
3. **La copia local y su huella:** `node tools/unity/build-a-cache.mjs`.
   - Copia el build a `.cache/visor-unity/<huella>/` y apunta a él el manifiesto local.
   - La huella sale del contenido del build (la misma función que usa `publicar-web.mjs`).
   - Para regresar al build publicado: `git restore apps/web/public/visor-unity/manifest.json`.
4. **Probarlo en local** con la demo local (`tools/demo-local/demo-local.ps1`, o `.sh` en Mac). Por ejemplo, `-Despues humo` corre el humo con AXA.
5. **El zip para el release:** `node tools/unity/visor-local.mjs empaquetar` deja `.cache/visor-web-<huella>.zip`. Después:
   ```
   gh release create visor-web-<huella> .cache/visor-web-<huella>.zip --title "Visor web <huella>" \
     --notes "Build WebGL desde main (<commit>). Puente <versión>. Qué trae: …"
   ```
   La nota tiene que decir la versión del puente: `publicar-web.mjs` la pide.
6. **Una tanda con ese build** (sección 2): rama `release/tNN` con el manifiesto apuntando a la huella nueva. Los nombres de los cuatro archivos salen del zip (`Build/*.loader.js`, `.data`, `.framework.js`, `.wasm`).
7. **Publicarlo**, si la tanda sale bien: `node tools/unity/publicar-web.mjs --release <huella> --puente <versión>`.
   - Baja el zip del release, comprueba que su huella sea la del nombre, lo sube a Blob y escribe `apps/web/public/visor-unity/manifest.json`.
   - Necesita `RECURSOS_READ_WRITE_TOKEN` en `.env.local` (sección 5); el script no lo imprime.
   - Luego, un PR solo con el manifiesto. Cuando CI esté en verde y se fusione, producción usa el build nuevo.
8. **Revisar producción:** `node tools/verificar-produccion.mjs --huella <huella>` (sección 4).

## 4. Publicar y revertir el manifiesto

- **Publicar** es fusionar a `main` el `manifest.json` que escribió `publicar-web.mjs` (sección 3, paso 7).
- **Revisar** después: `node tools/verificar-produccion.mjs --huella <huella>`. Termina con «ok» o «FALLA» por punto, y deja el resumen en `eval/results/verif-produccion/verificar-<fecha>.json`. Revisa:
  - que el manifiesto apunte a ese build y que sus cuatro archivos existan en Blob;
  - que el 3D de AXA cargue, y en cuánto tiempo;
  - que el «Reposo medido» esté encima;
  - que «Automática» esté en la barra de cámara;
  - que haya un solo letrero de versión y que las etiquetas del 2D no se enciman;
  - que «Descargar video» funcione con el reposo medido activo;
  - que AXA y los cinco ejemplos coincidan con el índice.

  Baja el build de Blob una vez (unos 64 MB): se corre solo después de publicar.
  - La parte del navegador corre en el Chrome instalado y con ventana, como la tanda: sin ventana, el video no recibe cuadros del 3D. `--sin-ventana` la corre sin ventana, para lo que no es el video.
  - `--solo video` corre solo la carga del 3D y el video; sirve para comprobar el script antes de publicar.
  - `--sin-3d` revisa solo lo que no necesita Unity (las etiquetas del 2D, y con el resto de los puntos, el manifiesto y las cifras) y no baja nada de Blob.
  - `--tope-video <min>` da más tiempo al video, 15 min por omisión. En una laptop con tarjeta integrada hace falta más: el 2026-11-28, en la de 8 GB, no terminó en 15. Sus capturas, que llevan AXA, se quedan en la carpeta temporal del sistema.

- **Revertir:** un PR que regrese `manifest.json` a la versión anterior (`git revert <commit del manifiesto>`), con CI en verde. Sirve porque el build anterior sigue en Blob: `publicar-web.mjs --podar` solo lista lo que borraría y siempre conserva el build de producción. Nada se borra sin `--si`. No se borra ningún despliegue de Vercel.

## 5. Dónde van los secretos

- **Solo** en `.env.local`, en la raíz o en `apps/web` (git lo ignora), y en las variables del proyecto en Vercel. Nunca en el chat, en un archivo versionado, en un log ni en una captura. Los nombres están en `.env.example`.
- Cada quien usa su propia llave en su `.env.local`.
- El único secreto de GitHub Actions es `VERCEL_DEPLOY_HOOK_MAIN`, el Deploy Hook de main (`.github/workflows/produccion.yml`).

## 6. Las variables

Son las que lee el código hoy (`apps/web/src`, `packages/extraction/src` y `tools/unity/publicar-web.mjs`). Cuáles están dadas de alta en Vercel se ve en su panel, en Settings → Environment Variables.

| Variable                                                                                                                           | Para qué                                                                                                                                           | Dónde                         |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `ANTHROPIC_API_KEY`                                                                                                                | La lectura de la narración con Claude (`/api/cesvi/escena`). Sin ella, la app lo dice y todo lo demás funciona.                                    | Vercel y `.env.local`         |
| `CROQUIS_LLM_MODEL`                                                                                                                | El modelo de la lectura.                                                                                                                           | Vercel                        |
| `CROQUIS_LLM_DAILY_BUDGET_USD`                                                                                                     | Tope de gasto diario en USD; 0 apaga las llamadas.                                                                                                 | Vercel                        |
| `CROQUIS_LLM_RATE_LIMIT_PER_HOUR`                                                                                                  | Lecturas máximas por hora por dirección IP.                                                                                                        | Vercel                        |
| `CROQUIS_LLM_MODO`                                                                                                                 | `replay` (CI, por omisión), `record` o `live`, en los scripts y en la referencia Python. La web siempre usa `live`.                                | Local                         |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (o `KV_REST_API_URL`, `KV_REST_API_TOKEN`, que pone el Marketplace de Vercel) | Dónde llevar el gasto y el límite de peticiones. Sin ellas, en Vercel la lectura usa la línea base de reglas.                                      | Vercel                        |
| `ESRI_GEOCODE_API_KEY`                                                                                                             | La geocodificación de Esri, respaldo de los buscadores del lugar. **Solo en el servidor**, nunca con `NEXT_PUBLIC_`; sus resultados no se guardan. | Vercel                        |
| `NEXT_PUBLIC_ESRI_API_KEY`                                                                                                         | La llave pública de Esri para la foto satelital del 3D (solo Basemaps).                                                                            | Vercel                        |
| `NEXT_PUBLIC_SITE_URL`                                                                                                             | La dirección del sitio en los documentos; por omisión, `https://croquis-sage.vercel.app`.                                                          | Vercel (opcional)             |
| `RECURSOS_READ_WRITE_TOKEN`                                                                                                        | Escribir en Vercel Blob: publicar un build (`publicar-web.mjs`) y los recursos (`apps/web/scripts/recursos.mjs`).                                  | `.env.local` de quien publica |
| `AZURE_SPEECH_KEY`, `AZURE_SPEECH_REGION`                                                                                          | La voz del video demo, opcional (`demo/video/voz.mjs`).                                                                                            | `.env.local`                  |
| `VERCEL`, `VERCEL_ENV`, `VERCEL_GIT_COMMIT_SHA`                                                                                    | Las pone Vercel solo.                                                                                                                              | —                             |

Las variables `CROQUIS_*` que no están en esta tabla son de pruebas y evaluaciones (rutas de salida, filtros) y se documentan en el script que las lee.

## 7. Las reglas

- **Las cifras publicadas son las del índice** (`eval/results/cifras.json`). Ninguna cambia sin el visto bueno de René. Toda diferencia con un reporte de CESVI se muestra con su valor y su porcentaje. Ningún número se inventa: lo que falta entra como supuesto declarado, con su fuente y su rango.
- **Los textos de CESVI no salen de la laptop.** Las fotos y el material de AXA y lo marcado SOLO-CESVI no se suben a ningún lado; los lotes crudos quedan fuera de git. Las narraciones de `docs/ronda-final/casos-para-presentar.txt` sí van en el repo, porque son nuestras.
- **`packages/viewer` está congelado.** El 3D es Unity.
- **Unity solo reproduce.** El movimiento sale del resultado del solver y el daño, de `dano.perfil_m`.
- **Las pruebas, sin Blob:** ninguna prueba, e2e, ensayo ni medición automática baja el build de producción. Usan la copia de `.cache` o del release ([ADR 0120](adr/0120-uso-de-vercel-y-demo-local.md)). La excepción es `verificar-produccion`, que se corre a mano después de publicar.
- **CI en verde en el commit exacto** antes de fusionar, con «Create a merge commit». Nunca `push --force` a `main`.
- **IA responsable:** sin culpas ni diagnósticos, y con la leyenda ilustrativa en las vistas y las exportaciones (`docs/responsible-ai.md`).

## 8. Los pendientes después de la demo

Lo que ya sabemos de cada uno. El detalle está en `docs/PROGRESS.md`, sección «Endurecimiento pendiente».

- **Volcaduras.** Hoy, una volcadura sin choque se dice y no se calcula: «Croquis todavía no reconstruye volcaduras…» (`packages/cesvi/src/volcadura.ts`). El plan tiene cinco partes, de 32 a 47 h en total:
  1. velocidad por tramos (derrape, surcos y vueltas), con fuentes y paridad Python–TS;
  2. el evento «volcadura» con criterio de tropiezo sin objeto;
  3. las vueltas en la trayectoria hasta la pose narrada (falta un build de Unity para comprobarlo);
  4. el reposo medido desde el fin de los surcos;
  5. un dictamen real de volcadura de CESVI que reproduzca su cifra.
- **Alcances en el mismo sentido.** El de adelante queda en 0 km/h, y en dos ejemplos la animación no terminaba donde lo marcó el perito.
  - Desde el 2026-11-28 el 2D y el 3D marcan el reposo medido punteado y dicen la distancia; arriba de 3 m, un carril, sale un aviso ([`docs/progress/W.md`](progress/W.md), #432).
  - Una regla que quitara la cifra en esos casos quitaría la de ejemplos publicados: va aparte, con el antes y el después para René.
  - El arreglo de fondo está en el solver: `tryImpact` y `resolveSecondaryContact`, en Python y TS con paridad.
- **Las carambolas que faltan.** En la prueba ocurren <!--cifra:carambolas.prueba-->22 de 31<!--/cifra--> impactos posteriores ([`cesvi_r4b_carambolas_prueba.json`](../eval/results/cesvi_r4b_carambolas_prueba.json)). En cuatro expedientes (cesvi-0b1f65a976, cesvi-644f4d909d, cesvi-d6f456b23d y cesvi-31aa158ae6), el que golpea se detiene de 0.2 a 0.4 m antes del otro sin registrar el choque. Es el mismo paquete del solver que los alcances.
- **El reposo del caso 6 (Tsuru, Bahía de Kino).** En el ensayo en seco del 2026-11-28, el Tsuru llega detenido (0 km/h), como dice la narración, pero la animación termina a 3.7 m de su reposo narrado. La app muestra el aviso «más de un ancho de carril (3 m)… revisa las posiciones antes de citar la cifra». El arreglo es del solver (que la simulación termine en el reposo medido) y René lo dejó para después de la demo.
- **Colonias con SEPOMEX e INEGI.** Cuando las mismas dos calles se cruzan en varios lugares, la app ordena por «centro» o por la colonia si OSM la tiene; si no, lo dice y el perito elige (#388). Falta el catálogo de colonias por código postal de SEPOMEX o el Marco Geoestadístico del INEGI, registrado en `data/SOURCES.md`.
- **El 3D por partes.** El arranque del 3D de Unity se midió por partes el 2026-11-16 (`docs/ESTADO.md`, «El arranque del 3D de Unity, por partes»). Las ramas `perf/unity-armado-por-partes` y `perf/unity-armado-por-partes-v2`, para armar la escena por partes y que la página no se trabe más de 100 ms, no se fusionaron. Un cambio así requiere compilar Unity.
- **El repo nuevo.** No hay nada escrito en este repositorio sobre la mudanza: René tiene que decir a dónde va y qué se lleva. Lo que sí está decidido: el repositorio es público ([auditoría del 2026-11-15](auditoria/2026-11-15-fable.md)), los lotes crudos de CESVI no van en git, y los builds de Unity viven en releases y en Blob, no en el árbol.
- **Que las tandas suban sus resultados completos.** Hoy suben a su rama `resultados/…` solo `corrida.json` y los registros de cada paso. Los JSON de `eval/results/<tanda>/` y las capturas se quedan en la computadora del colaborador. Hay que agregarlos a lo que sube `tools/colaborador/tanda.ps1`, sin las carpetas «privadas» de AXA (sección 7).
- **Las huellas que terminan en la orilla.** En el caso 2, las huellas de derrape de 18 m entran al solver solo con su longitud y terminan en el impacto, 2.2 m después del borde de la calzada, no justo en la orilla. Que terminen en la orilla exacta es un cambio del solver, con paridad Python–TS.
- **Sin Overpass, las teselas.** Si Overpass no responde en 60 s, La escena se arma con las calles de las teselas del mapa, que no distinguen los cuerpos de una avenida; el caso las guarda y el 3D las dibuja, así que son coherentes, pero el lugar puede quedar unos metros corrido.
- **Interruptor de la cámara lenta en el 3D en vivo.** Unity ya tiene `VisorCaso.EnfasisActivo`; falta un mensaje del puente que lo cambie y un botón en la barra de reproducción. Requiere recompilar Unity. (En el video ya hay una casilla «Cámara lenta en el impacto» para cualquier cámara, desde el 2026-11-29.)
- **El poste: dos soluciones casi iguales.** El navegador muestra 50 km/h (47–52), la cifra publicada, y la tabla sin navegador da 53 (48–59): cada uno elige una de las dos soluciones que encuentra el solver (README, «Límites»). Falta ver por qué eligen distinto: quizá un desempate que depende de dónde corre el Monte Carlo (en otro worker en el navegador, en el mismo hilo en Node).
- **Del ensayo en seco del 2026-11-28** ([`docs/progress/W.md`](progress/W.md)):
  - El caso 2 (árbol en Paseo de los Matlatzincas) ya no cae en el entronque con Tollocan: desde el 2026-11-29 la narración nombra el cruce con la Calle San Miguel y el buscador lo encuentra solo (sección 0). Quedan dos cosas: los límites dicen que la curva se reconstruye en recta («no se conoce el trazo de la curva»), y La escena pone el árbol en la orilla derecha, aunque la narración dice que el auto salió por el costado exterior de una curva a la derecha.
  - En el caso 7, Lerdo de Tejada es de un solo sentido hacia el oeste en OSM. La narración (la moto le pega con el frente al costado derecho del Versa) pide que el Versa vaya al este.
