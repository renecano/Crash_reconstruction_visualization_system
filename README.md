# Croquis

> Reconstrucción de hechos de tránsito con física, a partir de lo que narra el perito, para los peritos de **CESVI México**.
> **Reconstrucción ilustrativa. No asigna culpa ni estima lesiones; el dictamen lo firma el perito.**

El perito narra el hecho como lo escribe en sus reportes. Croquis lo ordena en una escena donde cada dato lleva su cita o queda marcado como supuesto, la reconstruye con un solver propio, la muestra en 3D y arma un dictamen con la estructura de los reportes de CESVI. **La IA ordena lo narrado, la física decide los números y el 3D solo reproduce.**

- **En vivo:** <https://croquis-sage.vercel.app/cesvi>
- **Estado en dos páginas:** [`docs/ESTADO.md`](docs/ESTADO.md)
- **Instalar en un servidor propio:** [Instalación en un servidor de CESVI](#instalación-en-un-servidor-de-cesvi)
- **Plan vigente:** [`docs/cesvi/PLAN-CESVI.md`](docs/cesvi/PLAN-CESVI.md) (v4)

Toda cifra de este archivo sale de un script de `eval/` cuya salida está versionada en `eval/results/`; las principales están atadas al índice [`eval/results/cifras.json`](eval/results/cifras.json) y `node eval/verificar_cifras.mjs` falla si alguna deja de coincidir. Cada decisión técnica tiene su ADR en `docs/adr/`.

![AXA en el visor Unity, de día](docs/cesvi/u5/final/escala_elegida/axa-dia-cinematica.webp)

## El problema

Un perito de CESVI recibe un siniestro, revisa daños, posiciones y huellas, calcula velocidades y escribe un reporte. Lo hace a mano, con hojas de cálculo y un croquis. CESVI entregó **<!--cifra:corpus.reportes-->671<!--/cifra--> reportes** para este proyecto ([`eval/results/cesvi_corpus_extraccion.json`](eval/results/cesvi_corpus_extraccion.json)); de ahí salen el vocabulario, la estructura del dictamen y los casos con los que se mide Croquis.

CESVI pidió cuatro cosas para esta versión (plan v4): el 3D en Unity, los puntos intermedios y el punto inicial del choque, objetos que se pueden mover y un terreno que afecta la reconstrucción.

## Qué hace

1. **Narrar.** El perito escribe o pega su narración. Antes de salir del navegador se quitan nombres, teléfonos, placas, VIN, folios, pólizas y números de siniestro; las cifras del hecho (masas, distancias, años) se conservan. Claude ordena el texto en datos con su cita literal; un verificador descarta toda cita que no esté en el texto.
2. **Colocar.** En el mapa, una pregunta a la vez: dónde fue, posiciones de impacto y finales, el primer golpe, puntos de paso, objetos y terreno (superficies, topes, relieve real).
3. **Reconstruir.** El solver busca las velocidades que reproducen la evidencia y da su rango. Dice qué evidencia fija cada número, qué queda como supuesto y qué parte de la deformación medida explica la reconstrucción. Si dos hipótesis no caben juntas, muestra las dos y el perito elige.
4. **Ver.** El visor Unity reproduce el resultado: trayectorias, personas, día y noche, lluvia, y edición en 3D que vuelve a correr el solver. El perito pausa, repite, cambia la velocidad y va al instante del impacto. Después de su primer impacto, cada vehículo se ve deformado con el perfil de aplastamiento que calculó el solver.
5. **Comparar.** Contra el reporte de CESVI, con el valor y el porcentaje de cada diferencia; y, si se quiere, contra la versión que declara un conductor.
6. **Dictaminar.** El dictamen sale en PDF y Word con la estructura de los reportes de CESVI, con las fotos del 3D, los supuestos y la leyenda ilustrativa.

![Edición en 3D: al mover un objeto, el caso se vuelve a calcular](docs/cesvi/u6/produccion/2-arrastrando-poste.png)
![AXA a 3 s del impacto: la parte trasera de la pickup golpeada, con el daño del solver](docs/cesvi/u8/capturas/axa-dia-t3-cerca-veh-b-200-6-1.6.webp)

## Qué no hace

- No asigna culpa ni dice quién miente.
- No estima lesiones ni muestra contenido gráfico de personas lesionadas.
- No inventa números: lo que el reporte o el perito no dan entra como supuesto declarado, con su justificación y su rango.
- No sustituye al perito: él elige entre hipótesis, corrige la escena y firma.
- Unity no calcula: todo movimiento sale del resultado del solver.

## Cómo probarlo

### En vivo

<https://croquis-sage.vercel.app/cesvi>. Abre el caso de AXA (A2010930) o empieza un «Caso nuevo». La [reproducción de reportes](https://croquis-sage.vercel.app/cesvi/reproduccion) muestra los <!--cifra:er4.prueba-->205<!--/cifra--> casos de la prueba congelada. Las páginas del producto anterior (`/demo`, `/relato`, `/visor`, `/croquis`, `/publico`, `/historia`) llevan a la portada.

### En local (Windows, PowerShell)

Requisitos: Node 24.12, pnpm 12, Python 3.14 y uv (versiones en [`docs/adr/0001-stack.md`](docs/adr/0001-stack.md)).

```powershell
pnpm install
uv sync --all-packages --all-groups
pnpm dev                      # http://localhost:3000/cesvi
```

- **Sin llave de Claude,** el caso de AXA y la reproducción de reportes funcionan completos; leer una narración nueva con Claude necesita la llave.
- **Con llave:** copia `.env.example` a `.env.local` y pon tu `ANTHROPIC_API_KEY`. Hay un tope de gasto diario, que reserva el costo máximo de cada lectura antes de hacerla ([ADR 0140](docs/adr/0140-tope-de-gasto-con-reserva.md)), y un límite de peticiones por hora por ruta.
- **El 3D** baja el build de Unity y los modelos de Vercel Blob; sin red se usa el visor three.js de respaldo.

Pruebas:

```powershell
pnpm test                                   # TypeScript (Vitest)
uv run pytest -n auto                       # Python (referencia del solver)
pnpm --filter @croquis/web test:e2e         # Playwright, una e2e por flujo principal
dotnet test apps/visor-unity/tests/Croquis.Core.Tests -c Release   # núcleo del visor
node eval/verificar_cifras.mjs              # las cifras publicadas contra eval/results
```

El visor de escritorio y los builds de Unity no se compilan en CI; se publican con `tools/unity/` (ver [`docs/progress/U.md`](docs/progress/U.md)).

## Instalación en un servidor de CESVI

El paso a paso para que CESVI corra Croquis en su propio servidor, sin Vercel ni Vercel Blob. Usa el mismo modo local de la demo de respaldo ([`LEEME-DEMO-LOCAL.md`](LEEME-DEMO-LOCAL.md), ADR 0120): el visor de Unity y los modelos de los vehículos se sirven desde el propio servidor. Estos pasos se escribieron a partir de ese modo, que sí se probó; todavía no se han corrido en un servidor de CESVI.

### Supuestos

Ningún dato de esta tabla lo dio CESVI. Si su infraestructura es distinta, cambien el valor y lo demás sigue igual.

| Qué                      | Supuesto                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| Sistema operativo        | Ubuntu Server 24.04 LTS, x86-64                                                          |
| Máquina                  | 4 vCPU, 8 GB de RAM (16 GB si quieren compilar más rápido) y 40 GB de disco              |
| Dirección                | `croquis.cesvi.com.mx` (cámbienla en todos los pasos por la suya)                        |
| Acceso                   | Red interna o VPN de CESVI; si se abre a internet, con contraseña (paso 7)               |
| Salida a internet        | HTTPS hacia los servicios de la tabla «Qué sale a internet»                              |
| Usuario y carpeta        | Usuario de sistema `croquis`, código en `/opt/croquis/app`                               |
| Servidor web             | Nginx delante de Croquis; Croquis escucha solo en `127.0.0.1:3000`                       |
| Certificado              | Let's Encrypt si la dirección es pública; si es interna, el certificado interno de CESVI |
| Navegador de los peritos | Google Chrome reciente (el 3D de Unity está probado ahí)                                 |
| Llaves                   | Propias de CESVI (Claude y, si la quieren, Esri). Nunca las del equipo Croquis           |

### 1. Preparar el servidor

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl ca-certificates nginx
```

### 2. Node 24 y pnpm

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pnpm@12.11.2
node --version    # v24.x
pnpm --version    # 12.11.2
```

Son las versiones del repositorio (`package.json` y [`docs/adr/0001-stack.md`](docs/adr/0001-stack.md)). Python y uv no hacen falta para servir la app: solo para las pruebas de la referencia del solver.

### 3. Usuario y código

```bash
sudo useradd --system --create-home --home-dir /opt/croquis --shell /bin/bash croquis
sudo -u croquis git clone --depth 1 \
  https://github.com/renecano/Crash_reconstruction_visualization_system.git /opt/croquis/app
```

Esto baja la última versión de `main`. Para la versión exacta de la demo, agreguen `--branch demo-cesvi-2026-11-29b` antes de la dirección. `--depth 1` baja solo la versión actual y no el historial (más de 1.5 GB).

### 4. Llaves y configuración

Cada llave es de CESVI y se paga con su cuenta:

- **Claude** (obligatoria para leer narraciones nuevas): en <https://console.anthropic.com>, una llave de API, con un límite de gasto mensual en la consola. Sin ella funcionan el caso de AXA, los casos de ejemplo con su lectura guardada, la reconstrucción, el 3D y el dictamen.
- **Esri** (opcional): en ArcGIS Location Platform. Una llave solo de Basemaps, con la dirección del servidor como referrer, para la foto satelital del piso en el 3D (`NEXT_PUBLIC_ESRI_API_KEY`). Otra, solo de geocodificación y solo del servidor, como respaldo del buscador del lugar (`ESRI_GEOCODE_API_KEY`). Sin ellas, el 3D usa el mapa de calles y el buscador usa los servicios de OpenStreetMap.

Creen el archivo y protéjanlo:

```bash
sudo -u croquis nano /opt/croquis/app/apps/web/.env.local
sudo chmod 600 /opt/croquis/app/apps/web/.env.local
```

Con este contenido:

```ini
ANTHROPIC_API_KEY=
CROQUIS_LLM_MODEL=claude-sonnet-5-5
# Tope de gasto diario en USD; 0 apaga la lectura con Claude
CROQUIS_LLM_DAILY_BUDGET_USD=2
# Lecturas por hora por dirección IP
CROQUIS_LLM_RATE_LIMIT_PER_HOUR=20
# Opcionales (Esri)
NEXT_PUBLIC_ESRI_API_KEY=
ESRI_GEOCODE_API_KEY=
# La dirección pública del sitio
NEXT_PUBLIC_SITE_URL=https://croquis.cesvi.com.mx
```

- El archivo no va a git (`.gitignore`) y la app nunca lo muestra ni lo copia.
- Las variables `NEXT_PUBLIC_` quedan dentro de la compilación: si cambian, hay que volver a compilar (paso 5). Las demás se leen al arrancar: basta con reiniciar el servicio.
- Upstash Redis no hace falta. Sin él, el gasto del día se lleva en un archivo del servidor y el límite por hora en memoria; este último vuelve a cero al reiniciar el servicio.

### 5. Instalar y compilar

```bash
sudo -iu croquis
cd /opt/croquis/app
pnpm install --frozen-lockfile
node tools/unity/visor-local.mjs preparar
CROQUIS_VISOR=local pnpm --filter @croquis/web build
grep '"base"' apps/web/public/visor-unity/local/manifest.json    # debe decir "base": "/"
exit
```

- `preparar` baja una vez el visor de Unity del release público de GitHub (unos 36 MB) y lo deja dentro de la app, con los modelos de los vehículos. Nada sale de Vercel Blob.
- `CROQUIS_VISOR=local` es lo que hace que la app use esa copia. Sin él, el 3D lo pediría a Vercel Blob.
- La compilación tarda unos minutos. Si Next.js se detiene la primera vez con un aviso de seguridad, corran el mismo comando otra vez: sigue.

### 6. Croquis como servicio

`/etc/systemd/system/croquis.service`:

```ini
[Unit]
Description=Croquis
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=croquis
WorkingDirectory=/opt/croquis/app/apps/web
Environment=NODE_ENV=production
ExecStart=/usr/bin/node node_modules/next/dist/bin/next start -p 3000 -H 127.0.0.1
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now croquis
sudo systemctl status croquis       # active (running)
journalctl -u croquis -f            # el registro en vivo
```

### 7. Nginx y HTTPS

`/etc/nginx/sites-available/croquis`:

```nginx
server {
    listen 80;
    server_name croquis.cesvi.com.mx;

    # Margen para las peticiones de la app; el PDF del reporte se lee en el navegador, no se sube
    client_max_body_size 10m;

    # Si Croquis se abre fuera de la red interna (paso opcional de abajo):
    # auth_basic "Croquis";
    # auth_basic_user_file /etc/nginx/croquis.htpasswd;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        # Sobrescribir, no agregar: el límite por hora toma la primera IP de este encabezado
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 120s;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/croquis /etc/nginx/sites-enabled/croquis
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

- **HTTPS con dirección pública:** `sudo apt install -y certbot python3-certbot-nginx` y `sudo certbot --nginx -d croquis.cesvi.com.mx`. Certbot agrega el bloque de HTTPS y renueva solo.
- **HTTPS con dirección interna:** pongan el certificado interno de CESVI en un bloque `listen 443 ssl;` con `ssl_certificate` y `ssl_certificate_key`, y el mismo `location /`.
- **Contraseña (si se abre fuera de la red interna):** Croquis todavía no tiene cuentas. `sudo apt install -y apache2-utils`, `sudo htpasswd -c /etc/nginx/croquis.htpasswd perito` (pide la contraseña), quiten el `#` de las dos líneas `auth_basic` y recarguen Nginx.
- **Cortafuegos:** `sudo ufw allow OpenSSH`, `sudo ufw allow 'Nginx Full'` y `sudo ufw enable`. El puerto 3000 queda cerrado hacia fuera.

### 8. Comprobar

```bash
S=https://croquis.cesvi.com.mx
curl -s $S/visor-unity/manifest.json | grep '"base": "/"'                    # el 3D sale del servidor
curl -s -o /dev/null -w "%{http_code}\n" $S/modelos/vehiculos/vehiculos.json  # 200
curl -s -o /dev/null -w "%{http_code}\n" $S/cesvi/casos/a2010930              # 200
```

(Con contraseña, agreguen `-u perito` a cada `curl`.) Después, en Chrome, en `https://croquis.cesvi.com.mx/cesvi`:

1. Abran el caso de AXA: el 3D carga y se reproduce.
2. Bajen el dictamen en PDF y en Word.
3. «Caso nuevo», peguen una narración y «Leer la narración»: si lee, la llave de Claude quedó bien.

### Qué sale a internet

| Desde        | Hacia                                                                       | Para qué                                           |
| ------------ | --------------------------------------------------------------------------- | -------------------------------------------------- |
| El servidor  | `api.anthropic.com`                                                         | Leer la narración (el texto, sin datos personales) |
| El servidor  | `nominatim.openstreetmap.org`, `photon.komoot.io`, `geocode-api.arcgis.com` | Buscar el lugar por su nombre                      |
| El servidor  | `overpass-api.de`, `api.openstreetmap.org`, `router.project-osrm.org`       | Las calles del lugar y las rutas                   |
| El servidor  | `copernicus-dem-30m.s3.amazonaws.com`                                       | El relieve del terreno                             |
| El servidor  | `github.com`, `registry.npmjs.org`, `deb.nodesource.com`                    | Solo al instalar y al actualizar                   |
| El navegador | `tiles.openfreemap.org`, `ibasemaps-api.arcgis.com`                         | Los mosaicos del mapa y la foto satelital          |

Los nombres, teléfonos, placas, VIN, folios, pólizas y números de siniestro se quitan en el navegador antes de enviar el texto a Claude. Croquis no guarda los casos en el servidor: hoy cada caso vive en el navegador de quien lo hace. En el servidor solo quedan `.env.local` y el contador del gasto del día; respalden `.env.local`.

### Actualizar a una versión nueva

```bash
sudo -iu croquis
cd /opt/croquis/app
git fetch --depth 1 origin main && git reset --hard FETCH_HEAD
pnpm install --frozen-lockfile
node tools/unity/visor-local.mjs preparar
CROQUIS_VISOR=local pnpm --filter @croquis/web build
exit
sudo systemctl restart croquis
```

`reset --hard` deja intactos `.env.local` y todo lo que no está en git; el contador del gasto del día puede volver a cero. Para volver a una versión anterior, cambien `main` por su etiqueta (por ejemplo `demo-cesvi-2026-11-29b`).

### Si algo falla

| Qué pasa                                                 | Qué hacer                                                                                                               |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| La compilación se detiene con un aviso de seguridad      | Correr el mismo comando otra vez (paso 5)                                                                               |
| El 3D no carga, o el manifiesto no dice `"base": "/"`    | Repetir `preparar` y compilar con `CROQUIS_VISOR=local`; reiniciar el servicio                                          |
| «Caso nuevo» dice que no hay lectura con IA              | Revisar `ANTHROPIC_API_KEY` en `apps/web/.env.local`, el tope diario y la salida a `api.anthropic.com`; reiniciar       |
| El mapa sale en blanco                                   | El navegador del perito no llega a `tiles.openfreemap.org`; la escena se puede colocar igual                            |
| No aparece la foto satelital en el 3D                    | Falta `NEXT_PUBLIC_ESRI_API_KEY` o su referrer no es la dirección del servidor; después de cambiarla, volver a compilar |
| `502 Bad Gateway`                                        | El servicio no corre: `sudo systemctl status croquis` y `journalctl -u croquis -n 100`                                  |
| Todos los peritos chocan con el límite por hora a la vez | Revisar que Nginx envíe `X-Forwarded-For $remote_addr` (paso 7); si todos salen por la misma IP, subir el límite        |

## Resultados medidos

### Contra los reportes de CESVI (E-R4 v4)

A Croquis se le da solo la narración de cada reporte, sin sus conclusiones, y lo que obtiene se compara con lo que concluyó CESVI. La prueba son 205 reportes apartados antes de ajustar nada. Medición: [`eval/results/cesvi_r4_v4_reproduccion_prueba.json`](eval/results/cesvi_r4_v4_reproduccion_prueba.json); las cuatro versiones lado a lado, en [`cesvi_r4_v4_comparacion.json`](eval/results/cesvi_r4_v4_comparacion.json).

| Qué se compara                                          | Croquis                                                          | Línea base                                                                       |
| ------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Modalidad, contra el título del reporte                 | <!--cifra:er4.modalidad_titulo-->91 de 156 (58.3 %)<!--/cifra--> | <!--cifra:er4.regla_simple-->58 de 156 (37.2 %)<!--/cifra--> (siempre «alcance») |
| Modalidad, contra la etiqueta de la lectura del reporte | 80 de 190 (42.1 %)                                               | 35.3 % (siempre «otra»)                                                          |
| Modalidades con choque entre vehículos u objetos        | 74 de 123 (60.2 %)                                               | 37.4 % (siempre «alcance»)                                                       |
| Zonas de contacto que da el reporte y Croquis encuentra | 222 de 312 (71.2 %)                                              | —                                                                                |
| Zonas que da Croquis y están en el reporte              | 222 de 362 (61.3 %)                                              | —                                                                                |
| Primer impacto de la secuencia                          | 92 de 135 (68.1 %)                                               | —                                                                                |
| Secuencia completa                                      | 69 de 135 (51.1 %)                                               | —                                                                                |
| Reportes que se reconstruyen y se ven en 3D             | 205 de 205                                                       | —                                                                                |
| Velocidades por deformación                             | 0 de 5                                                           | Las narraciones no traen el ancho L                                              |

La modalidad contra el título sale de [`cesvi_r4c_titulo_prueba.json`](eval/results/cesvi_r4c_titulo_prueba.json). La v4 da lo mismo que la v3 en todos estos ejes: entre una y otra cambió el solver, no la lectura ni las reglas.

**Reversa** ([`cesvi_r4_reversa.json`](eval/results/cesvi_r4_reversa.json)). La narración sin conclusiones no dice quién retrocedía, así que la modalidad «reversa» queda en 0 de 9. Dado quién retrocede según el propio reporte, el golpe queda en la parte posterior del vehículo en 9 de 12 reportes de la prueba (21 de 26 en desarrollo) de los que tienen daño posterior.

**Carambolas** ([`cesvi_r4b_carambolas_prueba.json`](eval/results/cesvi_r4b_carambolas_prueba.json)). De 33 reportes de la prueba con tres o más vehículos, los 33 se reconstruyen y se ven en 3D; ocurren <!--cifra:carambolas.prueba-->22 de 31<!--/cifra--> impactos posteriores (en desarrollo, <!--cifra:carambolas.desarrollo-->42 de 55<!--/cifra-->; con la primera versión, 2 de 32). Hasta el 2026-11-26 decía 21 de 31 y 44 de 55: la clase y la masa que salen del modelo (#311) cambiaron en qué casos ocurría un choque fantasma de la reconstrucción previa que coloca a los vehículos sin posición del perito; corregido ese choque (#323), se recupera un impacto y se agregan tres, y en cuatro expedientes el impacto posterior sigue sin ocurrir (queda pendiente en el solver). Antes del 2026-11-23 decía 20 de 31 y 40 de 55. Desde la ronda 4, donde la evidencia no fija una velocidad se supone la típica de la vía según su clase en el texto del lugar (LGMSV: carreteras de 80 a 110 km/h, calles 30), declarada con su rango; con eso, en la prueba ganan su impacto posterior una carretera y una calle, y lo pierde otra calle. En desarrollo también cuenta la masa de la ficha del fabricante de cada modelo.

### Los cinco ejemplos de la app, en el navegador

| Ejemplo                       | Cifra                                                       | De dónde sale                                                                                           |
| ----------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Crucero de noche              | <!--cifra:ejemplos.crucero-->20 km/h (1–27)<!--/cifra-->    | [`t11/ejemplos.json`](eval/results/t11/ejemplos.json)                                                   |
| Alcance con deformación       | <!--cifra:ejemplos.alcance-->53 km/h (44–53)<!--/cifra-->   | [`verif-produccion/ejemplos-2026-11-28.json`](eval/results/verif-produccion/ejemplos-2026-11-28.json)   |
| Carambola de noche con lluvia | <!--cifra:ejemplos.carambola-->24 km/h (20–32)<!--/cifra--> | [`verif-produccion/ejemplos-2026-11-28.json`](eval/results/verif-produccion/ejemplos-2026-11-28.json)   |
| Reversa en pendiente          | <!--cifra:ejemplos.reversa-->20 km/h (17–26)<!--/cifra-->   | [`t11/ejemplos.json`](eval/results/t11/ejemplos.json)                                                   |
| Poste en terracería           | <!--cifra:ejemplos.poste-->50 km/h (47–52)<!--/cifra-->     | [`verif-produccion/ejemplos-poste-427-1.json`](eval/results/verif-produccion/ejemplos-poste-427-1.json) |

Cada una es la del vehículo que dice el índice (`eval/results/cifras.json`), medida en el navegador como la colocaría el perito; los demás vehículos y el detalle están en esos archivos.

### AXA A2010930, con sus dos lecturas

| Lectura                                                | CESVI      | Croquis                                         | Diferencia                               |
| ------------------------------------------------------ | ---------- | ----------------------------------------------- | ---------------------------------------- |
| Método de CESVI, por la separación de los restos       | 60.27 km/h | 60.27 km/h                                      | 0                                        |
| Método de CESVI, por deformación                       | 63.15 km/h | 63.90 km/h                                      | +0.75 km/h                               |
| Reconstrucción física, «La más cercana al daño medido» | 63.15 km/h | <!--cifra:axa.v2-->57 km/h (55–79)<!--/cifra--> | −6.28 km/h, −9.94 % (56.87 contra 63.15) |
| Alternativa, «Cuadra con el reposo supuesto»           | 63.15 km/h | 34.44 km/h                                      | supuesto                                 |

- **De dónde sale:** la reproducción del método, de [`axa_diagnostico.json`](eval/results/axa_diagnostico.json); la reconstrucción física, de [`axa_rango_estable.json`](eval/results/axa_rango_estable.json) (20 semillas, 32 simulaciones); las dos hipótesis, de [`w8/axa_hipotesis.json`](eval/results/w8/axa_hipotesis.json), del 14 de noviembre: después solo cambiaron los rangos ([`w8/t3_comparacion.json`](eval/results/w8/t3_comparacion.json)).
- **Decimales:** la reconstrucción se muestra en enteros y el método de CESVI con dos decimales ([ADR 0138](docs/adr/0138-formateador-unico-y-cifras-publicadas.md)).
- **Estabilidad:** con 20 semillas, el mejor ajuste y su rango no se mueven (0 km/h de diferencia entre semillas).
- **Por qué dos hipótesis:** el reposo que el reporte no da (supuesto) y la deformación medida no caben juntos. El perito elige; mientras no elija, se ve la más cercana al daño medido. Se llama así, y no «cuadra con el daño», porque queda en el borde bajo de lo que explica esa deformación; la app lo dice junto a la cifra.
- **El rango no es una garantía.** En casos fabricados con velocidad verdadera conocida, el p10–p90 la contuvo <!--cifra:cobertura.rango-->404 de 579 (69.8 %)<!--/cifra--> de las veces, y lo esperado es cerca de 80 % ([`t3_cobertura.json`](eval/results/t3_cobertura.json), 200 casos por escena; con los supuestos del impacto fijos, como antes de la Tanda 3, eran 348 de 579, 60.1 %). El perito lo lee entre los límites y en el dictamen. **En choques laterales el rango tiende a quedarse corto por arriba:** de los 34 casos que salieron del rango con el arreglo del solver (#369), 28 son laterales, 23 de ellos con la velocidad verdadera por encima del p90 ([`t3_cobertura_detalle`](eval/results/t3_cobertura_detalle/main_vs_369.txt)).
- **Supuestos sorteados:** la restitución, la razón de impulso y el arrastre después del impacto entran al rango con sus intervalos ([ADR 0139](docs/adr/0139-supuestos-del-impacto-en-el-rango.md)).
- Nada se ajusta para coincidir con el reporte.

### Solver y visor

| Qué                                                             | Resultado                                                                                                                           | Dónde                                                                 |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Paridad del solver TS con la referencia Python                  | <!--cifra:paridad.numeros-->89,710<!--/cifra--> números en <!--cifra:paridad.escenas-->14<!--/cifra--> escenas, diferencia máxima 0 | [`e7_parity.json`](eval/results/e7_parity.json)                       |
| El mismo resultado en Chromium, Firefox y WebKit (E8)           | idéntico bit a bit en 14 de 14 escenas, el solver y el horneado (2026-11-15)                                                        | [`e8_determinism.json`](eval/results/e8_determinism.json)             |
| Resultado completo de AXA en el navegador (laptop de 8 GB)      | mediana de 5.1 s en tres corridas (2026-11-15), meta ≤ 10 s                                                                         | [`axa_tiempo_navegador.json`](eval/results/axa_tiempo_navegador.json) |
| Visor Unity en la web, nivel medio, laptop con Intel UHD, 1080p | 64.7 y 62.1 fps en la escena de referencia (día/noche)                                                                              | [`e6_unity_media.json`](eval/results/e6_unity_media.json)             |
| Lo mismo en carambola (la escena más pesada)                    | 59.6 y 56.3 fps: no llega a 60                                                                                                      | [`e6_unity_media.json`](eval/results/e6_unity_media.json)             |
| Visor de escritorio, nivel alto, RTX 4070 Laptop, 1080p         | de 312 a 415 fps en AXA, carambola y lateral                                                                                        | [`e6_unity_escritorio.json`](eval/results/e6_unity_escritorio.json)   |

Las cifras de fps son del build anterior al que hoy está publicado, que ya trae el daño en la carrocería; con el actual no se han vuelto a medir. El actual pesa 69.4 MB (31.2 MB con Brotli) y en la laptop arranca en 12.7 s ([`unity_build.json`](eval/results/unity_build.json)).

La reversa se reconstruye a la velocidad de una maniobra de reversa (<!--cifra:reversa.velocidad-->5.68 km/h (3.06–9.07)<!--/cifra-->; NHTSA, DOT HS 811 024) cuando el perito no la da: [`t3_3_reversa.json`](eval/results/t3_3_reversa.json).

Las evaluaciones anteriores al trabajo con CESVI (E1 a E9: extracción de relatos, rigidez por clase, proyección de peatones, daño contra autos reales) siguen en `eval/results/` y se describen en [`docs/historial/README-v1.md`](docs/historial/README-v1.md).

## Mapa del repo

Dos frentes con carpetas propias (plan v4, §3):

- **U · visor Unity, contratos e integración**
  - `apps/visor-unity`: el visor. `Croquis.Core` no depende de Unity y se prueba con `dotnet test`.
  - `tools/unity`: builds, publicación en Blob, mediciones y el modo foto.
  - `packages/scene-schema`: los contratos (`escena`, `resultado` y `caso3d`) en JSON Schema. Zod, Pydantic y C# se generan; no se editan a mano.
- **W · web y física**
  - `apps/web`: Next.js. `/cesvi` es el producto; `/api/cesvi` y `/api/relieve`, sus rutas.
  - `packages/cesvi`: del expediente a la escena, reconstrucción, hipótesis, comparación con el reporte y dictamen.
  - `packages/solver-ts`: el solver de producción. `solver/`: la referencia en Python.
  - `packages/extraction` y `packages/croquis-2d`: lectura de la narración y croquis 2D.
  - `eval`: scripts de evaluación y `eval/results/`. `data`: datos con su registro de fuentes.
- **Documentación**
  - [`docs/ESTADO.md`](docs/ESTADO.md): qué existe, qué falta y qué está bloqueado.
  - `docs/progress/U.md` y `docs/progress/W.md`: bitácoras por frente. `docs/PROGRESS.md`: índice.
  - `docs/adr/`: decisiones. `docs/physics.md`: la física, con sus fuentes.
  - `docs/historial/`: planes anteriores y el README de antes de CESVI.

`packages/viewer` (el visor three.js) queda congelado como respaldo.

## Datos y recursos

Registro completo: [`data/SOURCES.md`](data/SOURCES.md) (datos) y [`assets/ASSETS.md`](assets/ASSETS.md) (recursos), con origen, URL, fecha, licencia y script.

| Qué                                            | Fuente                                    | Licencia o condición                                                      |
| ---------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| 671 reportes de hechos de tránsito             | CESVI México                              | De uso libre para este proyecto; los lotes crudos no van a git por tamaño |
| Rigidez por clase, inercias, pruebas de choque | NHTSA (Vehicle Crash Test Database, CISS) | Dominio público de EE. UU.                                                |
| Velocidad en reversa                           | NHTSA, DOT HS 811 024                     | Dominio público de EE. UU.                                                |
| Fricción, percepción-reacción, proyección      | Literatura citada en `docs/physics.md`    | Se cita; no se redistribuye                                               |
| Calles y mapas                                 | OpenStreetMap                             | ODbL, con atribución en cada vista                                        |
| Relieve                                        | INEGI, Copernicus GLO-30 y SRTM           | Abiertos; condiciones de cada uno en `data/SOURCES.md`                    |
| Cuerpos de las personas                        | MakeHuman                                 | CC0                                                                       |
| Texturas, árboles y cielos                     | Poly Haven                                | CC0                                                                       |
| Tipografías                                    | Geist y Roboto                            | SIL OFL 1.1                                                               |

Los modelos de vehículos son genéricos por clase, sin logotipos ni marcas.

## IA responsable

Detalle en [`docs/responsible-ai.md`](docs/responsible-ai.md).

- **La IA solo ordena:** produce la escena. No genera geometría, trayectorias ni números físicos.
- **Cada dato lleva su fuente:** la cita literal, o la marca de supuesto con su justificación.
- **Datos personales:** se quitan en el navegador antes de enviar el texto a Claude.
- **Sin culpas ni diagnósticos:** los avisos dicen qué no cabe con la evidencia y qué conviene revisar, nunca quién tuvo la culpa.
- **Leyenda ilustrativa** en cada vista y en cada exportación.
- **Toda diferencia con un reporte de CESVI** se muestra con su valor y su porcentaje.

## Límites

- **La narración manda.** Si no dice quién retrocedía o no trae el ancho dañado, Croquis no lo adivina: por eso la reversa y las velocidades por deformación quedan en cero en la E-R4.
- **Rigidez de otra flota.** La rigidez por clase viene de pruebas de vehículos de Estados Unidos.
- **Volcadura.** Una volcadura sin choque no se reconstruye: la app lo dice y deja el croquis y el dictamen sin cifra de velocidad (`packages/cesvi/src/volcadura.ts`). Con choque, el solver decide si un vehículo se vuelca, pero no integra el giro en el tiempo; el 3D lo ilustra.
- **El reposo de la animación.** La simulación no siempre termina en el reposo que marcó el perito. El 2D y el 3D marcan el reposo medido punteado y los límites dicen a cuántos metros termina; si pasa de un ancho de carril (3 m), la app lo avisa junto a la cifra (`packages/cesvi/src/candado.ts`, `REPOSO_LEJOS_M`). Que la simulación termine en el reposo medido es un arreglo del solver, pendiente.
- **Cuando la evidencia no cuadra.** Si la animación no muestra lo que dice la cifra, Croquis no presenta la velocidad y dice por qué (el candado). Si una velocidad medida no cabe con las posiciones, la app muestra la reconstrucción física sin ella y el conflicto a la vista.
- **Reversa.** El vehículo llega a velocidad constante: no se modela el arranque desde detenido. La velocidad supuesta sale de maniobras rutinarias de reversa, no de reversas que terminaron en choque.
- **Daño en el 3D.** El visor deforma la carrocería con el perfil del solver ([ADR 0117](docs/adr/0117-el-dano-del-solver-en-unity.md)). Cuando el perito no captura las medidas C1–C6, ese perfil es una estimación pareja en todo el ancho: el daño se ve como un hundimiento uniforme, no como la lámina real.
- **Dos soluciones casi iguales.** En el ejemplo del poste, el solver encuentra dos soluciones que cuadran con la evidencia casi igual de bien («La que mejor cuadra con la evidencia» y «… · otra solución»). El navegador muestra la del Sentra a <!--cifra:ejemplos.poste-->50 km/h (47–52)<!--/cifra--> (la publicada, medida dos veces en producción y en la tanda 14), y la tabla sin navegador (`eval/results/ejemplos_en_su_lugar/cifras.json`) toma la otra, 53 km/h (48–59), con el Mazda en el límite de su rumbo. La comparación de las tandas lo marca como «distinta contra la tabla» ([`t14-visor/comparacion.json`](eval/results/t14-visor/comparacion.json)); la cifra publicada es la del navegador.
- **Una velocidad que la reconstrucción no fija.** Si el rango de un vehículo es más ancho que su punto medio (la moto del caso 5 de la demo, 28–122 km/h), su mejor ajuste no se muestra como cifra: la cifra grande es la del vehículo mejor fijado (el camión, 56 km/h (51–57)) y la moto lleva su rango y, si hay proyección del motociclista, la cota de Searle (`apps/web/src/lib/reconstruccion-lab.ts`, `protagonista`).
- **El rango.** Contuvo la velocidad verdadera menos veces de lo esperado en la prueba de cobertura (arriba). Esa prueba mide la incertidumbre dentro del modelo, no su parecido con un choque real.
- **Rendimiento.** En la laptop de 8 GB, la carambola en nivel medio queda en 56 a 60 fps.
- **Acceso.** `/cesvi` es público y no hay cuentas; cuando los peritos usen sus propios casos hará falta autenticación. El límite de lecturas por hora es por dirección IP.
- **Tope de gasto.** Una lectura con Claude se niega cuando lo que queda del tope diario no cubre su reserva, aunque su costo real sea menor ([`reserva_tope.json`](eval/results/reserva_tope.json)).

La lista completa de lo pospuesto está en `docs/PROGRESS.md`, «Endurecimiento pendiente».

## Siguiente paso

1. La demo con CESVI y sus comentarios; para seguir sin Claude Code, [`docs/ENTREGA.md`](docs/ENTREGA.md).
2. Volver a medir los fps con el build que ya trae el daño, y las fotos de promoción con ese build.
3. W9: las relecturas grabadas y el prompt del corpus (gasta API; lo autoriza René).
4. La segunda ronda con personas y sus tres problemas más frecuentes.

## Licencia y atribución

- **Código:** MIT (`LICENSE`).
- **Reportes de CESVI:** de uso libre para este proyecto, por entrega de CESVI México.
- **OpenStreetMap:** © colaboradores de OpenStreetMap, ODbL.
- **NHTSA:** datos públicos del gobierno de EE. UU.; se cita a NHTSA.
- **Recursos:** ver [`assets/ASSETS.md`](assets/ASSETS.md).
