"use client";

/**
 * El 3D de un caso de `/cesvi` con Unity (U6): las mismas notas y la misma escena que el visor
 * three.js, que queda de respaldo. Agrega el modo edición (mover objetos y marcar puntos de C1 en
 * el 3D) y «Descargar paquete 3D».
 *
 * `?visor=ligero` en la dirección abre directo el visor three.js (para comparar o diagnosticar).
 * Un navegador automatizado (las e2e, `navigator.webdriver`) también abre el ligero, salvo que la
 * prueba pida Unity con `window.__croquisVisorUnity = true`: así CI no baja el build de 70 MB en
 * cada flujo, y la e2e de U6 usa un Unity de mentira (`e2e/unity-falso.js`).
 */
import { especEnReposoMedido, type Expediente } from "@croquis/cesvi";
import type { EscenaSpec, HerramientaEdicion, MensajesDeUnity } from "@croquis/scene-schema";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ComponentProps } from "react";
import { especDel3d, NotasDel3d, Visor3dCaso } from "@/components/cesvi/caso/reconstruccion";
import { paisajeDelClima, paisajeDelMapa } from "@croquis/croquis-2d";
import { RADIO_CALLES_M } from "@/lib/calles-del-mapa";
import { downloadBytes } from "@/lib/download";
import { reconstruirEnNavegador } from "@/lib/reconstruct-client";
import { impactosAColocar } from "@/lib/pasos-caso";
import { nombreVehiculo } from "@/lib/escena-facil";
import { camarasDelCaso, camaraUnity } from "@/lib/visor-unity/camaras";
import type { CanalTiempo } from "@/lib/visor-unity/canal";
import { aplicarObjetoEditado, aplicarPuntoMarcado } from "@/lib/visor-unity/edicion";
import { nombreDelPaquete } from "@/lib/visor-unity/paquete";
import { EnRanura, useMarco } from "./marco-vista";
import { conCamaraAutomatica, conPisoYFantasma } from "@croquis/scene-schema";
import { ATRIBUCION_MAPA } from "@/lib/visor-unity/piso";
import { MAPA_REAL_APAGADO, PanelMapaReal, usePisoMapaReal } from "./mapa-real";
import { VisorUnity, type ApiVisorUnity, type VersionUnity } from "./visor-unity";

const HERRAMIENTAS: { id: HerramientaEdicion; texto: string; conVehiculo: boolean }[] = [
  { id: "mover", texto: "Mover objetos", conVehiculo: false },
  { id: "punto_inicial", texto: "Primer golpe", conVehiculo: false },
  { id: "choque_intermedio", texto: "Choque contra un objeto", conVehiculo: true },
  { id: "punto_paso", texto: "Punto de paso", conVehiculo: true },
];

export function VisorCasoUnity({
  expediente,
  onExpediente,
  editable = false,
  vehiculos = [],
  onApiUnity,
  presentar = null,
  onInstante,
  version = null,
  previos = null,
  ...props
}: ComponentProps<typeof Visor3dCaso> & {
  /** De dónde venía cada vehículo (trayecto previo ilustrativo), por id del expediente. */
  previos?: Readonly<Record<string, { lat: number; lon: number }>> | null;
  /** Ronda 4: la versión del caso que se ve en el 3D en vez de la reconstrucción (alternar). */
  version?: VersionUnity | null;
  /** Por dónde va el 3D, para el instante que comparten el 2D y el 3D (A6). */
  onInstante?: (t: number) => void;
  /**
   * En «Presentar» el 3D va detrás de la historia, a la derecha, con la órbita (toda la escena) y el
   * instante que marca cada capítulo. Sin notas ni botones: la historia los tapa.
   */
  presentar?: CanalTiempo | null;
  /** Una edición del 3D, ya llevada al expediente: el caso se recalcula y el 3D se vuelve a cargar. */
  onExpediente: (e: Expediente, mensaje: string) => void;
  /** Si se puede editar aquí (la reconstrucción, con el perito trabajando). */
  editable?: boolean;
  /** Los vehículos del caso, con su letra, para los puntos de C1. */
  vehiculos?: readonly { id: string; resId: string; letra: string }[];
  onApiUnity: (api: ApiVisorUnity | null) => void;
}) {
  const { r, calles = null, objetos = null, activo = true, camaraPedida = null } = props;
  const sp = useSearchParams();
  const [automatizado] = useState(
    () =>
      typeof navigator !== "undefined" &&
      navigator.webdriver &&
      !(window as unknown as { __croquisVisorUnity?: boolean }).__croquisVisorUnity,
  );
  const ligero = sp.get("visor") === "ligero" || (automatizado && sp.get("visor") !== "unity");
  const escena = useMemo(() => especDel3d(r, calles, objetos), [r, calles, objetos]);
  // El reposo medido, translúcido, donde la animación no termina en él (René, 2026-11-28); va como
  // fantasma mientras no se vea una versión de «¿Y si…?». Se calcula en el worker del solver.
  const [versionReposo, setVersionReposo] = useState<VersionUnity | null>(null);
  const conReposoLejos = (r.finContraReposo ?? []).some((f) => f.m >= 0.5);
  useEffect(() => {
    if (!conReposoLejos) return undefined;
    let vivo = true;
    reconstruirEnNavegador(
      especEnReposoMedido(escena as unknown as Record<string, unknown>) as unknown as EscenaSpec,
    )
      .then((resultado) => {
        if (vivo)
          setVersionReposo({
            clave: "reposo-medido",
            etiqueta: "Reposo medido",
            escena: null,
            resultado,
          });
      })
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, [conReposoLejos, escena]);
  // El paisaje del lugar con la cobertura del suelo de OSM, en el radio de los objetos (contrato #335);
  // sin ella, con el clima del lugar (Köppen-Geiger, solo México).
  const paisaje = useMemo(
    () =>
      !r.origen
        ? null
        : objetos
          ? paisajeDelMapa(objetos, { lon: r.origen[0], lat: r.origen[1], radioM: RADIO_CALLES_M })
          : // Sin los objetos de OSM (todavía no llegan o Overpass falló), el clima del lugar.
            paisajeDelClima(r.origen[1], r.origen[0]),
    [r.origen, objetos],
  );
  const [api, setApi] = useState<ApiVisorUnity | null>(null);
  // Todas las cámaras del caso (A6): generales, por vehículo y por persona, con el nombre del panel.
  const camaras = useMemo(() => {
    const res = r.resultado as unknown as {
      vehiculos?: { id: string; dimensiones?: { largo_m?: number } }[];
      personas?: { id: string; rol?: string }[];
    };
    const vs = expediente?.vehiculos ?? [];
    return camarasDelCaso(
      vehiculos.map((v) => {
        const ev = vs.find((x) => x.id === v.id);
        return {
          resId: v.resId,
          letra: v.letra,
          nombre: ev ? `${v.letra} · ${nombreVehiculo(ev, vs)}` : `Vehículo ${v.letra}`,
          cara:
            (expediente?.danos ?? []).find((d) => d.vehiculo === v.id && !d.dano_previo)?.zona
              .cara ?? null,
          largoM: res.vehiculos?.find((x) => x.id === v.resId)?.dimensiones?.largo_m,
        };
      }),
      (res.personas ?? []).map((p) => ({ id: p.id, rol: p.rol ?? "" })),
      conCamaraAutomatica(api?.puente),
    );
  }, [r, vehiculos, expediente, api?.puente]);
  const camara = useMemo(
    () =>
      presentar
        ? // La órbita encuadra toda la escena, como la maqueta que iba antes: la historia la
          // recorre con el reloj y nada queda fuera de cuadro.
          { modo: "orbita" as const, n: -1 }
        : camaraPedida
          ? { modo: camaraUnity(camaraPedida.camara), n: camaraPedida.n }
          : null,
    [camaraPedida, presentar],
  );
  // Unity habla con los ids del Resultado: de dónde venía cada vehículo, con su `resId`.
  const previosUnity = useMemo(() => {
    if (!previos) return null;
    const m = Object.fromEntries(
      vehiculos.flatMap((v) => (previos[v.id] ? [[v.resId, previos[v.id]!]] : [])),
    );
    return Object.keys(m).length ? m : null;
  }, [previos, vehiculos]);
  const [editando, setEditando] = useState(false);
  const [herramienta, setHerramienta] = useState<HerramientaEdicion>("mover");
  const [vehiculo, setVehiculo] = useState<string | null>(vehiculos[0]?.id ?? null);
  const [aviso, setAviso] = useState<string | null>(null);
  // Ronda 4, punto 9: el modo «mapa real» (solo con un build que lo entiende, puente 1.3.0).
  const [mapaReal, setMapaReal] = useState(MAPA_REAL_APAGADO);
  const conMapaReal = conPisoYFantasma(api?.puente) && r.origen !== null && !presentar;
  const pisoReal = usePisoMapaReal(r.resultado, r.origen, {
    ...mapaReal,
    activo: mapaReal.activo && conMapaReal,
  });
  // En el marco del caso (René, 2026-11-17) los botones van en su barra y las notas en el
  // desplegable de abajo: nada encima del 3D.
  const { enMarco } = useMarco();
  const exp = useRef(expediente);
  useEffect(() => {
    exp.current = expediente;
  }, [expediente]);

  const conVehiculo = HERRAMIENTAS.find((h) => h.id === herramienta)?.conVehiculo ?? false;
  // Unity habla con los ids de la escena (`resId`); el expediente, con los suyos.
  const vResId = vehiculos.find((v) => v.id === vehiculo)?.resId;
  const edicion = useMemo(
    () =>
      editable && editando
        ? {
            on: true,
            herramienta,
            ...(conVehiculo && vResId ? { vehiculo_id: vResId } : {}),
          }
        : { on: false },
    [editable, editando, herramienta, conVehiculo, vResId],
  );

  if (ligero) return <Visor3dCaso {...props} expediente={expediente} />;

  const aplicar = (r2: { expediente: Expediente; mensaje: string; cambio: boolean }) => {
    setAviso(r2.mensaje);
    if (r2.cambio) onExpediente(r2.expediente, r2.mensaje);
  };
  const alObjeto = (m: MensajesDeUnity["objetoEditado"]) => {
    if (exp.current) aplicar(aplicarObjetoEditado(exp.current, r.origen, m));
  };
  const alPunto = (m: MensajesDeUnity["puntoMarcado"]) => {
    if (!exp.current) return;
    // El vehículo vuelve a la forma del expediente.
    const id = vehiculos.find((v) => v.resId === m.vehiculo_id)?.id ?? m.vehiculo_id;
    // El primer golpe, si el caso aún no lo tiene, va con los vehículos del primer impacto.
    aplicar(
      aplicarPuntoMarcado(
        exp.current,
        r.origen,
        { ...m, vehiculo_id: id },
        impactosAColocar(exp.current),
      ),
    );
  };

  return (
    <div
      className={
        presentar
          ? // Detrás del diálogo de Presentar (z-50), donde iba la maqueta, sobre la franja de los capítulos
            // (el minimapa de Unity la tapaba): el velo de la izquierda lo cubre.
            "visible pointer-events-none fixed top-0 right-0 bottom-28 left-[30%] z-[49] overflow-hidden"
          : enMarco
            ? "flex h-full flex-col"
            : `flex h-full flex-col gap-2 p-3 ${props.expandido ? "pt-40 pb-28" : "pt-16"} ${props.aSangre ? "[&>p]:order-last" : ""}`
      }
      data-testid="visor-caso"
      data-presentar={presentar ? "si" : undefined}
    >
      {presentar || enMarco ? null : (
        <NotasDel3d
          supuestos={props.supuestos}
          contraCesvi={props.contraCesvi}
          expediente={expediente}
          conOcupantes={((r?.resultado?.personas ?? []) as { ocupante?: unknown }[]).some(
            (p) => p.ocupante,
          )}
        />
      )}
      {/* En Presentar, el 3D se dibuja más alto que su marco: la leyenda que pone Unity abajo a la izquierda
          caía bajo el velo, cortada, y repetía la de la página (Alberto, 2026-11-26). Queda una sola, la
          de la página, completa. La de Unity mide unos 34 px de referencia en 1280 (MargenY, el texto y
          su margen de 10 px), 1.9vw con el 3D a 70vw de ancho: el marco recorta 3.5vw. */}
      <div
        className={
          presentar ? "absolute inset-x-0 top-0 h-[calc(100%+3.5vw)]" : "relative min-h-0 flex-1"
        }
      >
        <VisorUnity
          escena={escena}
          version={(presentar ? null : version) ?? (conReposoLejos ? versionReposo : null)}
          piso={pisoReal.piso}
          relieve={r.relieve ?? null}
          paisaje={paisaje}
          previos={previosUnity}
          origen={r.origen}
          camaras={camaras}
          onTiempo={onInstante}
          activo={activo}
          dormir={!activo && !presentar}
          camara={camara}
          tiempo={presentar}
          edicion={presentar ? { on: false } : edicion}
          respaldo={<Visor3dCaso {...props} expediente={expediente} />}
          onApi={(a) => {
            setApi(a);
            onApiUnity(a);
          }}
          onObjetoEditado={alObjeto}
          onPuntoMarcado={alPunto}
        />
        {conMapaReal && mapaReal.activo && props.activo !== false ? (
          <div className="pointer-events-none absolute bottom-3 left-3 z-10">
            <PanelMapaReal
              e={mapaReal}
              onCambio={setMapaReal}
              aviso={pisoReal.aviso}
              cargando={pisoReal.cargando}
              atribucion={
                pisoReal.piso
                  ? mapaReal.conFoto && !pisoReal.aviso
                    ? pisoReal.piso.atribucionVivo
                    : pisoReal.piso.atribucionMapa
                  : ATRIBUCION_MAPA
              }
            />
          </div>
        ) : null}
        {api && !presentar ? (
          enMarco ? (
            props.activo === false ? null : (
              <EnRanura ranura="derecha">
                <>
                  {editable ? (
                    <>
                      <button
                        type="button"
                        className="vidrio rounded-full px-3 py-1.5 text-[0.8125rem] font-medium"
                        aria-pressed={editando}
                        onClick={() => {
                          setEditando(!editando);
                          setAviso(null);
                        }}
                        data-testid="editar-3d"
                      >
                        {editando ? "Terminar de editar" : "Editar en 3D"}
                      </button>
                      {editando ? (
                        <div className="segmentado" role="tablist" aria-label="Qué editar">
                          {HERRAMIENTAS.map((h) => (
                            <button
                              key={h.id}
                              type="button"
                              role="tab"
                              aria-selected={herramienta === h.id}
                              className="px-3"
                              onClick={() => setHerramienta(h.id)}
                              data-testid={`herramienta-3d-${h.id}`}
                            >
                              {h.texto}
                            </button>
                          ))}
                        </div>
                      ) : null}
                      {editando && conVehiculo ? (
                        <div className="segmentado" role="tablist" aria-label="De qué vehículo">
                          {vehiculos.map((v) => (
                            <button
                              key={v.id}
                              type="button"
                              role="tab"
                              aria-selected={vehiculo === v.id}
                              className="px-3"
                              onClick={() => setVehiculo(v.id)}
                            >
                              {v.letra}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </>
                  ) : null}
                  {conMapaReal ? (
                    <button
                      type="button"
                      className="vidrio rounded-full px-3 py-1.5 text-[0.8125rem] font-medium"
                      aria-pressed={mapaReal.activo}
                      onClick={() => setMapaReal((m) => ({ ...m, activo: !m.activo }))}
                      data-testid="mapa-real"
                    >
                      {mapaReal.activo ? "Entorno procedural" : "Mapa real"}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="vidrio rounded-full px-3 py-1.5 text-[0.8125rem] font-medium"
                    onClick={() =>
                      downloadBytes(
                        new TextEncoder().encode(JSON.stringify(api.paquete)),
                        nombreDelPaquete(escena),
                        "application/json",
                      )
                    }
                    data-testid="descargar-paquete-3d"
                  >
                    Descargar paquete 3D
                  </button>
                </>
              </EnRanura>
            )
          ) : (
            <div className="absolute top-[4.25rem] right-3 z-10 flex flex-wrap items-center justify-end gap-2">
              {editable ? (
                <>
                  <button
                    type="button"
                    className="vidrio rounded-full px-3 py-1.5 text-[0.8125rem] font-medium"
                    aria-pressed={editando}
                    onClick={() => {
                      setEditando(!editando);
                      setAviso(null);
                    }}
                    data-testid="editar-3d"
                  >
                    {editando ? "Terminar de editar" : "Editar en 3D"}
                  </button>
                  {editando ? (
                    <div className="segmentado" role="tablist" aria-label="Qué editar">
                      {HERRAMIENTAS.map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          role="tab"
                          aria-selected={herramienta === h.id}
                          className="px-3"
                          onClick={() => setHerramienta(h.id)}
                          data-testid={`herramienta-3d-${h.id}`}
                        >
                          {h.texto}
                        </button>
                      ))}
                    </div>
                  ) : null}
                  {editando && conVehiculo ? (
                    <div className="segmentado" role="tablist" aria-label="De qué vehículo">
                      {vehiculos.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          role="tab"
                          aria-selected={vehiculo === v.id}
                          className="px-3"
                          onClick={() => setVehiculo(v.id)}
                        >
                          {v.letra}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </>
              ) : null}
              <button
                type="button"
                className="vidrio rounded-full px-3 py-1.5 text-[0.8125rem] font-medium"
                onClick={() =>
                  downloadBytes(
                    new TextEncoder().encode(JSON.stringify(api.paquete)),
                    nombreDelPaquete(escena),
                    "application/json",
                  )
                }
                data-testid="descargar-paquete-3d"
              >
                Descargar paquete 3D
              </button>
            </div>
          )
        ) : null}
        {editando && editable && !presentar ? (
          <AvisoEnMarco enMarco={enMarco}>
            <p
              className={
                enMarco
                  ? "t-nota"
                  : "t-nota vidrio absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-control px-3 py-1.5"
              }
              data-testid="aviso-edicion-3d"
              aria-live="polite"
            >
              {aviso ??
                (herramienta === "mover"
                  ? "Arrastra un objeto para moverlo; la rueda lo gira y, con Mayús, cambia su largo. Esc cancela."
                  : herramienta === "choque_intermedio"
                    ? "Toca el objeto contra el que chocó, donde lo tocó."
                    : "Toca el piso donde va el punto.")}
            </p>
          </AvisoEnMarco>
        ) : null}
      </div>
    </div>
  );
}

/** El aviso del modo edición: en la barra de abajo del marco, o sobre el 3D sin marco. */
function AvisoEnMarco({ enMarco, children }: { enMarco: boolean; children: React.ReactNode }) {
  return enMarco ? <EnRanura ranura="abajo">{children}</EnRanura> : <>{children}</>;
}
