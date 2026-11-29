/**
 * Orquestador (port de `croquis_solver.reconstruct`): de una EscenaSpec validada a una
 * reconstrucción determinista.
 *
 * Pasos: modelos de vehículo desde el contrato y la tabla de clases; punto de contacto común
 * según las zonas CDC; fase previa sobre la geometría declarada en una rejilla alineada a t = 0;
 * impacto principal (impulso planar, objeto fijo o proyección de Searle); perfiles CRASH3;
 * movimiento posterior hasta el reposo; trayectorias de personas; banderas; volcadura y
 * visibilidad. La salida sigue `resultado.schema.json` (sin los bloques de Monte Carlo,
 * inversión y consistencia, que llegan al port en F9).
 */
import { VEHICLE_CLASSES } from "@croquis/scene-schema";
import {
  type ContactSolution,
  contactOffset,
  contactZone,
  type ContactZone,
  Locus,
  resolveContact,
} from "./contact";
import { crushEnergy, profileForEnergy, Stiffness, TRIANGULAR_SHAPES } from "./crash3";
import { narrowObject } from "./fixed-object";
import {
  absPeakFactor,
  DOWNED_SLIDE_CLASSES,
  downedMotorcycleFriction,
  pedestrianFriction,
  tireFriction,
} from "./friction";
import { planarImpact, pdofHours, type ImpactResult } from "./impact";
import { bodyFor } from "./inertia";
import {
  Body2D,
  rot,
  type State2D,
  Trajectory,
  type Vec,
  withVelocity,
  speed as stateSpeed,
  wrapAngle,
} from "./models";
import { occupantMotions, maxDisplacement, peakG, pulseFor } from "./occupant";
import {
  contactZones,
  searleDistanceBand,
  searleRange,
  searleThrow,
  vehicleSpeedRangeFromThrow,
} from "./pedestrian";
import {
  approachTrack,
  PersonTrack,
  restTrack,
  rideTrack,
  straightWalkTrack,
  throwTrack,
} from "./person-motion";
import {
  fourWheels,
  integrate,
  integrateJointImpacts,
  type JointBody,
  type PlannedImpact,
  type PostImpactResult,
  ROLLING_RESISTANCE,
} from "./postimpact";
import {
  ArcPath,
  brakingDeceleration,
  CompositePath,
  LaneChangePath,
  type Path as KinPath,
  ReversePath,
  isReverse,
  SpeedProfile,
  StraightPath,
  travelHeading,
} from "./preimpact";
import { degrees, pyRound, pySum, radians, str } from "./pymath";
import { laneFollowingPath, roadAxis, type RoadAxis } from "./road";
import { CG_HEIGHT_FRACTION, type RolloverCheck, rolloverToDict, tripCheck } from "./rollover";
import { type SceneObject, sceneObjects, sceneObjectToDict } from "./scene-objects";
import { stiffnessFor, zonaFromCdcSide, type StiffnessEntry } from "./stiffness";
import {
  BUMP_CONTACT,
  BUMP_ENERGY,
  attachedRelief,
  brakeProfile,
  bumpCrossings,
  poseOn as poseOnTerrain,
  reliefMissing,
  terrainFromSpec,
} from "./terrain";
import { msToKmh } from "./units";
import {
  Actor,
  analyzePair,
  EYE_HEIGHT_M,
  NIGHT_DETECTION_M,
  NIGHT_DETECTION_RANGE_M,
  objectOccluders,
  Observer,
  pairSummary,
  SAMPLE_DT,
} from "./visibility";
import * as dmath from "./dmath";
import {
  impactAssumptions,
  IMPULSE_RATIO_RANGE,
  IMPULSE_RATIO_SOURCE,
  POST_IMPACT_DRAG,
  POST_IMPACT_DRAG_SOURCE,
  RESTITUTION,
  RESTITUTION_SOURCE,
} from "./impact-assumptions";

type Json = Record<string, unknown>;

export const RESULT_VERSION = "1.14.0";
export const DT_OUT = 0.02;
const T_PRE_MAX = 6.0;
const T_PRE_MIN = 3.0;
const T_HOLD_AFTER_REST = 2.0;
const T_POST_MAX = 30.0;
// Los nominales; el rango de cada uno lo sortea el muestreo (impact-assumptions.ts, ADR 0139).
export const RESTITUTION_VV = RESTITUTION[0];
export const IMPULSE_RATIO = IMPULSE_RATIO_RANGE[0];
export const TURN_RADIUS_M = 8.0;
const LANE_CHANGE_LENGTH_M = 40.0;
const LANE_WIDTH_DEFAULT = 3.5;
const DEFAULT_BRAKE_BEFORE_IMPACT_S = 0.6;
const SEARCH_LENGTH_M = 400.0;
const CONTACT_GAP_FLAG_M = 0.5;
const SEEK_CONTACT_FRACTION = 0.75;
const PATH_TIE_M = 0.05;
/**
 * Un contacto con un vehículo en movimiento todavía en su posición inicial (a menos de esto de su
 * arranque) es peor que cualquiera en el que ya avanzó: en un choque de frente casi en la misma
 * línea, las líneas de las zonas se cruzan lejos y ese cruce no es el choque (aud-18, René 2026-11-25).
 */
const CONTACT_AT_START_M = 0.05;
export const PEDESTRIAN_LAUNCH_ANGLE_DEG = 10.0;
export const PEDESTRIAN_CG_HEIGHT_FACTOR = 0.57;
export const PEDESTRIAN_PROJECTION_FACTOR = 0.9;
const PEDESTRIAN_CRUSH_ENERGY_FRACTION = 0.1;
const WALKING_SPEED_MS = 1.4;
const DEFAULT_STATURE_M = 1.7;
const DEFAULT_PERSON_MASS_KG = 75.0;
const TRACK_WIDTH_FRACTION = 0.84;
const TWO_WHEEL_CLASSES = new Set(["motocicleta", "scooter", "bicicleta"]);
const RIDER_ROLES = new Set(["motociclista", "ciclista"]);
const RIDER_CG_HEIGHT_M: Readonly<Record<string, number>> = {
  motocicleta: 1.05,
  scooter: 1.0,
  bicicleta: 1.15,
};
const RIDER_PROJECTION_FACTOR = 0.9;
/**
 * Cuánto va el jinete detrás del centro de su vehículo, en el asiento (m; supuesto, René 2026-11-29):
 * la cadera del motociclista queda unos 0.3 m detrás del centro de una moto de ~2 m, y la del ciclista
 * unos 0.25 m detrás del de una bici. Solo cambia dónde se dibuja montado: la proyección sale del
 * centro del vehículo, como antes (no cambia ninguna cifra).
 */
const RIDER_SEAT_BACK_M: Readonly<Record<string, number>> = {
  motocicleta: 0.3,
  scooter: 0.25,
  bicicleta: 0.25,
};

const MASS: Readonly<Record<string, number>> = { kg: 1.0, t: 1000.0, lb: 0.45359237 };
const LEN: Readonly<Record<string, number>> = { m: 1.0, cm: 0.01, mm: 0.001, km: 1000.0 };
const SPEED: Readonly<Record<string, number>> = { "km/h": 1 / 3.6, "m/s": 1.0 };
const ANGLE: Readonly<Record<string, number>> = { deg: 1.0, rad: 180.0 / Math.PI };

/** `f"{x:.{nd}f}"` de Python: redondeo al par en empates exactos y "-0.0" para negativos. */
export function pyFixed(x: number, nd: number): string {
  const neg = x < 0 || Object.is(x, -0);
  return (neg ? "-" : "") + pyRound(Math.abs(x), nd).toFixed(nd);
}

/** `str(x)` de Python para un flotante en un mensaje. */
function pyFloatStr(x: number): string {
  return Number.isInteger(x) ? x.toFixed(1) : String(x);
}

/** `round(x, nd)` sin −0.0. */
function r6(x: number, nd = 6): number {
  const v = pyRound(x, nd);
  return v === 0 ? 0.0 : v;
}

interface VehicleModel {
  id: string;
  rol: string;
  clase: string;
  body: Body2D;
  height: number;
  wheelbase: number;
  cgFromFront: number;
  track: number;
  v0: number;
  pose0: readonly [number, number, number];
  maniobra: string;
  braking: boolean;
  brakeDistance: number | null;
  abs: boolean;
  /**
   * Sentido de marcha (T3.3): recorre su maniobra con la parte posterior por delante. El rumbo de
   * `pose0` es siempre el del frente.
   */
  reverse: boolean;
}

export interface VehicleOutcome {
  id: string;
  rol: string;
  clase: string;
  involucrado: boolean;
  length: number;
  width: number;
  height: number;
  wheelbase: number;
  mass: number;
  trajectory: Trajectory;
  vImpactKmh: number;
  deltaVKmh: number;
  pdofHours: number | null;
  crushProfileM: number[];
  crushWidthM: number;
  crushEnergyJ: number;
  crushCenterM: number;
  stiffnessOrigen: string;
  cdc: Json | null;
  stopped: boolean;
  restPose: readonly [number, number, number];
  distancePostM: number;
  rollover: RolloverCheck | null;
  /** Daños de impactos posteriores en un vehículo que ya tenía daño (carambola, ADR 0066). */
  laterDamage?: LaterDamage[];
  /** Con terreno que tiene altura (W5): z, cabeceo y alabeo de cada muestra de la trayectoria. */
  terrainPose?: [number[], number[], number[]] | null;
  /** Llegó al impacto en reversa (T3.3). */
  reverse?: boolean;
  /**
   * Lo medido junto a lo calculado y la rigidez con su fuente (René, 2026-11-26): `medido_m`,
   * `energia_medida_j` y `rigidez` del daño del primer impacto.
   */
  danoExtra?: Json | null;
}

/** El daño de un impacto posterior en un vehículo que ya tenía daño (carambola, ADR 0066). */
export interface LaterDamage {
  eventId: string;
  t: number;
  profileM: number[];
  widthM: number;
  centerM: number;
  energyJ: number;
  stiffnessOrigen: string;
  cdc: Json | null;
  deltaVKmh: number;
  pdofHours: number | null;
}

export interface ThrowOutcome {
  launchSpeedKmh: number;
  throwDistanceM: number;
  throwRangeM: readonly [number, number];
  restPosition: Vec;
  contact: Record<string, string>;
  bandM: readonly [number, number];
  muBody: readonly [number, number, number];
  launchAngleDeg: number;
  cgHeightM: number;
  headingRad: number;
}

interface ThrowInfo {
  personId: string;
  outcome: ThrowOutcome;
  origin: Vec;
  launch: number;
  mu: number;
  kind: "peaton" | "jinete";
  vehicleId: string | null;
  /** El jinete: cuánto va detrás del centro de su vehículo mientras va montado (m). */
  seatBackM?: number;
}

export interface PersonOutcome {
  id: string;
  rol: string;
  statureM: number;
  vehiculoId: string | null;
  track: PersonTrack;
  throw: ThrowOutcome | null;
  occupant: Json | null;
}

/** Bandera estructurada: código estable y datos para convertirla en pregunta. */
export interface Aviso {
  codigo: string;
  mensaje: string;
  datos: Record<string, unknown>;
}

export interface EventOutcome {
  id: string;
  tipo: string;
  t: number;
  actores: string[];
  detalle: Record<string, unknown>;
}

/**
 * La fase previa de un vehículo tal como la armó la reconstrucción, para los agentes (R12a). El
 * perfil arranca (τ = 0) en `tRef`; antes, el vehículo va a v0 constante.
 */
export interface PlanPrevio {
  id: string;
  clase: string;
  path: KinPath;
  profile: SpeedProfile;
  tRef: number;
  /** m/s², frenado a fondo con la fricción, el ABS y la pendiente de la escena. */
  decel: number;
  length: number;
  width: number;
  height: number;
  mu: number;
  laneWidth: number;
}

export interface Reconstruction {
  escenaId: string;
  semilla: number;
  dt: number;
  tInicio: number;
  tFin: number;
  puntoImpacto: Vec | null;
  vehiculos: VehicleOutcome[];
  personas: PersonOutcome[];
  eventos: EventOutcome[];
  banderas: string[];
  parametros: Json;
  objetos: SceneObject[];
  visibilidad: Json[];
  avisos: Aviso[];
  /** La fase previa de cada vehículo (no va al resultado): la usan los agentes de R12a. */
  previa: Map<string, PlanPrevio>;
}

// ----------------------------------------------------------------------------------------------
// Salida (resultado.schema.json)
// ----------------------------------------------------------------------------------------------

export function reconstructionToDict(rec: Reconstruction): Json {
  const out: Json = {
    version_resultado: RESULT_VERSION,
    escena_id: rec.escenaId,
    semilla: rec.semilla,
    dt: rec.dt,
    t_inicio: r6(rec.tInicio),
    t_fin: r6(rec.tFin),
  };
  if (rec.puntoImpacto !== null) {
    out.punto_impacto = { x: r6(rec.puntoImpacto[0]), y: r6(rec.puntoImpacto[1]) };
  }
  out.vehiculos = rec.vehiculos.map(vehicleDict);
  out.personas = rec.personas.map(personDict);
  out.objetos = rec.objetos.map(sceneObjectToDict);
  out.visibilidad = [...rec.visibilidad];
  out.eventos = rec.eventos.map(eventDict);
  out.banderas = [...rec.banderas];
  out.parametros = rec.parametros;
  return out;
}

/** El daño que midió el perito en una cara (`danos_declarados`). */
interface DanoDeclarado {
  lado: string;
  perfilM: number[] | null;
  anchoM: number;
  rigidez: Stiffness | null;
  nota: string;
}

const LARGO_M: Record<string, number> = { m: 1.0, cm: 0.01, mm: 0.001, km: 1000.0 };
const largoM = (valor: number, unidad: string) => Number(valor) * (LARGO_M[unidad] ?? 1.0);

/**
 * Por vehículo, el daño medido de la cara del primer contacto (si hay varios); si no se sabe la
 * cara, el primero, como en la inversión.
 */
function danosDeclarados(spec: Json, zonas: Map<string, Json | null>): Map<string, DanoDeclarado> {
  const out = new Map<string, DanoDeclarado>();
  for (const d of (spec.danos_declarados as Json[] | undefined) ?? []) {
    const ancho = d.ancho_danado as Json | undefined;
    if (!ancho || ancho.valor === undefined || ancho.valor === null) continue;
    const vid = String(d.vehiculo_id);
    const lado = str(((d.zona as Json | undefined) ?? {}).lado, "F");
    const cara = str((zonas.get(vid) ?? {}).lado, "");
    const previo = out.get(vid);
    if (previo && (previo.lado === cara || lado !== cara)) continue;
    const perfil = d.perfil_aplastamiento as Json | undefined;
    const valores = ((perfil?.valor as number[] | undefined) ?? []).map(Number);
    const rig = d.rigidez as Json | undefined;
    out.set(vid, {
      lado,
      perfilM:
        perfil && valores.length >= 2
          ? valores.map((c) => largoM(c, str(perfil.unidad, "m")))
          : null,
      anchoM: largoM(Number(ancho.valor), str(ancho.unidad, "m")),
      rigidez:
        rig && rig.a !== undefined && rig.a !== null && rig.b !== undefined && rig.b !== null
          ? new Stiffness(Number(rig.a), Number(rig.b))
          : null,
      nota: rig ? str(rig.nota, "") : "",
    });
  }
  return out;
}

/** Un perfil de N ≥ 2 puntos equiespaciados, a los seis de CRASH3 (interpolación lineal). */
function aSeis(p: readonly number[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < 6; i++) {
    const t = (i * (p.length - 1)) / 5;
    const j = Math.min(Math.trunc(t), p.length - 2);
    const u = t - j;
    out.push(p[j]! + (p[j + 1]! - p[j]!) * u);
  }
  return out;
}

/** Los coeficientes con que se calculó la deformación y de dónde salen. */
function rigidezDict(k: StiffnessEntry, clase: string, zona: string): Json {
  let nota: string;
  if (k.origen === "reporte") nota = k.nota || "Los coeficientes A y B que escribe el reporte.";
  else if (k.origen === "nhtsa") {
    nota = k.nota || `Pruebas de choque de NHTSA de la clase ${clase}, zona ${zona}.`;
    if (k.nTests) nota = `${nota} (${k.nTests} pruebas)`;
  } else nota = k.nota;
  return {
    a_n_m: r6(k.stiffness.a),
    b_n_m2: r6(k.stiffness.b),
    fuente: k.origen === "reporte" || k.origen === "nhtsa" ? k.origen : "supuesto",
    nota: [...nota].slice(0, 300).join(""),
  };
}

function danoDict(
  profile: readonly number[],
  width: number,
  center: number,
  energy: number,
  origen: string,
  cdc: Json | null,
): Json {
  const dano: Json = {
    perfil_m: profile.map((c) => r6(c)),
    ancho_m: r6(width),
    centro_m: r6(center),
    energia_j: r6(energy, 3),
    origen_rigidez: origen,
  };
  if (cdc) {
    const out: Json = {};
    for (const k of ["lado", "zona_horizontal", "zona_vertical", "extension"]) {
      if (k in cdc) out[k] = cdc[k];
    }
    dano.cdc = out;
  }
  return dano;
}

function vehicleDict(v: VehicleOutcome): Json {
  const tr = v.trajectory;
  const dano = danoDict(
    v.crushProfileM,
    v.crushWidthM,
    v.crushCenterM,
    v.crushEnergyJ,
    v.stiffnessOrigen,
    v.cdc,
  );
  if (v.danoExtra) Object.assign(dano, v.danoExtra);
  const d: Json = {
    id: v.id,
    rol: v.rol,
    clase: v.clase,
    involucrado: v.involucrado,
    ...(v.reverse ? { sentido_marcha: "reversa" } : {}),
    dimensiones: {
      largo_m: r6(v.length),
      ancho_m: r6(v.width),
      alto_m: r6(v.height),
      distancia_entre_ejes_m: r6(v.wheelbase),
      masa_kg: r6(v.mass, 3),
    },
    trayectoria: {
      t: tr.t.map((x) => r6(x)),
      x: tr.x.map((x) => r6(x)),
      y: tr.y.map((x) => r6(x)),
      rumbo: tr.yaw.map((x) => r6(x)),
      vx: tr.vx.map((x) => r6(x)),
      vy: tr.vy.map((x) => r6(x)),
      vel_angular: tr.yawRate.map((x) => r6(x)),
      ...(v.terrainPose
        ? {
            z: v.terrainPose[0].map((x) => r6(x)),
            cabeceo: v.terrainPose[1].map((x) => r6(x)),
            alabeo: v.terrainPose[2].map((x) => r6(x)),
          }
        : {}),
    },
    v_impacto_kmh: r6(v.vImpactKmh),
    delta_v_kmh: r6(v.deltaVKmh),
  };
  if (v.pdofHours !== null) d.pdof_horas = r6(v.pdofHours);
  d.dano = dano;
  if (v.laterDamage && v.laterDamage.length > 0) {
    d.danos_posteriores = v.laterDamage.map((ld) => {
      const dp: Json = { evento_id: ld.eventId, t: r6(ld.t) };
      dp.delta_v_kmh = r6(ld.deltaVKmh);
      if (ld.pdofHours !== null) dp.pdof_horas = r6(ld.pdofHours);
      return {
        ...dp,
        ...danoDict(ld.profileM, ld.widthM, ld.centerM, ld.energyJ, ld.stiffnessOrigen, ld.cdc),
      };
    });
  }
  d.en_reposo = v.stopped;
  d.pose_final = { x: r6(v.restPose[0]), y: r6(v.restPose[1]), rumbo_deg: r6(v.restPose[2]) };
  d.distancia_post_m = r6(v.distancePostM);
  if (v.rollover !== null) d.volcadura = rolloverToDict(v.rollover);
  return d;
}

function personDict(p: PersonOutcome): Json {
  const tr = p.track;
  const d: Json = { id: p.id, rol: p.rol, estatura_m: r6(p.statureM) };
  if (p.vehiculoId !== null) d.vehiculo_id = p.vehiculoId;
  d.trayectoria = {
    t: tr.t.map((x) => r6(x)),
    x: tr.x.map((x) => r6(x)),
    y: tr.y.map((x) => r6(x)),
    z: tr.z.map((x) => r6(x)),
    rumbo: tr.yaw.map((x) => r6(x)),
  };
  d.fases = tr.fases.map((f) => ({ fase: f.fase, t_inicio: r6(f.tInicio), t_fin: r6(f.tFin) }));
  if (p.throw !== null) {
    const th = p.throw;
    d.proyeccion = {
      velocidad_lanzamiento_kmh: r6(th.launchSpeedKmh),
      distancia_m: r6(th.throwDistanceM),
      rango_m: [r6(th.throwRangeM[0]), r6(th.throwRangeM[1])],
      posicion_reposo: { x: r6(th.restPosition[0]), y: r6(th.restPosition[1]) },
      contacto: { ...th.contact },
      banda_searle_m: [r6(th.bandM[0]), r6(th.bandM[1])],
      friccion_cuerpo: { valor: r6(th.muBody[0]), rango: [r6(th.muBody[1]), r6(th.muBody[2])] },
      angulo_lanzamiento_deg: r6(th.launchAngleDeg),
      altura_cg_m: r6(th.cgHeightM),
      rumbo_deg: r6(degrees(th.headingRad)),
    };
  }
  if (p.occupant !== null) d.ocupante = p.occupant;
  return d;
}

function eventDict(e: EventOutcome): Json {
  const d: Json = { id: e.id, tipo: e.tipo, t: r6(e.t), actores: [...e.actores] };
  const keys = Object.keys(e.detalle);
  if (keys.length > 0) {
    const det: Json = {};
    for (const k of keys) {
      const val = e.detalle[k];
      if (typeof val === "boolean" || typeof val === "string") det[k] = val;
      else if (Array.isArray(val)) det[k] = val.map((x) => r6(Number(x)));
      else det[k] = r6(Number(val));
    }
    d.detalle = det;
  }
  return d;
}

// ----------------------------------------------------------------------------------------------
// Lectura del contrato (SI)
// ----------------------------------------------------------------------------------------------

function num(campo: unknown, table: Readonly<Record<string, number>>, dflt: number): number {
  if (!campo) return dflt;
  const c = campo as Json;
  return Number(c.valor) * (table[str(c.unidad)] ?? 1.0);
}

/** Tabla de clases de vehículo (masa y medidas típicas, rangos); la usan la inversión y Monte Carlo. */
export function vehicleClasses(): Record<string, Json> {
  return VEHICLE_CLASSES as unknown as Record<string, Json>;
}

function classes(): Record<string, Json> {
  return vehicleClasses();
}

type Flag = (codigo: string, datos: Record<string, unknown>, mensaje: string) => void;

function vehicleModel(v: Json, clases: Record<string, Json>, flag: Flag): VehicleModel {
  const clase = String((v.clase as Json).valor);
  const tip = ((clases[clase] ?? {}).tipico ?? {}) as Record<string, number>;
  const mass = num(v.masa, MASS, Number(tip.masa_kg ?? 1200.0));
  const length = num(v.largo, LEN, Number(tip.largo_m ?? 4.4));
  const width = num(v.ancho, LEN, Number(tip.ancho_m ?? 1.75));
  const height = num(v.alto, LEN, Number(tip.alto_m ?? 1.5));
  const wbDefault = Number(tip.distancia_entre_ejes_m ?? 0.58 * length);
  const wheelbase = Math.min(num(v.distancia_entre_ejes, LEN, wbDefault), 0.9 * length);
  const pose = v.posicion_inicial as Json;
  const frenado = (v.frenado ?? {}) as Json;
  const aplico = (frenado.aplico ?? {}) as Json;
  const absCampo = (frenado.abs ?? {}) as Json;
  const braking = Boolean(aplico.valor ?? false);
  const dist = frenado.distancia_antes_impacto as Json | undefined;
  const maniobra = String((v.maniobra as Json).valor);
  let v0 = num(v.velocidad_previa, SPEED, 0.0);
  if (maniobra === "detenido" || maniobra === "estacionado") v0 = 0.0;
  if (!clases[clase] && (v.masa === undefined || v.masa === null)) {
    flag(
      "clase_sin_tabla",
      { vehiculo: v.id },
      `Vehículo ${String(v.rol)}: sin tabla de clase ni masa; se usa 1200 kg.`,
    );
  }
  return {
    id: String(v.id),
    rol: String(v.rol),
    clase,
    body: bodyFor(clase, mass, length, width),
    height,
    wheelbase,
    cgFromFront: 0.45 * wheelbase,
    track: Math.max(TRACK_WIDTH_FRACTION * width, 0.4),
    v0,
    pose0: [Number(pose.x), Number(pose.y), radians(Number(pose.rumbo_deg))],
    maniobra,
    braking,
    brakeDistance: dist ? num(dist, LEN, 0.0) : null,
    abs: Boolean(absCampo.valor ?? false),
    reverse: isReverse(v),
  };
}

/** La maniobra y, al terminarla, un tramo recto en el rumbo final. */
function thenStraight(part: KinPath, extra = 400.0): CompositePath {
  const end = part.pose(part.length);
  return new CompositePath([part, new StraightPath([end.x, end.y], end.heading, extra)]);
}

/**
 * m: lo más que dos contornos pueden quedar encimados en el contacto que resuelven las zonas. Más que
 * esto (un choque oblicuo: el frente de uno contra el costado del otro a 45°, con los centros de zona
 * juntos, mete la esquina de uno en el otro), cada vehículo retrocede sobre su trayectoria, en
 * proporción a su velocidad, hasta el primer contacto (revisión de la cadena, René 2026-11-24). Por
 * debajo no se toca nada: es el mismo umbral del candado físico.
 */
export const MAX_OVERLAP_M = 0.5;
/** m: el paso con que se retrocede, y lo que puede quedar encimado al terminar. */
const BACKOFF_STEP_M = 0.05;
const TOUCH_M = 0.02;

function rectCorners(x: number, y: number, yaw: number, length: number, width: number): Vec[] {
  const c = dmath.cos(yaw);
  const s = dmath.sin(yaw);
  const l = 0.5 * length;
  const w = 0.5 * width;
  return [
    [x + l * c - w * s, y + l * s + w * c],
    [x + l * c + w * s, y + l * s - w * c],
    [x - l * c + w * s, y - l * s - w * c],
    [x - l * c - w * s, y - l * s + w * c],
  ];
}

/** Lo que se enciman dos rectángulos por su eje de menor traslape (0 si no se tocan). */
export function overlapDepth(a: readonly Vec[], b: readonly Vec[]): number {
  let best = Infinity;
  for (const poly of [a, b]) {
    for (let i = 0; i < 2; i++) {
      const p = poly[i]!;
      const q = poly[i + 1]!;
      const ex = q[0] - p[0];
      const ey = q[1] - p[1];
      const n = Math.sqrt(ex * ex + ey * ey);
      if (n === 0) continue;
      const ax = -ey / n;
      const ay = ex / n;
      let amin = Infinity;
      let amax = -Infinity;
      let bmin = Infinity;
      let bmax = -Infinity;
      for (const v of a) {
        const d = v[0] * ax + v[1] * ay;
        amin = Math.min(amin, d);
        amax = Math.max(amax, d);
      }
      for (const v of b) {
        const d = v[0] * ax + v[1] * ay;
        bmin = Math.min(bmin, d);
        bmax = Math.max(bmax, d);
      }
      const o = Math.min(amax, bmax) - Math.max(amin, bmin);
      if (o <= 0) return 0.0;
      best = Math.min(best, o);
    }
  }
  return best;
}

/**
 * El primer contacto de dos vehículos sobre sus trayectorias: si en `params` se enciman más de
 * MAX_OVERLAP_M, los retrocede (cada uno en proporción a su velocidad) hasta que apenas se toquen.
 * En el mismo sentido y a la misma velocidad (un alcance o un roce lateral) eso no los separa: si así
 * no quedan a menos de MAX_OVERLAP_M, se retrocede solo a uno, el que los separa con menos recorrido
 * (el que alcanza al otro).
 */
export function firstContact(
  targets: readonly VehicleModel[],
  paths: readonly KinPath[],
  params: readonly number[],
): number[] {
  const depth = (s: readonly number[]) => {
    const [a, b] = [0, 1].map((i) => {
      const [x, y, yaw] = poseAt(paths[i]!, s[i]!);
      return rectCorners(x, y, yaw, targets[i]!.body.length, targets[i]!.body.width);
    });
    return overlapDepth(a!, b!);
  };
  const s = [...params];
  if (depth(s) <= MAX_OVERLAP_M) return s;
  const v = [0, 1].map((i) => Math.max(0.0, targets[i]!.v0));
  const total = v[0]! + v[1]!;
  if (total > 0) {
    for (let k = 0; k < 400 && depth(s) > TOUCH_M; k++) {
      for (let i = 0; i < 2; i++) s[i] = s[i]! - (BACKOFF_STEP_M * v[i]!) / total;
    }
    if (depth(s) <= MAX_OVERLAP_M) return s;
  }
  let best: number[] | null = null;
  let bestK = 0;
  for (let i = 0; i < 2; i++) {
    const t = [...params];
    let k = 0;
    while (k < 400 && depth(t) > TOUCH_M) {
      t[i] = t[i]! - BACKOFF_STEP_M;
      k++;
    }
    if (depth(t) <= MAX_OVERLAP_M && (best === null || k < bestK)) {
      best = t;
      bestK = k;
    }
  }
  return best ?? s;
}

/** La pose inicial con el rumbo del movimiento: el del frente, o el contrario en reversa. */
function travelPose(m: VehicleModel): readonly [number, number, number] {
  const [x, y, yaw] = m.pose0;
  return m.reverse ? [x, y, wrapAngle(yaw + Math.PI)] : m.pose0;
}

/**
 * La geometría literal de la maniobra. En reversa (T3.3) se traza en el sentido de marcha y el
 * vehículo la recorre con la parte posterior por delante; izquierda y derecha son las del
 * conductor, así que en el sentido de marcha quedan al revés.
 */
function pathFor(m: VehicleModel, laneWidth: number): KinPath {
  const [x, y, yaw] = travelPose(m);
  const izquierda = !m.reverse; // ¿la izquierda del conductor es la del sentido de marcha?
  const quarter = 0.5 * Math.PI * TURN_RADIUS_M;
  let path: KinPath;
  if (m.maniobra === "vuelta_izquierda") {
    path = thenStraight(new ArcPath([x, y], yaw, TURN_RADIUS_M, quarter, izquierda));
  } else if (m.maniobra === "vuelta_derecha") {
    path = thenStraight(new ArcPath([x, y], yaw, TURN_RADIUS_M, quarter, !izquierda));
  } else if (m.maniobra === "vuelta_u") {
    const r = 0.75 * TURN_RADIUS_M;
    path = thenStraight(new ArcPath([x, y], yaw, r, Math.PI * r, izquierda));
  } else if (m.maniobra === "cambio_carril_izquierda") {
    const lateral = izquierda ? laneWidth : -laneWidth;
    path = thenStraight(new LaneChangePath([x, y], yaw, LANE_CHANGE_LENGTH_M, lateral));
  } else if (m.maniobra === "cambio_carril_derecha") {
    const lateral = izquierda ? -laneWidth : laneWidth;
    path = thenStraight(new LaneChangePath([x, y], yaw, LANE_CHANGE_LENGTH_M, lateral));
  } else {
    path = new StraightPath([x, y], yaw, 500.0);
  }
  // Hacia atrás con el frente donde lo dejó el perito (sentido de marcha ≠ rumbo del frente).
  return m.reverse ? new ReversePath(path) : path;
}

/** Normal de una superficie fija, del vehículo hacia la superficie. */
function barrierNormal(obj: Json | null, point: Vec, axis: RoadAxis, st: State2D): Vec {
  let n: Vec;
  if (obj !== null && obj.rumbo_deg !== undefined && obj.rumbo_deg !== null) {
    const r = radians(Number(obj.rumbo_deg));
    n = [-dmath.sin(r), dmath.cos(r)];
  } else if (axis.kind === "recta") {
    n = [0.0, point[1] >= 0 ? 1.0 : -1.0];
  } else {
    const dx = point[0] - axis.center[0];
    const dy = point[1] - axis.center[1];
    const d = dmath.hypot(dx, dy) || 1.0;
    const outward = d >= axis.radius;
    n = outward ? [dx / d, dy / d] : [-dx / d, -dy / d];
  }
  if (n[0] * st.vx + n[1] * st.vy < 0) n = [-n[0], -n[1]];
  return n;
}

/** Desvío suave que lleva el punto de contacto al objetivo (cuando nada más lo alcanza). */
function targetPath(m: VehicleModel, target: Vec, offset: Vec): KinPath | null {
  const [x, y, yaw] = travelPose(m);
  // En reversa el desvío se traza en el sentido de marcha, con el desfase del contacto girado.
  const reverse = m.reverse;
  if (reverse) offset = [-offset[0], -offset[1]];
  const dx = target[0] - x;
  const dy = target[1] - y;
  const fwd = dx * dmath.cos(yaw) + dy * dmath.sin(yaw);
  const left = -dx * dmath.sin(yaw) + dy * dmath.cos(yaw);
  const lateral = left - offset[1];
  const reach = fwd - offset[0];
  if (reach < 15.0 || Math.abs(lateral) < 0.3) return null;
  const uHit = SEEK_CONTACT_FRACTION;
  const change = reach / uHit;
  const total = lateral / (0.5 * (1.0 - dmath.cos(Math.PI * uHit)));
  const path = thenStraight(new LaneChangePath([x, y], yaw, change, total));
  return reverse ? new ReversePath(path) : path;
}

/** Primero la trayectoria que sigue el carril (vía curva o glorieta), luego la literal. */
function pathCandidates(m: VehicleModel, laneWidth: number, axis: RoadAxis): KinPath[] {
  const literal = pathFor(m, laneWidth);
  let lateral: number | undefined = (
    { recto: 0.0, cambio_carril_izquierda: laneWidth } as Record<string, number>
  )[m.maniobra];
  if (m.maniobra === "cambio_carril_derecha") lateral = -laneWidth;
  if (!m.reverse) {
    if (lateral === undefined) return [literal];
    const follow = laneFollowingPath(axis, m.pose0, {
      lateral,
      changeLength: LANE_CHANGE_LENGTH_M,
    });
    return follow !== null ? [follow, literal] : [literal];
  }
  // En reversa (T3.3) también sigue el carril de una vía curva, en el sentido de marcha y con el
  // lado del conductor al revés. En una glorieta no: ahí el carril tiene un solo sentido y el que
  // retrocede va contra él, así que vale la geometría literal.
  if (m.maniobra === "reversa") lateral = 0.0;
  if (lateral === undefined || axis.kind === "anillo") return [literal];
  const back = laneFollowingPath(axis, travelPose(m), {
    lateral: -lateral,
    changeLength: LANE_CHANGE_LENGTH_M,
  });
  return back !== null ? [new ReversePath(back), literal] : [literal];
}

/** (x, y, rumbo, curvatura) para cualquier s; antes de s = 0 se extrapola en línea recta. */
export function poseAt(path: KinPath, s: number): [number, number, number, number] {
  if (s >= 0) {
    const p = path.pose(Math.min(s, path.length));
    return [p.x, p.y, p.heading, p.curvature];
  }
  const p = path.pose(0.0);
  const h = travelHeading(path, p.heading);
  return [p.x + s * dmath.cos(h), p.y + s * dmath.sin(h), p.heading, 0.0];
}

export function primaryEvent(spec: Json): Json | null {
  const eventos = [...(spec.eventos as Json[])].sort(
    (a, b) => Math.trunc(Number(a.orden)) - Math.trunc(Number(b.orden)),
  );
  return eventos.find((e) => String(e.tipo).startsWith("impacto_")) ?? null;
}

/** Los dos primeros vehículos entre los actores de un evento. */
export function pairOf(event: Json, vehicleIds: ReadonlyMap<string, unknown>): string[] {
  return (event.actores as unknown[])
    .map(String)
    .filter((a) => vehicleIds.has(a))
    .slice(0, 2);
}

/**
 * Los impactos entre vehículos declarados después del primero, en orden (carambola, ADR 0066):
 * los eventos `impacto_vehiculo_vehiculo` o `segundo_impacto` con al menos dos vehículos entre sus
 * actores y un orden posterior al del primer impacto.
 */
export function laterImpacts(
  spec: Json,
  primary: Json | null,
  vehicleIds: ReadonlyMap<string, unknown>,
): Json[] {
  if (primary === null) return [];
  const eventos = [...(spec.eventos as Json[])].sort(
    (a, b) => Math.trunc(Number(a.orden)) - Math.trunc(Number(b.orden)),
  );
  return eventos.filter(
    (e) =>
      e !== primary &&
      Math.trunc(Number(e.orden)) >= Math.trunc(Number(primary.orden)) &&
      (e.tipo === "impacto_vehiculo_vehiculo" || e.tipo === "segundo_impacto") &&
      pairOf(e, vehicleIds).length === 2,
  );
}

/** Un objeto fijo no se mueve: en la integración conjunta es un cuerpo de masa enorme, en reposo. */
const FIXED_OBJECT_MASS_KG = 1.0e9;
/** El contorno mínimo de un objeto en planta (m): una señal o un poste delgado también se tocan. */
const FIXED_OBJECT_MIN_SIDE_M = 0.1;

/**
 * Los choques intermedios contra objetos (C1): después del primer impacto, un vehículo contra un
 * objeto del entorno, en el orden declarado. Cuentan los eventos `impacto_vehiculo_objeto` o
 * `segundo_impacto` posteriores al primero con exactamente un vehículo y un objeto declarado
 * entre sus actores. El objeto está donde lo marcó el perito: el impacto ocurre cuando el contorno
 * del vehículo lo toca.
 */
function laterObjectImpacts(
  spec: Json,
  primary: Json | null,
  vehicleIds: ReadonlyMap<string, unknown>,
  objects: ReadonlyMap<string, SceneObject>,
): [Json, string, SceneObject][] {
  if (primary === null) return [];
  const eventos = [...(spec.eventos as Json[])].sort(
    (a, b) => Math.trunc(Number(a.orden)) - Math.trunc(Number(b.orden)),
  );
  const out: [Json, string, SceneObject][] = [];
  for (const e of eventos) {
    if (e === primary || Math.trunc(Number(e.orden)) < Math.trunc(Number(primary.orden))) continue;
    if (e.tipo !== "impacto_vehiculo_objeto" && e.tipo !== "segundo_impacto") continue;
    const actores = (e.actores as unknown[]).map(String);
    const vehs = actores.filter((a) => vehicleIds.has(a));
    const objs = actores.filter((a) => objects.has(a));
    if (vehs.length === 1 && objs.length === 1) out.push([e, vehs[0]!, objects.get(objs[0]!)!]);
  }
  return out;
}

/**
 * El objeto como cuerpo inmóvil de la integración conjunta: su caja en planta (el tronco de un
 * árbol y un poste, como un cuadro de su diámetro), sin velocidad y con masa enorme.
 */
function fixedObjectBody(o: SceneObject, mu: number): JointBody {
  let largo: number;
  let ancho: number;
  if (o.forma === "arbol" || o.forma === "cilindro" || o.forma === "senal") {
    largo = ancho = Math.max(2.0 * o.radio, FIXED_OBJECT_MIN_SIDE_M);
  } else {
    largo = Math.max(o.largo, FIXED_OBJECT_MIN_SIDE_M);
    ancho = Math.max(o.ancho, FIXED_OBJECT_MIN_SIDE_M);
  }
  const body = new Body2D(
    FIXED_OBJECT_MASS_KG,
    Body2D.boxInertia(FIXED_OBJECT_MASS_KG, largo, ancho),
    largo,
    ancho,
  );
  return {
    body,
    start: { x: o.x, y: o.y, yaw: radians(o.rumboDeg), vx: 0.0, vy: 0.0, yawRate: 0.0, t: 0.0 },
    wheels: fourWheels(largo, ancho, largo / 2.0, true),
    mu,
  };
}

/** La cara del vehículo (F, B, L o R) que mira hacia `n` (unitaria, mundo). */
function sideToward(n: Vec, yaw: number): string {
  const c = dmath.cos(yaw);
  const s = dmath.sin(yaw);
  const lx = n[0] * c + n[1] * s;
  const ly = -n[0] * s + n[1] * c;
  if (Math.abs(lx) >= Math.abs(ly)) return lx > 0 ? "F" : "B";
  return ly > 0 ? "L" : "R";
}

/**
 * Forma y fracción del largo de la cara dañada por cara y zona horizontal del CDC. Los grupos
 * ajustados con E5 en desarrollo (ADR 0033): frente/trasera C, y costados D, P, Z y B; el resto
 * conserva la regla original, que E5 no pudo mejorar sin empeorar alguna métrica. Las letras de la
 * otra cara (el esquema las acepta en cualquiera) conservan su regla original.
 */
const CRUSH_RULES: Readonly<
  Record<"FB" | "LR", Readonly<Record<string, readonly [string, number]>>>
> = {
  FB: {
    D: ["uniforme", 1.0],
    Y: ["izquierda", 0.66],
    Z: ["derecha", 0.66],
    L: ["izquierda", 0.4],
    R: ["derecha", 0.4],
    C: ["uniforme", 0.89],
    F: ["izquierda", 0.4],
    B: ["derecha", 0.4],
  },
  LR: {
    D: ["centro", 0.62],
    Y: ["izquierda", 0.66],
    Z: ["uniforme", 0.37],
    F: ["izquierda", 0.4],
    B: ["uniforme", 0.21],
    P: ["centro", 0.52],
    L: ["izquierda", 0.4],
    R: ["derecha", 0.4],
  },
};

/** Forma y ancho del daño según la cara y la zona horizontal del CDC (también los usa E5). */
export function crushShapeAndWidth(
  cdc: Json | null | undefined,
  body: Body2D,
): [readonly number[], number] {
  const lado = str((cdc ?? {}).lado, "F");
  const zonaH = str((cdc ?? {}).zona_horizontal, "D");
  const face = lado === "F" || lado === "B" ? "FB" : "LR";
  const sideLen = face === "FB" ? body.width : body.length;
  const [shape, frac] = CRUSH_RULES[face][zonaH] ?? ["centro", 0.4];
  return [TRIANGULAR_SHAPES[shape]!, frac * sideLen];
}

const ALONG_FRONT_BACK: Readonly<Record<string, number>> = {
  L: 1 / 3,
  C: 0.0,
  R: -1 / 3,
  Y: 1 / 6,
  Z: -1 / 6,
  D: 0.0,
};
const ALONG_SIDE: Readonly<Record<string, number>> = {
  F: 1 / 3,
  P: 0.0,
  B: -1 / 3,
  Y: 1 / 6,
  Z: -1 / 6,
  D: 0.0,
};

/** Centro del ancho dañado a lo largo de la cara (+ = izquierda en F/B, adelante en L/R). */
export function crushCenter(cdc: Json | null | undefined, body: Body2D, width: number): number {
  const lado = str((cdc ?? {}).lado, "F");
  const zona = str((cdc ?? {}).zona_horizontal, "D");
  let side: number;
  let frac: number;
  if (lado === "L" || lado === "R") {
    side = body.length;
    frac = ALONG_SIDE[zona] ?? 0.0;
  } else {
    side = body.width;
    frac = ALONG_FRONT_BACK[zona] ?? 0.0;
  }
  const limit = Math.max(0.0, (side - width) / 2);
  return Math.max(-limit, Math.min(limit, frac * side));
}

function normalFromCdc(cdc: Json | null | undefined, st: State2D): Vec | null {
  const lado = String((cdc ?? {}).lado);
  const local = (
    { F: [1.0, 0.0], B: [-1.0, 0.0], L: [0.0, 1.0], R: [0.0, -1.0] } as Record<string, Vec>
  )[lado];
  return local ? rot(local, st.yaw) : null;
}

/** Tiempos k·dt entre t0 y t1 (ambos múltiplos de dt), incluidos. */
function grid(t0: number, t1: number, dt: number): number[] {
  const k0 = pyRound(t0 / dt);
  const k1 = pyRound(t1 / dt);
  const out: number[] = [];
  for (let k = k0; k <= k1; k++) out.push(pyRound(k * dt, 9));
  return out;
}

/** Estados en `times`; el perfil arranca en t = tRef y antes se va a v0 constante. */
function samplePath(
  path: KinPath,
  prof: SpeedProfile,
  tRef: number,
  times: readonly number[],
): Trajectory {
  const traj = new Trajectory();
  for (const t of times) {
    const tau = t - tRef;
    let s: number;
    let v: number;
    if (tau >= 0) {
      s = prof.distance(tau);
      v = prof.speed(tau);
    } else {
      s = prof.v0 * tau;
      v = prof.v0;
    }
    const [x, y, yaw, kappa] = poseAt(path, s);
    const h = travelHeading(path, yaw);
    traj.append({
      x,
      y,
      yaw,
      vx: v * dmath.cos(h),
      vy: v * dmath.sin(h),
      yawRate: v * kappa,
      t,
    });
  }
  return traj;
}

/** `itertools.product(*options)`: el último índice varía más rápido. */
function* product<T>(options: readonly (readonly T[])[]): Generator<T[]> {
  if (options.length === 0) {
    yield [];
    return;
  }
  const [head, ...tail] = options;
  for (const h of head!) for (const rest of product(tail)) yield [h, ...rest];
}

// ----------------------------------------------------------------------------------------------
// Reconstrucción
// ----------------------------------------------------------------------------------------------

/** Reconstruye la escena. `spec` debe haber pasado la validación del contrato. */
/**
 * `downedMu` fija el arrastre de una motocicleta caída (Monte Carlo e inversión lo muestrean);
 * sin él se usa el nominal de la tabla.
 */
export function reconstruct(
  spec: Json,
  opts: {
    dt?: number;
    downedMu?: number;
    /** La malla de relieve del paquete caso-3d que cita `lugar.terreno.relieve` (W5). */
    relieve?: Json | null;
  } = {},
): Reconstruction {
  const dt = opts.dt ?? DT_OUT;
  const banderas: string[] = [];
  const avisos: Aviso[] = [];
  const flag: Flag = (codigo, datos, mensaje) => {
    banderas.push(mensaje);
    avisos.push({ codigo, mensaje, datos });
  };
  const meta = spec.meta as Json;
  const seed = Math.trunc(Number(meta.semilla));
  const lugar = spec.lugar as Json;
  // Restitución, razón de impulso y arrastre: los nominales, o los que sorteó el muestreo.
  const sup = impactAssumptions(lugar);
  const clases = classes();
  const muTire = tireFriction(
    String((lugar.superficie as Json).valor),
    String((lugar.estado_superficie as Json).valor),
  );
  const mu = lugar.friccion ? Number((lugar.friccion as Json).valor) : muTire.nominal;
  const laneWidth = num(lugar.ancho_carril, LEN, LANE_WIDTH_DEFAULT);
  const grade = lugar.pendiente ? Number((lugar.pendiente as Json).valor) : 0.0;
  const absFactor = absPeakFactor().nominal;
  // Terreno (C3, W5): null si la escena no declara nada que cambie respecto a un plano, y entonces
  // todo sigue por el camino de siempre.
  const relieve = opts.relieve ?? attachedRelief(lugar);
  const terrain = terrainFromSpec(lugar, relieve);
  if (reliefMissing(lugar, relieve)) {
    flag(
      "relieve_sin_malla",
      {},
      "La escena cita el relieve real del lugar, pero su malla no llegó al solver: se " +
        "reconstruye sin relieve.",
    );
  }
  const params: Json = {
    friccion_llanta: {
      valor: mu,
      rango: [muTire.low, muTire.high],
      fuente: muTire.fuente,
      tipo: muTire.tipo,
    },
    restitucion_vehiculo_vehiculo: {
      valor: sup.restitution,
      rango: [RESTITUTION[1], RESTITUTION[2]],
      fuente: RESTITUTION_SOURCE,
      tipo: "supuesto",
    },
    relacion_impulso_tangencial: {
      valor: sup.impulseRatio,
      rango: [IMPULSE_RATIO_RANGE[1], IMPULSE_RATIO_RANGE[2]],
      fuente: IMPULSE_RATIO_SOURCE,
      tipo: "supuesto",
    },
    arrastre_post_impacto: {
      valor: sup.dragFraction,
      rango: [POST_IMPACT_DRAG[1], POST_IMPACT_DRAG[2]],
      fuente: POST_IMPACT_DRAG_SOURCE,
      tipo: "supuesto",
    },
    factor_abs: { valor: absFactor, tipo: absPeakFactor().tipo },
  };

  const specVehicles = spec.vehiculos as Json[];
  const specPersons = spec.personas as Json[];
  const models = specVehicles.map((v) => vehicleModel(v, clases, flag));
  const byId = new Map(models.map((m) => [m.id, m]));
  const personasSpec = new Map(specPersons.map((p) => [String(p.id), p]));
  const entorno = spec.entorno as Json;
  const objetos = new Map(((entorno.objetos ?? []) as Json[]).map((o) => [String(o.id), o]));
  const event = primaryEvent(spec);
  const actores: string[] = event ? (event.actores as string[]).map(String) : [];
  const involved = actores.flatMap((a) => (byId.has(a) ? [byId.get(a)!] : []));
  const tipoEvento = event ? String(event.tipo) : "";
  const zonas = new Map<string, Json | null>();
  for (const z of ((event ?? {}).zonas_impacto ?? []) as Json[]) {
    zonas.set(String(z.vehiculo_id), (z.cdc as Json | undefined) ?? null);
  }
  // Carambola: los impactos entre vehículos después del primero (ADR 0066). Sus vehículos se
  // integran juntos con los del primero; cada impacto ocurre cuando su par se toca.
  const later = laterImpacts(spec, event, byId);
  const participantes = new Set([...actores, ...later.flatMap((e) => pairOf(e, byId))]);
  // Choques intermedios contra objetos (C1): el objeto entra a esa integración como un cuerpo
  // inmóvil, y el impacto ocurre cuando el vehículo lo toca.
  const laterObj = laterObjectImpacts(
    spec,
    event,
    byId,
    new Map(sceneObjects(spec).map((o) => [o.id, o])),
  );
  const axis = roadAxis(lugar);
  const candidates = new Map(models.map((m) => [m.id, pathCandidates(m, laneWidth, axis)]));
  const paths = new Map(models.map((m) => [m.id, candidates.get(m.id)![0]!]));

  // ---- punto de contacto ---------------------------------------------------------------
  let declared: Vec | null = null;
  if (event && event.punto_impacto) {
    const pi = event.punto_impacto as Json;
    declared = [Number(pi.x), Number(pi.y)];
  } else if (involved.length > 0) {
    declared = [
      pySum(involved.map((m) => m.pose0[0])) / involved.length,
      pySum(involved.map((m) => m.pose0[1])) / involved.length,
    ];
  }
  const objId = actores.find((x) => objetos.has(x));
  const obj = objId !== undefined ? objetos.get(objId)! : null;
  const pedId = actores.find((x) => personasSpec.has(x));
  const ped = pedId !== undefined ? personasSpec.get(pedId)! : null;
  let impactPoint: Vec | null = null;
  const sContact = new Map<string, number>();
  if (declared !== null && involved.length > 0) {
    let standoff = 0.0;
    if (tipoEvento === "impacto_vehiculo_objeto" && obj !== null) {
      if (obj.diametro_tronco) standoff = 0.5 * num(obj.diametro_tronco, LEN, 0.3);
      const pos = (obj.posicion ?? {}) as Json;
      if ("x" in pos) declared = [Number(pos.x), Number(pos.y)];
    }
    const decl = declared;
    const targets =
      tipoEvento === "impacto_vehiculo_vehiculo" ? involved.slice(0, 2) : involved.slice(0, 1);
    const offsets = new Map(
      targets.map((m) => [
        m.id,
        contactOffset(zonas.get(m.id), m.body.length, m.body.width, standoff),
      ]),
    );
    // Entre dos vehículos, las zonas se tocan dentro de su tolerancia (ADR 0135).
    const zones: [ContactZone, ContactZone] | null =
      tipoEvento === "impacto_vehiculo_vehiculo" && targets.length === 2
        ? [
            contactZone(zonas.get(targets[0]!.id), targets[0]!.body.length, targets[0]!.body.width),
            contactZone(zonas.get(targets[1]!.id), targets[1]!.body.length, targets[1]!.body.width),
          ]
        : null;
    const locusFor = (m: VehicleModel, path: KinPath): Locus => {
      if (m.v0 <= 0) {
        const p0 = m.pose0;
        return new Locus(() => p0, offsets.get(m.id)!, 0.0);
      }
      return new Locus(
        (s) => {
          const [x, y, yaw] = poseAt(path, s);
          return [x, y, yaw];
        },
        offsets.get(m.id)!,
        Math.min(path.length, SEARCH_LENGTH_M),
      );
    };
    const options = targets.map((m) =>
      m.v0 > 0 ? candidates.get(m.id)! : candidates.get(m.id)!.slice(0, 1),
    );
    let seek: KinPath | null = null;
    if (tipoEvento !== "impacto_vehiculo_vehiculo" && targets[0]!.v0 > 0) {
      seek = targetPath(targets[0]!, decl, offsets.get(targets[0]!.id)!);
      if (seek !== null) options[0] = [...options[0]!, seek];
    }
    let best: [number, number, KinPath[], ContactSolution, number] | null = null;
    for (const combo of product(options)) {
      const loci = targets.map((m, i) => locusFor(m, combo[i]!));
      if (tipoEvento !== "impacto_vehiculo_vehiculo") {
        const fixed = decl;
        loci.push(new Locus(() => [fixed[0], fixed[1], 0.0], [0.0, 0.0], 0.0));
      }
      const sol = resolveContact(loci, decl, zones);
      const rank = combo.reduce((acc, path, i) => acc + options[i]!.indexOf(path), 0);
      const inicio = targets.some(
        (m, i) => m.v0 > 0 && i < sol.params.length && sol.params[i]! <= CONTACT_AT_START_M,
      )
        ? 1
        : 0;
      if (
        best === null ||
        inicio < best[4] ||
        (inicio === best[4] &&
          (sol.gap < best[0] - PATH_TIE_M ||
            (Math.abs(sol.gap - best[0]) <= PATH_TIE_M && rank < best[1])))
      ) {
        best = [sol.gap, rank, combo, sol, inicio];
      }
    }
    const [, , combo, sol0, inicio] = best!;
    let sol = sol0;
    // Si ningún camino evita que un vehículo en movimiento choque en su posición inicial (de frente
    // en la misma línea, con la zona de uno en su costado), el contacto es el declarado: cada uno en
    // el punto de su camino más cercano al punto de impacto (René, 2026-11-25).
    if (inicio && tipoEvento === "impacto_vehiculo_vehiculo" && targets.length === 2) {
      const lociD = targets.map((m, i) => locusFor(m, combo[i]!));
      const proy = lociD.map((loc) => loc.project(decl));
      if (targets.every((m, i) => m.v0 <= 0 || proy[i]![0] > CONTACT_AT_START_M)) {
        const pa = proy[0]![1];
        const pb = proy[1]![1];
        sol = {
          point: [(pa[0] + pb[0]) / 2.0, (pa[1] + pb[1]) / 2.0],
          params: [proy[0]![0], proy[1]![0]],
          gap: dmath.hypot(pa[0] - pb[0], pa[1] - pb[1]),
          zoneGap: sol0.zoneGap,
        };
      }
    }
    targets.forEach((m, i) => paths.set(m.id, combo[i]!));
    const desvio = seek instanceof ReversePath ? seek.inner : seek;
    if (seek !== null && combo[0] === seek && desvio instanceof CompositePath) {
      const first = desvio.parts[0];
      let lateral = 0.0;
      if (first instanceof LaneChangePath) {
        const u = SEEK_CONTACT_FRACTION;
        lateral = first.lateral * 0.5 * (1.0 - dmath.cos(Math.PI * u));
      }
      flag(
        "desvio_lateral",
        { vehiculo: targets[0]!.id, lateral_m: lateral },
        `Vehículo ${targets[0]!.rol}: para alcanzar el punto de impacto declarado se ` +
          `infiere un desvío lateral de ${pyFixed(Math.abs(lateral), 1)} m ` +
          // El lado es el del conductor: en reversa, el contrario al del sentido de marcha.
          `hacia la ${lateral > 0 !== targets[0]!.reverse ? "izquierda" : "derecha"}.`,
      );
    }
    impactPoint = sol.point;
    // El primer contacto: sin contornos encimados de más (revisión de la cadena, 2026-11-24).
    const contacto =
      tipoEvento === "impacto_vehiculo_vehiculo" && targets.length === 2 && sol.params.length >= 2
        ? firstContact(targets, combo, sol.params)
        : sol.params;
    targets.forEach((m, i) => {
      if (i < contacto.length) sContact.set(m.id, contacto[i]!);
    });
    // Lo que separa las zonas fuera de lo que se extienden a lo largo de sus caras (ADR 0135).
    if (sol.zoneGap > CONTACT_GAP_FLAG_M) {
      flag(
        "zonas_no_se_tocan",
        { separacion_m: sol.gap },
        "Las zonas de impacto declaradas no llegan a tocarse siguiendo las trayectorias; " +
          `se usa el acercamiento máximo (quedan a ${pyFixed(sol.gap, 1)} m).`,
      );
    }
  }

  // ---- fase previa ---------------------------------------------------------------------
  const profiles = new Map<string, SpeedProfile>();
  const tToImpact = new Map<string, number>();
  for (const m of models) {
    const decel = brakingDeceleration(mu, m.abs ? absFactor : 1.0, grade);
    if (m.v0 <= 0 || !sContact.has(m.id)) {
      profiles.set(m.id, new SpeedProfile(m.v0));
      tToImpact.set(m.id, 0.0);
      continue;
    }
    const sImp = sContact.get(m.id)!;
    let prof: SpeedProfile;
    if (m.braking) {
      let dBrake: number;
      if (m.brakeDistance === null) {
        dBrake = m.v0 * DEFAULT_BRAKE_BEFORE_IMPACT_S;
        flag(
          "frenado_sin_distancia",
          { vehiculo: m.id },
          `Vehículo ${m.rol}: frenó pero no dice desde dónde; se asume ` +
            `${pyFloatStr(DEFAULT_BRAKE_BEFORE_IMPACT_S)} s antes del impacto.`,
        );
      } else {
        dBrake = m.brakeDistance;
      }
      dBrake = Math.min(dBrake, sImp);
      prof = new SpeedProfile(m.v0, (sImp - dBrake) / m.v0, decel);
      const recortado = prof.timeToDistance(sImp) === null;
      if (recortado) {
        flag(
          "frenado_detiene_antes",
          { vehiculo: m.id, v_kmh: msToKmh(m.v0), frenado_m: dBrake },
          `Vehículo ${m.rol}: con ${pyFixed(msToKmh(m.v0), 0)} km/h y ${pyFixed(dBrake, 1)} m de ` +
            "frenado se habría detenido antes del impacto; se recorta el frenado.",
        );
        dBrake = (0.9 * m.v0 * m.v0) / (2 * decel);
        prof = new SpeedProfile(m.v0, (sImp - dBrake) / m.v0, decel);
      }
      if (terrain !== null) {
        // Con terreno, el frenado se integra sobre él: fricción por zona, pendiente y topes.
        const absK = m.abs ? absFactor : 1.0;
        const sobreTerreno = (d: number): SpeedProfile =>
          brakeProfile(
            paths.get(m.id)!,
            m.v0,
            sImp - d,
            decel,
            terrain,
            mu,
            absK,
            grade,
            m.cgFromFront,
            m.wheelbase,
          );
        const dPlano = dBrake;
        prof = sobreTerreno(dBrake);
        for (let k = 0; k < 60; k++) {
          if (prof.timeToDistance(sImp) !== null) break;
          dBrake *= 0.9;
          prof = sobreTerreno(dBrake);
        }
        if (dBrake !== dPlano && !recortado) {
          flag(
            "frenado_detiene_antes",
            { vehiculo: m.id, v_kmh: msToKmh(m.v0), frenado_m: dPlano },
            `Vehículo ${m.rol}: con ${pyFixed(msToKmh(m.v0), 0)} km/h y ${pyFixed(dPlano, 1)} m de ` +
              "frenado sobre este terreno se habría detenido antes del impacto; se " +
              "recorta el frenado.",
          );
        }
      }
    } else {
      prof = new SpeedProfile(m.v0);
    }
    profiles.set(m.id, prof);
    const tImp = prof.timeToDistance(sImp);
    tToImpact.set(m.id, tImp !== null ? tImp : sImp / m.v0);
  }

  let tPre = Math.min(T_PRE_MAX, Math.max(T_PRE_MIN, ...tToImpact.values()));
  tPre = Math.ceil(tPre / dt - 1e-9) * dt;
  const preTimes = grid(-tPre, 0.0, dt);
  params.aproximacion_previa_s = {
    valor: tPre,
    fuente:
      "Antes de su posición inicial declarada cada vehículo avanza a velocidad " +
      "constante sobre la prolongación de su trayectoria",
    tipo: "supuesto",
  };
  const pre = new Map<string, Trajectory>();
  const impactStates = new Map<string, State2D>();
  const previa = new Map<string, PlanPrevio>();
  for (const m of models) {
    // Llega a su punto de contacto exactamente en t = 0; si está detenido o no participa, sale de
    // su pose inicial al empezar la escena.
    const tRef = sContact.has(m.id) && m.v0 > 0 ? -tToImpact.get(m.id)! : -tPre;
    const traj = samplePath(paths.get(m.id)!, profiles.get(m.id)!, tRef, preTimes);
    pre.set(m.id, traj);
    impactStates.set(m.id, traj.last());
    previa.set(m.id, {
      id: m.id,
      clase: m.clase,
      path: paths.get(m.id)!,
      profile: profiles.get(m.id)!,
      tRef,
      decel: brakingDeceleration(mu, m.abs ? absFactor : 1.0, grade),
      length: m.body.length,
      width: m.body.width,
      height: m.height,
      mu,
      laneWidth,
    });
  }

  // ---- impacto principal ---------------------------------------------------------------
  const eventosOut: EventOutcome[] = [];
  const postStart = new Map(models.map((m) => [m.id, impactStates.get(m.id)!]));
  const deltaV = new Map<string, number>(models.map((m) => [m.id, 0.0]));
  const pdof = new Map<string, number | null>(models.map((m) => [m.id, null]));
  const danoExtra = new Map<string, Json>();
  const crush = new Map<string, [number[], number, number, string]>(
    models.map((m) => [m.id, [[0.0, 0.0, 0.0, 0.0, 0.0, 0.0], m.body.width, 0.0, "sin impacto"]]),
  );
  const throws: ThrowInfo[] = [];
  let jointIds: string[] = []; // vehículos de un choque entre vehículos: fase posterior conjunta
  const muBody = pedestrianFriction(String((lugar.superficie as Json).valor));
  const evidencias = (spec.evidencias ?? []) as Json[];

  const declaredThrowFor = (pid: string): Json | null => {
    const cands = evidencias.filter((e) => e.tipo === "distancia_proyeccion" && e.longitud);
    const own = cands.filter((e) => e.persona_id === pid);
    const rest = own.length > 0 ? own : cands.filter((e) => !e.persona_id);
    return rest[0] ?? null;
  };

  const makeThrow = (
    pid: string,
    launch: number,
    heading: number,
    origin: Vec,
    hCg: number,
    vVehicle: number,
    projection: number,
    contactInfo: Record<string, string>,
    quien: string,
  ): ThrowOutcome => {
    const muP = muBody.nominal;
    const dNom = searleThrow(launch, muP, PEDESTRIAN_LAUNCH_ANGLE_DEG, hCg);
    const thetaMin = searleRange(Math.max(dNom, 0.1), muP, hCg).thetaMinDeg;
    const dLo = searleThrow(launch, muP, thetaMin, hCg);
    const dHi = searleThrow(launch, muP, 0.0, hCg);
    const band = searleDistanceBand(launch, muBody.low, muBody.high, hCg);
    const decl = declaredThrowFor(pid);
    if (decl) {
      const dDecl = num(decl.longitud, LEN, dNom);
      const rng = vehicleSpeedRangeFromThrow(dDecl, muP, hCg, [projection, 1.0]);
      if (!(rng.vMin * 0.85 <= vVehicle && vVehicle <= rng.vMax * 1.15)) {
        flag(
          "proyeccion_vs_velocidad",
          {
            persona: pid,
            distancia_m: dDecl,
            v_min_kmh: msToKmh(rng.vMin),
            v_max_kmh: msToKmh(rng.vMax),
            v_kmh: msToKmh(vVehicle),
          },
          `La distancia de proyección declarada de ${quien} (${pyFixed(dDecl, 0)} m) sugiere ` +
            `entre ${pyFixed(msToKmh(rng.vMin), 0)} y ${pyFixed(msToKmh(rng.vMax), 0)} km/h; la ` +
            `velocidad reconstruida al impacto es ${pyFixed(msToKmh(vVehicle), 0)} km/h.`,
        );
      }
    }
    return {
      launchSpeedKmh: msToKmh(launch),
      throwDistanceM: dNom,
      throwRangeM: [Math.min(dLo, dHi), Math.max(dLo, dHi)],
      restPosition: [origin[0] + dNom * dmath.cos(heading), origin[1] + dNom * dmath.sin(heading)],
      contact: contactInfo,
      bandM: [band.dMin, band.dMax],
      muBody: [muP, muBody.low, muBody.high],
      launchAngleDeg: PEDESTRIAN_LAUNCH_ANGLE_DEG,
      cgHeightM: hCg,
      headingRad: heading,
    };
  };

  if (event && tipoEvento === "impacto_vehiculo_vehiculo" && involved.length >= 2 && impactPoint) {
    const a = involved[0]!;
    const b = involved[1]!;
    const sa = impactStates.get(a.id)!;
    const sb = impactStates.get(b.id)!;
    let normal = normalFromCdc(zonas.get(a.id), sa);
    if (normal === null) {
      const rel: Vec = [sb.vx - sa.vx, sb.vy - sa.vy];
      normal = rel[0] || rel[1] ? [-rel[0], -rel[1]] : rot([1.0, 0.0], sa.yaw);
    }
    const res: ImpactResult = planarImpact(a.body, sa, b.body, sb, impactPoint, normal, {
      restitution: sup.restitution,
      friction: sup.impulseRatio,
    });
    jointIds = [a.id, b.id];
    postStart.set(a.id, res.aAfter);
    postStart.set(b.id, res.bAfter!);
    deltaV.set(a.id, res.deltaVA);
    deltaV.set(b.id, res.deltaVB);
    pdof.set(a.id, pdofHours(res.pdofADeg));
    pdof.set(b.id, pdofHours(res.pdofBDeg));
    // Reparto de la energía disipada entre carrocerías: inversamente a la rigidez B.
    const cdcA = zonas.get(a.id) ?? {};
    const cdcB = zonas.get(b.id) ?? {};
    // Con el daño medido en la cara del contacto (René, 2026-11-26): la rigidez del reporte si
    // la trae, y la forma y el ancho de lo medido; la profundidad sale de la energía del choque.
    const declarados = danosDeclarados(spec, zonas);
    const rigidezDe = (m: VehicleModel, cdc: Json): [StiffnessEntry, DanoDeclarado | null] => {
      const lado = str(cdc.lado, "F");
      let d = declarados.get(m.id) ?? null;
      if (d && d.lado !== lado) d = null;
      if (d && d.rigidez)
        return [
          { stiffness: d.rigidez, origen: "reporte", nTests: 0, nota: d.nota, samples: [] },
          d,
        ];
      return [stiffnessFor(m.clase, zonaFromCdcSide(lado)), d];
    };
    const [ka, da] = rigidezDe(a, cdcA);
    const [kb, db] = rigidezDe(b, cdcB);
    const wa = 1.0 / ka.stiffness.b;
    const wb = 1.0 / kb.stiffness.b;
    for (const [m, e, k, d, cdc] of [
      [a, (res.energyLoss * wa) / (wa + wb), ka, da, cdcA],
      [b, (res.energyLoss * wb) / (wa + wb), kb, db, cdcB],
    ] as const) {
      let [shape, width] = crushShapeAndWidth(zonas.get(m.id), m.body);
      const extra: Json = {
        rigidez: rigidezDict(k, m.clase, zonaFromCdcSide(str(cdc.lado, "F"))),
      };
      if (d && d.perfilM && Math.max(...d.perfilM) > 0) {
        const medido = aSeis(d.perfilM);
        const tope = Math.max(...medido);
        shape = medido.map((c) => c / tope);
        width = d.anchoM;
        extra.medido_m = medido.map((c) => r6(c));
        extra.energia_medida_j = r6(crushEnergy(medido, d.anchoM, k.stiffness), 3);
      }
      danoExtra.set(m.id, extra);
      crush.set(m.id, [profileForEnergy(e, width, k.stiffness, shape), width, e, k.origen]);
    }
    eventosOut.push({
      id: String(event.id),
      tipo: tipoEvento,
      t: 0.0,
      actores: [a.id, b.id],
      detalle: {
        impulso_ns: [res.impulse[0], res.impulse[1]],
        adherencia: res.sticking,
        friccion_contacto_usada: res.frictionUsed,
        energia_disipada_j: res.energyLoss,
        velocidad_cierre_kmh: msToKmh(dmath.hypot(sa.vx - sb.vx, sa.vy - sb.vy)),
      },
    });
    // Jinetes de moto, scooter o bici: no van sujetos y salen proyectados.
    for (const m of [a, b]) {
      if (!TWO_WHEEL_CLASSES.has(m.clase)) continue;
      const sM = impactStates.get(m.id)!;
      const vM = dmath.hypot(sM.vx, sM.vy);
      if (vM < 0.5) continue;
      const headingM = dmath.atan2(sM.vy, sM.vx);
      for (const pdoc of specPersons) {
        if (pdoc.vehiculo_id !== m.id || !RIDER_ROLES.has(String((pdoc.rol as Json).valor)))
          continue;
        const rid = String(pdoc.id);
        const launchR = RIDER_PROJECTION_FACTOR * vM;
        const outR = makeThrow(
          rid,
          launchR,
          headingM,
          [sM.x, sM.y],
          RIDER_CG_HEIGHT_M[m.clase] ?? 1.05,
          vM,
          RIDER_PROJECTION_FACTOR,
          { defensa: "", borde_cofre: "", cabeza: "" },
          `la persona que iba en el vehículo ${m.rol}`,
        );
        throws.push({
          personId: rid,
          outcome: outR,
          origin: [sM.x, sM.y],
          launch: launchR,
          mu: muBody.nominal,
          kind: "jinete",
          vehicleId: m.id,
          seatBackM: RIDER_SEAT_BACK_M[m.clase] ?? 0.3,
        });
        eventosOut.push({
          id: `proyeccion-${rid}`,
          tipo: "proyeccion",
          t: 0.0,
          actores: [m.id, rid],
          detalle: { distancia_proyeccion_m: outR.throwDistanceM, rango_m: [...outR.throwRangeM] },
        });
      }
    }
  } else if (
    event &&
    tipoEvento === "impacto_vehiculo_objeto" &&
    involved.length > 0 &&
    impactPoint
  ) {
    const a = involved[0]!;
    const sa = impactStates.get(a.id)!;
    const flatTypes = new Set(["muro", "barda", "vehiculo_estacionado", "contenedor", "puesto"]);
    let detalle: Record<string, unknown>;
    if (obj === null || flatTypes.has(String(obj.tipo))) {
      // Superficie plana inmóvil: impulso planar con la normal de la superficie.
      const cdcO = zonas.get(a.id);
      const normal = barrierNormal(obj, impactPoint, axis, sa);
      const resO = planarImpact(a.body, sa, null, null, impactPoint, normal, {
        restitution: sup.restitution,
        friction: sup.impulseRatio,
      });
      const k = stiffnessFor(a.clase, zonaFromCdcSide(str((cdcO ?? {}).lado, "F")));
      const [shape, width] = crushShapeAndWidth(cdcO, a.body);
      deltaV.set(a.id, resO.deltaVA);
      pdof.set(a.id, pdofHours(resO.pdofADeg));
      postStart.set(a.id, resO.aAfter);
      crush.set(a.id, [
        profileForEnergy(resO.energyLoss, width, k.stiffness, shape),
        width,
        resO.energyLoss,
        k.origen,
      ]);
      detalle = {
        objeto: obj ? String(obj.tipo) : "guarnicion",
        rigido: true,
        energia_disipada_j: resO.energyLoss,
      };
    } else {
      const k = stiffnessFor(a.clase, "frontal");
      const diam = num(obj.diametro_tronco, LEN, 0.3);
      const r = narrowObject(a.body, stateSpeed(sa), k.stiffness, {
        diameterM: diam,
        material: str(obj.material, "concreto"),
      });
      deltaV.set(a.id, r.deltaV);
      pdof.set(a.id, 0.0);
      const heading: Vec = [dmath.cos(sa.yaw), dmath.sin(sa.yaw)];
      const sign = r.rigid ? -1.0 : 1.0;
      postStart.set(
        a.id,
        withVelocity(sa, sign * r.vAfter * heading[0], sign * r.vAfter * heading[1], 0.0),
      );
      crush.set(a.id, [r.profile, r.damageWidth, r.energyAbsorbedVehicle, k.origen]);
      detalle = {
        objeto: String(obj.tipo),
        rigido: r.rigid,
        energia_objeto_j: r.energyAbsorbedObject,
        aplastamiento_max_m: r.maxCrush,
      };
    }
    eventosOut.push({
      id: String(event.id),
      tipo: tipoEvento,
      t: 0.0,
      actores: [a.id, ...(obj ? [String(obj.id)] : [])],
      detalle,
    });
  } else if (
    event &&
    tipoEvento === "impacto_vehiculo_persona" &&
    involved.length > 0 &&
    impactPoint
  ) {
    const a = involved[0]!;
    const sa = impactStates.get(a.id)!;
    const pid = ped ? String(ped.id) : "peaton";
    const vImp = stateSpeed(sa);
    const pedDoc = ped ?? {};
    const stature = num(pedDoc.estatura, LEN, DEFAULT_STATURE_M);
    const mPed = num(pedDoc.masa, MASS, DEFAULT_PERSON_MASS_KG);
    const launch = PEDESTRIAN_PROJECTION_FACTOR * vImp;
    const hCg = PEDESTRIAN_CG_HEIGHT_FACTOR * stature;
    const heading: Vec = [dmath.cos(sa.yaw), dmath.sin(sa.yaw)];
    const dvA = (mPed * launch) / (a.body.mass + mPed);
    deltaV.set(a.id, dvA);
    pdof.set(a.id, 0.0);
    postStart.set(
      a.id,
      withVelocity(sa, sa.vx - dvA * heading[0], sa.vy - dvA * heading[1], sa.yawRate),
    );
    const k = stiffnessFor(a.clase, "frontal");
    const ePed = PEDESTRIAN_CRUSH_ENERGY_FRACTION * 0.5 * mPed * launch * launch;
    const widthPed = 0.4 * a.body.width;
    crush.set(a.id, [
      profileForEnergy(ePed, widthPed, k.stiffness, TRIANGULAR_SHAPES.centro),
      widthPed,
      ePed,
      k.origen,
    ]);
    const contact = contactZones(stature, 0.32 * a.height, 0.55 * a.height, 0.25 * a.body.length);
    const outP = makeThrow(
      pid,
      launch,
      sa.yaw,
      impactPoint,
      hCg,
      vImp,
      PEDESTRIAN_PROJECTION_FACTOR,
      {
        defensa: contact.bumperOnBody,
        borde_cofre: contact.hoodEdgeOnBody ?? "",
        cabeza: contact.headContact,
      },
      "la persona peatona",
    );
    throws.push({
      personId: pid,
      outcome: outP,
      origin: impactPoint,
      launch,
      mu: muBody.nominal,
      kind: "peaton",
      vehicleId: null,
    });
    eventosOut.push({
      id: String(event.id),
      tipo: tipoEvento,
      t: 0.0,
      actores: [a.id, pid],
      detalle: { distancia_proyeccion_m: outP.throwDistanceM, rango_m: [...outP.throwRangeM] },
    });
  } else if (event) {
    flag(
      "evento_sin_resolver",
      { evento: event.id },
      `Evento ${String(event.id)} (${tipoEvento}) sin actores suficientes o sin punto de ` +
        "impacto: no se resolvió.",
    );
  }

  // ---- fase posterior ------------------------------------------------------------------
  let tFin = dt;
  const post = new Map<string, [Trajectory, boolean, number]>();
  const muDowned = downedMotorcycleFriction(String((lugar.superficie as Json).valor));

  // Una huella de derrape o de frenado de después del impacto dice que sus llantas deslizaban
  // (René, 2026-11-26: el Sentra del poste salía del choque «rodando» con 0.3–0.5 de la fricción y le
  // bastaban 30 km/h para los 18.40 m de su derrape).
  const deslizaDespues = new Set(
    ((spec.evidencias ?? []) as Json[])
      .filter(
        (e) =>
          (e.tipo === "marcas_derrape" || e.tipo === "marcas_frenado") &&
          e.fase === "despues_impacto",
      )
      .map((e) => String(e.vehiculo_id)),
  );
  const postBody = (m: VehicleModel): JointBody => {
    const start = postStart.get(m.id)!;
    const downed = DOWNED_SLIDE_CLASSES.has(m.clase);
    const desliza = m.braking || downed || deslizaDespues.has(m.id);
    // Caída, se arrastra de lado: todo el contacto desliza con el arrastre medido.
    const wheels = fourWheels(m.wheelbase, m.track, m.cgFromFront, desliza);
    const drag = desliza ? ROLLING_RESISTANCE : Math.max(ROLLING_RESISTANCE, sup.dragFraction * mu);
    const muPost = downed ? (opts.downedMu ?? muDowned.nominal) : mu;
    // Un vehículo que todavía no choca (solo está en un impacto posterior) rueda libre hasta su
    // primer impacto (ADR 0066).
    const waits = !actores.includes(m.id);
    return {
      body: m.body,
      start: { ...start, t: 0.0 },
      wheels,
      mu: muPost,
      rollingDrag: waits ? ROLLING_RESISTANCE : drag,
      crush: Math.max(0.0, ...crush.get(m.id)![0]),
      crushFace: str((zonas.get(m.id) ?? {}).lado, "F"),
      dragAfterImpact: waits ? drag : null,
      zoneFriction: !downed,
    };
  };

  // Los vehículos de un choque entre vehículos se mueven juntos: si después de separarse se
  // vuelven a encajar más que su aplastamiento, el contacto secundario los detiene (ADR 0063).
  // En una carambola entran también los de los impactos posteriores (ADR 0066).
  const group: string[] = [...jointIds];
  if (later.length > 0) {
    for (const vid of [
      ...involved.slice(0, 1).map((m) => m.id),
      ...later.flatMap((e) => pairOf(e, byId)),
    ]) {
      if (!group.includes(vid)) group.push(vid);
    }
  }
  for (const [, vid] of laterObj) {
    if (participantes.has(vid) && !group.includes(vid)) group.push(vid);
  }
  const samePairAsFirst = (pa: string, pb: string): boolean =>
    jointIds.length === 2 && jointIds.includes(pa) && jointIds.includes(pb) && pa !== pb;
  const plans: PlannedImpact[] = [];
  for (const e of later) {
    const [pa, pb] = pairOf(e, byId) as [string, string];
    // El mismo par del primero: lo cubre el contacto secundario.
    if (!samePairAsFirst(pa, pb)) {
      plans.push({
        a: group.indexOf(pa),
        b: group.indexOf(pb),
        eventId: String(e.id),
        restitution: sup.restitution,
        friction: sup.impulseRatio,
      });
    }
  }
  // Los objetos de los choques intermedios van después de los vehículos, cada uno una vez.
  const fixed: SceneObject[] = [];
  for (const [e, vid, obj] of laterObj) {
    if (!group.includes(vid)) continue;
    if (!fixed.includes(obj)) fixed.push(obj);
    plans.push({
      a: group.indexOf(vid),
      b: group.length + fixed.indexOf(obj),
      eventId: String(e.id),
      restitution: sup.restitution,
      friction: sup.impulseRatio,
    });
  }
  const [jointResults, jointHits] = integrateJointImpacts(
    [...group.map((i) => postBody(byId.get(i)!)), ...fixed.map((o) => fixedObjectBody(o, mu))],
    { dtOut: dt, tMax: T_POST_MAX, impacts: plans, terrain },
  );
  const jointPost = new Map<string, PostImpactResult>(group.map((i, k) => [i, jointResults[k]!]));

  // Los impactos posteriores que ocurrieron: daño, delta-v y evento, como el primero.
  const laterDamage = new Map<string, LaterDamage[]>(models.map((m) => [m.id, []]));
  const vImpactAt = new Map<string, number>();
  const laterById = new Map([
    ...later.map((e) => [String(e.id), e] as const),
    ...laterObj.map(([e]) => [String(e.id), e] as const),
  ]);
  for (const hit of jointHits) {
    const ev = laterById.get(hit.eventId)!;
    const zonasEv = new Map<string, Json | null>();
    for (const z of (ev.zonas_impacto ?? []) as Json[]) {
      zonasEv.set(String(z.vehiculo_id), (z.cdc as Json | undefined) ?? null);
    }
    const res2 = hit.result;
    if (hit.b >= group.length) {
      // Contra un objeto fijo: toda la energía que se disipa deforma al vehículo (el objeto se
      // toma rígido, así que es una cota superior de su daño).
      const vidO = group[hit.a]!;
      const obj = fixed[hit.b - group.length]!;
      const mO = byId.get(vidO)!;
      const cdcO = zonasEv.get(vidO) ?? { lado: sideToward(hit.normal, hit.aBefore.yaw) };
      const kO = stiffnessFor(mO.clase, zonaFromCdcSide(str(cdcO.lado, "F")));
      const energyO = res2.energyLoss;
      const [shapeO, widthO] = crushShapeAndWidth(cdcO, mO.body);
      const profO = profileForEnergy(energyO, widthO, kO.stiffness, shapeO);
      const pdO = pdofHours(res2.pdofADeg);
      if (crush.get(vidO)![3] === "sin impacto") {
        crush.set(vidO, [profO, widthO, energyO, kO.origen]);
        deltaV.set(vidO, res2.deltaVA);
        pdof.set(vidO, pdO);
        zonas.set(vidO, cdcO);
        vImpactAt.set(vidO, stateSpeed(hit.aBefore));
      } else {
        laterDamage.get(vidO)!.push({
          eventId: hit.eventId,
          t: hit.t,
          profileM: profO,
          widthM: widthO,
          centerM: crushCenter(cdcO, mO.body, widthO),
          energyJ: energyO,
          stiffnessOrigen: kO.origen,
          cdc: cdcO,
          deltaVKmh: msToKmh(res2.deltaVA),
          pdofHours: pdO,
        });
      }
      eventosOut.push({
        id: hit.eventId,
        tipo: "impacto_vehiculo_objeto",
        t: hit.t,
        actores: [vidO, obj.id],
        detalle: {
          impulso_ns: [res2.impulse[0], res2.impulse[1]],
          adherencia: res2.sticking,
          friccion_contacto_usada: res2.frictionUsed,
          energia_disipada_j: res2.energyLoss,
          velocidad_cierre_kmh: msToKmh(stateSpeed(hit.aBefore)),
          punto_m: [hit.point[0], hit.point[1]],
        },
      });
      continue;
    }
    const ids2 = [group[hit.a]!, group[hit.b]!] as const;
    const sides = [
      [ids2[0], hit.aBefore, hit.normal, res2.deltaVA, pdofHours(res2.pdofADeg)],
      [
        ids2[1],
        hit.bBefore,
        [-hit.normal[0], -hit.normal[1]],
        res2.deltaVB,
        pdofHours(res2.pdofBDeg),
      ],
    ] as const;
    const cdcs = new Map<string, Json>();
    const ks = new Map<string, ReturnType<typeof stiffnessFor>>();
    for (const [vid, before, toward] of sides) {
      const cdcV = zonasEv.get(vid) ?? { lado: sideToward(toward, before.yaw) };
      cdcs.set(vid, cdcV);
      ks.set(vid, stiffnessFor(byId.get(vid)!.clase, zonaFromCdcSide(str(cdcV.lado, "F"))));
    }
    const w = new Map(ids2.map((vid) => [vid, 1.0 / ks.get(vid)!.stiffness.b]));
    for (const [vid, before, , dv, pd] of sides) {
      const m = byId.get(vid)!;
      const energy = (res2.energyLoss * w.get(vid)!) / (w.get(ids2[0])! + w.get(ids2[1])!);
      const cdcV = cdcs.get(vid)!;
      const k = ks.get(vid)!;
      const [shape, width] = crushShapeAndWidth(cdcV, m.body);
      const prof = profileForEnergy(energy, width, k.stiffness, shape);
      if (crush.get(vid)![3] === "sin impacto") {
        // Su primer impacto: va en su daño, su delta-v y su velocidad de impacto.
        crush.set(vid, [prof, width, energy, k.origen]);
        deltaV.set(vid, dv);
        pdof.set(vid, pd);
        zonas.set(vid, cdcV);
        vImpactAt.set(vid, stateSpeed(before));
      } else {
        laterDamage.get(vid)!.push({
          eventId: hit.eventId,
          t: hit.t,
          profileM: prof,
          widthM: width,
          centerM: crushCenter(cdcV, m.body, width),
          energyJ: energy,
          stiffnessOrigen: k.origen,
          cdc: cdcV,
          deltaVKmh: msToKmh(dv),
          pdofHours: pd,
        });
      }
    }
    const sa2 = hit.aBefore;
    const sb2 = hit.bBefore;
    eventosOut.push({
      id: hit.eventId,
      tipo: "impacto_vehiculo_vehiculo",
      t: hit.t,
      actores: [...ids2],
      detalle: {
        impulso_ns: [res2.impulse[0], res2.impulse[1]],
        adherencia: res2.sticking,
        friccion_contacto_usada: res2.frictionUsed,
        energia_disipada_j: res2.energyLoss,
        velocidad_cierre_kmh: msToKmh(dmath.hypot(sa2.vx - sb2.vx, sa2.vy - sb2.vy)),
        punto_m: [hit.point[0], hit.point[1]],
      },
    });
  }
  for (const e of later) {
    const [pa, pb] = pairOf(e, byId) as [string, string];
    if (!samePairAsFirst(pa, pb) && !jointHits.some((h) => h.eventId === String(e.id))) {
      flag(
        "impacto_no_ocurre",
        { evento: e.id, vehiculos: [pa, pb] },
        `El impacto entre los vehículos ${byId.get(pa)!.rol} y ${byId.get(pb)!.rol} declarado ` +
          "después del primero no ocurre en la reconstrucción: sus trayectorias no llegan a " +
          "tocarse.",
      );
    }
  }

  for (const [e, vid, obj] of laterObj) {
    if (!jointHits.some((h) => h.eventId === String(e.id))) {
      flag(
        "impacto_no_ocurre",
        { evento: e.id, vehiculos: [vid], objeto: obj.id },
        `El choque del vehículo ${byId.get(vid)!.rol} contra el objeto ${obj.id} declarado ` +
          "después del primero no ocurre en la reconstrucción: su trayectoria no llega a " +
          "tocarlo.",
      );
    }
  }

  // El orden declarado de los impactos posteriores (T6.3: el perito puede fijarlo a mano en una
  // carambola). El solver no los fuerza: cada uno ocurre cuando sus contornos se tocan. Si en la
  // reconstrucción ocurren en otro orden, se dice con los dos órdenes.
  const nombreImpacto = new Map<string, string>();
  for (const e of later) {
    const [pa, pb] = pairOf(e, byId) as [string, string];
    nombreImpacto.set(String(e.id), `${byId.get(pa)!.rol} con ${byId.get(pb)!.rol}`);
  }
  for (const [e, vid, obj] of laterObj) {
    nombreImpacto.set(String(e.id), `${byId.get(vid)!.rol} contra ${obj.id}`);
  }
  const declarado = [...later, ...laterObj.map(([e]) => e)]
    .map((e, i) => ({ e, i }))
    .sort((x, y) => Number(x.e.orden) - Number(y.e.orden) || x.i - y.i)
    .map(({ e }) => String(e.id));
  const ocurrido: string[] = [];
  const enOrden = jointHits
    .map((h, i) => ({ h, i }))
    .sort(
      (x, y) =>
        x.h.t - y.h.t ||
        declarado.indexOf(x.h.eventId) - declarado.indexOf(y.h.eventId) ||
        x.i - y.i,
    );
  for (const { h } of enOrden) {
    if (!ocurrido.includes(h.eventId)) ocurrido.push(h.eventId);
  }
  const esperado = declarado.filter((id) => ocurrido.includes(id));
  if (esperado.some((id, i) => id !== ocurrido[i])) {
    flag(
      "orden_impactos_distinto",
      { declarado: esperado, reconstruido: ocurrido },
      "Los impactos después del primero ocurren en la reconstrucción en otro orden que el " +
        "declarado. Declarado: " +
        esperado.map((id) => nombreImpacto.get(id)!).join("; ") +
        ". Reconstruido: " +
        ocurrido.map((id) => nombreImpacto.get(id)!).join("; ") +
        ".",
    );
  }

  for (const m of models) {
    if (!participantes.has(m.id)) continue;
    const start = postStart.get(m.id)!;
    let resPost: PostImpactResult | undefined = jointPost.get(m.id);
    if (resPost === undefined && (stateSpeed(start) > 0.05 || Math.abs(start.yawRate) > 0.05)) {
      const pb = postBody(m);
      resPost = integrate(pb.body, pb.start, pb.wheels, pb.mu, {
        dtOut: dt,
        tMax: T_POST_MAX,
        rollingDrag: pb.rollingDrag,
        terrain,
        zoneFriction: pb.zoneFriction ?? true,
      });
    }
    if (resPost !== undefined) {
      post.set(m.id, [resPost.trajectory, resPost.stopped, resPost.distance]);
      if (!resPost.stopped) {
        flag(
          "sin_reposo",
          { vehiculo: m.id },
          `Vehículo ${m.rol}: no llegó al reposo en ${pyFixed(T_POST_MAX, 0)} s.`,
        );
      }
    } else {
      post.set(m.id, [new Trajectory(), true, 0.0]);
    }
    const trPost = post.get(m.id)![0];
    tFin = Math.max(tFin, trPost.length > 0 ? trPost.t[trPost.length - 1]! : 0.0);
  }
  if (models.some((m) => participantes.has(m.id) && DOWNED_SLIDE_CLASSES.has(m.clase))) {
    params.friccion_moto_caida = {
      valor: opts.downedMu ?? muDowned.nominal,
      rango: [muDowned.low, muDowned.high],
      fuente: muDowned.fuente,
      tipo: muDowned.tipo,
    };
  }

  // ---- personas ------------------------------------------------------------------------
  const personasOut: PersonOutcome[] = [];
  const pedTracks = new Map<string, PersonTrack>();
  for (const th of throws) {
    const track = new PersonTrack();
    const pdoc2 = personasSpec.get(th.personId) ?? {};
    const out = th.outcome;
    if (th.kind === "peaton") {
      const pose = pdoc2.posicion_inicial as Json | undefined;
      const startXy: Vec = pose ? [Number(pose.x), Number(pose.y)] : th.origin;
      const speedP = num(pdoc2.velocidad, SPEED, WALKING_SPEED_MS);
      approachTrack(track, startXy, th.origin, speedP, out.cgHeightM, -tPre, 0.0, dt);
      params.velocidad_peaton = {
        valor: speedP,
        rango: [1.0, 1.6],
        fuente: "Knoblauch, Pietrucha y Nitzburg 1996, TRR 1538 (medias 1.25–1.51 m/s)",
        tipo: pdoc2.velocidad === undefined || pdoc2.velocidad === null ? "supuesto" : "relato",
      };
    } else {
      rideTrack(track, pre.get(th.vehicleId!)!, out.cgHeightM, th.seatBackM ?? 0);
    }
    const kin = throwTrack(
      track,
      th.origin,
      out.headingRad,
      th.launch,
      out.launchAngleDeg,
      out.cgHeightM,
      th.mu,
      0.0,
      dt,
    );
    pedTracks.set(th.personId, track);
    const tRest = kin.totalTime;
    tFin = Math.max(tFin, tRest);
    eventosOut.push({
      id: `reposo-${th.personId}`,
      tipo: "reposo",
      t: tRest,
      actores: [th.personId],
      detalle: {},
    });
  }
  if (throws.length > 0) {
    params.friccion_cuerpo_suelo = {
      valor: muBody.nominal,
      rango: [muBody.low, muBody.high],
      fuente: muBody.fuente,
      tipo: muBody.tipo,
    };
  }
  if (throws.some((th) => th.kind === "jinete")) {
    params.factor_proyeccion_jinete = {
      valor: RIDER_PROJECTION_FACTOR,
      rango: [PEDESTRIAN_PROJECTION_FACTOR - 0.1, 1.0],
      fuente:
        "Searle 1993 (SAE 930659) aplica el mismo modelo a jinetes; el factor es " +
        "un supuesto hasta calibrarlo",
      tipo: "supuesto",
    };
  }
  tFin = Math.ceil((tFin + T_HOLD_AFTER_REST) / dt - 1e-9) * dt;

  for (const p of specPersons) {
    const pid = String(p.id);
    const stature = num(p.estatura, LEN, DEFAULT_STATURE_M);
    const hCg = PEDESTRIAN_CG_HEIGHT_FACTOR * stature;
    const veh = p.vehiculo_id;
    const track = pedTracks.get(pid) ?? new PersonTrack();
    const throwOut = throws.find((th) => th.personId === pid)?.outcome ?? null;
    if (pedTracks.has(pid)) {
      restTrack(track, tFin, dt, true);
    } else if ((veh === undefined || veh === null) && p.posicion_inicial) {
      const pose = p.posicion_inicial as Json;
      const speedP = num(p.velocidad, SPEED, 0.0);
      const dirDeg = num(p.direccion_movimiento, ANGLE, Number(pose.rumbo_deg));
      straightWalkTrack(
        track,
        [Number(pose.x), Number(pose.y)],
        radians(dirDeg),
        speedP,
        hCg,
        -tPre,
        tFin,
        dt,
      );
    } else if (veh === undefined || veh === null) {
      flag(
        "persona_sin_posicion",
        { persona: pid },
        `Persona ${pid}: sin posición inicial ni vehículo; no se muestra en la escena.`,
      );
    }
    let occDoc: Json | null = null;
    if (veh !== undefined && veh !== null && !pedTracks.has(pid) && byId.has(str(veh))) {
      const vid = str(veh);
      occDoc = occupantDoc(p, byId.get(vid)!, deltaV.get(vid)!, crush.get(vid)![0], pdof.get(vid)!);
    }
    personasOut.push({
      id: pid,
      rol: String((p.rol as Json).valor),
      statureM: stature,
      vehiculoId: veh !== undefined && veh !== null ? str(veh) : null,
      track,
      throw: throwOut,
      occupant: occDoc,
    });
  }

  // ---- ensamblado ----------------------------------------------------------------------
  const vehiculosOut: VehicleOutcome[] = [];
  for (const m of models) {
    const full = new Trajectory();
    full.extend(pre.get(m.id)!);
    let stopped: boolean;
    let distPost: number;
    if (participantes.has(m.id)) {
      const [tr, st, dp] = post.get(m.id)!;
      stopped = st;
      distPost = dp;
      for (let i = 1; i < tr.length; i++) full.append(tr.state(i));
      const last = full.last();
      for (const t of grid(0.0, tFin, dt)) {
        if (t > last.t + 1e-9)
          full.append({ x: last.x, y: last.y, yaw: last.yaw, vx: 0.0, vy: 0.0, yawRate: 0.0, t });
      }
    } else {
      // Sigue su camino con el mismo perfil hasta que la escena termina.
      stopped = m.v0 <= 0;
      distPost = 0.0;
      const restT = samplePath(paths.get(m.id)!, profiles.get(m.id)!, -tPre, grid(0.0, tFin, dt));
      for (let i = 1; i < restT.length; i++) full.append(restT.state(i));
    }
    const last = full.last();
    const [prof, width, e, origen] = crush.get(m.id)!;
    let terrainPose: [number[], number[], number[]] | null = null;
    if (terrain !== null && terrain.hasHeight) {
      // La pose sobre el terreno, por contacto de las llantas: el visor solo la reproduce.
      const ruedas = fourWheels(m.wheelbase, m.track, m.cgFromFront).positions;
      terrainPose = [[], [], []];
      for (let i = 0; i < full.length; i++) {
        const [zI, cab, alab] = poseOnTerrain(
          terrain,
          ruedas,
          full.x[i]!,
          full.y[i]!,
          full.yaw[i]!,
        );
        terrainPose[0].push(zI);
        terrainPose[1].push(cab);
        terrainPose[2].push(alab);
      }
    }
    if (terrain !== null && terrain.bumps.length > 0) {
      for (const [topeId, tCruce, vCruce] of bumpCrossings(
        terrain,
        m.cgFromFront,
        full.t,
        full.x,
        full.y,
        full.yaw,
        full.vx,
        full.vy,
      )) {
        eventosOut.push({
          id: `tope-${topeId}-${m.id}`,
          tipo: "cruce_tope",
          t: tCruce,
          actores: [m.id],
          detalle: { velocidad_cruce_kmh: msToKmh(vCruce) },
        });
      }
    }
    vehiculosOut.push({
      id: m.id,
      rol: m.rol,
      clase: m.clase,
      involucrado: participantes.has(m.id),
      reverse: m.reverse && m.v0 > 0,
      length: m.body.length,
      width: m.body.width,
      height: m.height,
      wheelbase: m.wheelbase,
      mass: m.body.mass,
      trajectory: full,
      vImpactKmh: msToKmh(vImpactAt.get(m.id) ?? stateSpeed(impactStates.get(m.id)!)),
      deltaVKmh: msToKmh(deltaV.get(m.id)!),
      pdofHours: pdof.get(m.id)!,
      crushProfileM: prof,
      crushWidthM: width,
      crushEnergyJ: e,
      crushCenterM: crushCenter(zonas.get(m.id), m.body, width),
      stiffnessOrigen: origen,
      cdc: zonas.get(m.id) ?? null,
      stopped,
      restPose: [last.x, last.y, degrees(last.yaw)],
      distancePostM: distPost,
      rollover: null,
      laterDamage: laterDamage.get(m.id)!,
      terrainPose,
      danoExtra: danoExtra.get(m.id) ?? null,
    });
    if (m.braking && m.v0 > 0 && sContact.has(m.id)) {
      const tb = profiles.get(m.id)!.tBrake;
      if (tb !== Infinity) {
        eventosOut.push({
          id: `frenado-${m.id}`,
          tipo: "inicio_frenado",
          t: pyRound(tb - tToImpact.get(m.id)!, 6),
          actores: [m.id],
          detalle: {},
        });
      }
    }
    if (participantes.has(m.id)) {
      const trPost = post.get(m.id)![0];
      const tStop = trPost.length > 0 ? trPost.t[trPost.length - 1]! : 0.0;
      eventosOut.push({
        id: `reposo-${m.id}`,
        tipo: "reposo",
        t: tStop,
        actores: [m.id],
        detalle: {},
      });
    }
  }
  if (terrain !== null && terrain.bumps.length > 0) {
    params.perdida_energia_tope = {
      valor: BUMP_ENERGY[0],
      rango: [BUMP_ENERGY[1], BUMP_ENERGY[2]],
      fuente:
        "Cada eje que cruza un tope disipa esta fracción de (su carga × la altura " +
        "del tope); no hay una medición que lo fije",
      tipo: "supuesto",
    };
    params.perdida_contacto_tope = {
      valor: BUMP_CONTACT[0],
      rango: [BUMP_CONTACT[1], BUMP_CONTACT[2]],
      fuente:
        "Fracción de la pérdida de carga de una rueda rígida sobre la cresta del " +
        "tope (1 − v²/(g·R)); la suspensión la reduce y no se modela",
      tipo: "supuesto",
    };
  }
  // ---- volcadura (criterio de tropiezo) -------------------------------------------------
  const declaredRoll = new Set<string>();
  for (const e of spec.eventos as Json[]) {
    if (e.tipo === "volcadura")
      for (const a of (e.actores ?? []) as string[]) declaredRoll.add(String(a));
  }
  if (
    tipoEvento === "impacto_vehiculo_objeto" &&
    involved.length > 0 &&
    impactPoint !== null &&
    (obj === null ||
      obj.tipo === "muro" ||
      obj.tipo === "barda" ||
      declaredRoll.has(involved[0]!.id))
  ) {
    const a = involved[0]!;
    const sa = impactStates.get(a.id)!;
    const n = barrierNormal(obj, impactPoint, axis, sa);
    const vN = sa.vx * n[0] + sa.vy * n[1];
    const left = -dmath.sin(sa.yaw) * n[0] + dmath.cos(sa.yaw) * n[1];
    const check = tripCheck(
      a.track,
      a.body.width,
      a.height,
      vN,
      left > 0 ? "izquierdo" : "derecho",
    );
    vehiculosOut.find((v) => v.id === a.id)!.rollover = check;
    params.altura_cg_volcadura = {
      valor: CG_HEIGHT_FRACTION,
      fuente: "Fracción del alto del vehículo; SSF típico 1.0–1.5 según la clase (NHTSA)",
      tipo: "supuesto",
    };
    if (declaredRoll.has(a.id) && !check.starts) {
      flag(
        "volcadura_sin_velocidad",
        { vehiculo: a.id },
        `Vehículo ${a.rol}: el relato dice que se volcó, pero llega a la orilla con ` +
          `${pyFixed(msToKmh(check.lateralSpeed), 0)} km/h hacia ella y el tropiezo necesita ` +
          `${pyFixed(msToKmh(check.criticalSpeed), 0)} km/h; probablemente iba derrapando de ` +
          "lado, algo que la fase previa (sin deslizamiento lateral) no reproduce. La " +
          "volcadura del visor es ilustrativa.",
      );
    } else if (check.starts && !declaredRoll.has(a.id)) {
      flag(
        "volcadura_no_mencionada",
        { vehiculo: a.id },
        `Vehículo ${a.rol}: con ${pyFixed(msToKmh(check.lateralSpeed), 0)} km/h hacia la orilla ` +
          "el tropiezo alcanza para iniciar una volcadura, aunque el relato no la menciona.",
      );
    }
    if (declaredRoll.has(a.id)) {
      const ev = (spec.eventos as Json[]).find((e) => e.tipo === "volcadura" && e.t);
      const tRoll = ev ? Number((ev.t as Json).valor) : 0.0;
      eventosOut.push({
        id: `volcadura-${a.id}`,
        tipo: "volcadura",
        t: tRoll,
        actores: [a.id],
        detalle: {},
      });
    }
  }

  // ---- visibilidad ---------------------------------------------------------------------
  const objetosOut = sceneObjects(spec);
  const visibilidadOut = visibilityDocs(
    spec,
    models,
    vehiculosOut,
    personasOut,
    objetosOut,
    actores,
    -tPre,
    params,
  );
  eventosOut.sort((x, y) => x.t - y.t || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));

  return {
    escenaId: String(meta.id),
    semilla: seed,
    dt,
    tInicio: -tPre,
    tFin,
    puntoImpacto: impactPoint,
    vehiculos: vehiculosOut,
    personas: personasOut,
    eventos: eventosOut,
    banderas,
    parametros: params,
    objetos: objetosOut,
    visibilidad: visibilidadOut,
    avisos,
    previa,
  };
}

/** Cinemática del ocupante relativa al habitáculo para el resultado. */
function occupantDoc(
  p: Json,
  m: VehicleModel,
  dv: number,
  profile: number[],
  pdofH: number | null,
): Json | null {
  if (TWO_WHEEL_CLASSES.has(m.clase)) return null;
  const seat = str(((p.asiento ?? {}) as Json).valor, "otro");
  const beltField = p.cinturon as Json | undefined;
  const belted = beltField && "valor" in beltField ? Boolean(beltField.valor) : null;
  const pulse = pulseFor(
    dv,
    profile.length > 0 ? Math.max(...profile) : 0.0,
    pdofH !== null ? pdofH : 12.0,
  );
  if (pulse === null) return null;
  const toward = pulse.toward;
  const doc: Json = {
    asiento: seat,
    pulso: {
      duracion_s: r6(pulse.durationS),
      delta_v_kmh: r6(msToKmh(pulse.deltaV)),
      aceleracion_max_g: r6(peakG(pulse)),
      direccion_deg: r6(degrees(dmath.atan2(toward[1], toward[0]))),
    },
    variantes: [] as Json[],
  };
  if (belted !== null) doc.cinturon_declarado = belted;
  for (const mo of occupantMotions(pulse, seat, belted)) {
    const v: Json = {
      cinturon: mo.belted,
      t: mo.t.map((x) => r6(x)),
      dx: mo.dx.map((x) => r6(x)),
      dy: mo.dy.map((x) => r6(x)),
      desplazamiento_max_m: r6(maxDisplacement(mo)),
    };
    if (mo.contact !== null) {
      v.contacto = {
        zona: mo.contact.zona,
        t_s: r6(mo.contact.tS),
        velocidad_relativa_kmh: r6(msToKmh(mo.contact.relativeSpeed)),
      };
    }
    (doc.variantes as Json[]).push(v);
  }
  return doc;
}

/** Pose de una trayectoria muestreada en el instante más cercano a t. */
function poseOn(tr: Trajectory, t: number): readonly [number, number, number] {
  if (tr.length === 0) return [0.0, 0.0, 0.0];
  let k: number;
  if (tr.length < 8) {
    k = 0;
    let best = Math.abs(tr.t[0]! - t);
    for (let i = 1; i < tr.length; i++) {
      const d = Math.abs(tr.t[i]! - t);
      if (d < best) {
        best = d;
        k = i;
      }
    }
  } else {
    let lo = 0;
    let hi = tr.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tr.t[mid]! < t) lo = mid + 1;
      else hi = mid;
    }
    k = lo === 0 || Math.abs(tr.t[lo]! - t) <= Math.abs(tr.t[lo - 1]! - t) ? lo : lo - 1;
  }
  return [tr.x[k]!, tr.y[k]!, tr.yaw[k]!];
}

function trackPose(track: PersonTrack, t: number): readonly [number, number, number] | null {
  if (track.t.length === 0 || t < track.t[0]! - 1e-9) return null;
  let lo = 0;
  let hi = track.t.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (track.t[mid]! < t) lo = mid + 1;
    else hi = mid;
  }
  const k = lo === 0 || Math.abs(track.t[lo]! - t) <= Math.abs(track.t[lo - 1]! - t) ? lo : lo - 1;
  return [track.x[k]!, track.y[k]!, track.yaw[k]!];
}

/** Visibilidad de cada conductor hacia los demás actores antes del impacto. */
function visibilityDocs(
  spec: Json,
  models: VehicleModel[],
  vehicles: VehicleOutcome[],
  persons: PersonOutcome[],
  objects: SceneObject[],
  actores: string[],
  t0: number,
  params: Json,
): Json[] {
  const dtS = SAMPLE_DT;
  const n = Math.floor(-t0 / dtS + 1e-9);
  const times: number[] = [];
  for (let k = n; k >= 0; k--) times.push(pyRound(-dtS * k, 9));
  const env = spec.entorno as Json;
  const nightUnlit = (env.iluminacion as Json).valor === "noche_sin_alumbrado";
  const met = env.visibilidad;
  const metM = met ? num(met, LEN, 0.0) : null;
  const specById = new Map((spec.vehiculos as Json[]).map((v) => [String(v.id), v]));
  const lights = (vid: string): boolean => {
    const f = specById.get(vid)!.luces_encendidas as Json | undefined;
    return f && "valor" in f ? Boolean(f.valor) : true;
  };
  const statics = objects.flatMap((ob) => objectOccluders(ob));
  const vout = new Map(vehicles.map((v) => [v.id, v]));
  const movers = models.map((m) => {
    const tr = vout.get(m.id)!.trajectory;
    return new Actor(
      m.id,
      "vehiculo",
      times.map((t) => poseOn(tr, t)),
      m.body.length,
      m.body.width,
      m.height,
      lights(m.id),
    );
  });
  const walkers: Actor[] = [];
  for (const pr of persons) {
    if (pr.vehiculoId !== null || pr.track.t.length === 0) continue;
    const poses = times.map((t) => trackPose(pr.track, t));
    walkers.push(
      new Actor(
        pr.id,
        "persona",
        poses.map((q) => q ?? [0.0, 0.0, 0.0]),
        0.0,
        0.0,
        pr.statureM,
        false,
        poses.map((q) => q !== null),
      ),
    );
  }
  const impactObjs = objects
    .filter((o) => actores.includes(o.id))
    .map(
      (o) =>
        new Actor(
          o.id,
          "objeto",
          times.map(() => [o.x, o.y, 0.0] as const),
          0.0,
          0.0,
          o.alto,
        ),
    );
  const out: Json[] = [];
  for (const m of models) {
    if (m.v0 <= 0) continue;
    const obs = new Observer(
      m.id,
      m.clase,
      movers.find((a) => a.id === m.id)!.poses,
      m.body.length,
      m.body.width,
      lights(m.id),
    );
    let targets = [...movers.filter((a) => a.id !== m.id), ...walkers];
    if (actores.includes(m.id)) targets = [...targets, ...impactObjs];
    for (const tgt of targets) {
      const res = analyzePair(
        obs,
        tgt,
        statics,
        movers.filter((a) => a.id !== tgt.id),
        times,
        { nightUnlit, metVisibilityM: metM },
      );
      if (res.t.length === 0) continue;
      out.push({
        observador: res.observador,
        objetivo: res.objetivo,
        tipo_objetivo: res.tipoObjetivo,
        altura_ojo_m: r6(obs.eyeHeight),
        t: res.t,
        visible: res.visible,
        fraccion: res.fraccion,
        distancia_m: res.distancia,
        causa: res.causa,
        resumen: pairSummary(res),
      });
    }
  }
  params.altura_ojo = {
    valor: EYE_HEIGHT_M.sedan_compacto,
    fuente: "AASHTO Green Book 2018: 1.08 m autos, 2.33 m camiones; otras clases supuestas",
    tipo: "primaria",
  };
  if (nightUnlit) {
    params.alcance_deteccion_nocturna = {
      valor: NIGHT_DETECTION_M,
      rango: [...NIGHT_DETECTION_RANGE_M],
      fuente:
        "Olson y Sivak (1983), citado por terceros: peatones con ropa oscura se " +
        "detectan a menos de 30 m con luces bajas",
      tipo: "supuesto",
    };
  }
  return out;
}
