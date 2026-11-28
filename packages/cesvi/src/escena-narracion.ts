/**
 * R1 (docs/cesvi/PLAN-CESVI.md): de la narración técnica del perito a la escena completa del
 * contrato 2.0.0 (ADR 0061). N vehículos con clase y masa, M impactos con sus zonas de contacto,
 * objetos fijos, restos, huellas y, en palabras, dónde queda cada vehículo.
 *
 * Reutiliza el extractor del corpus (C0, `corpus.ts`): Claude ordena la narración en filas planas,
 * y Croquis revisa cada cita contra el texto y cada número contra su cita. Aquí la fuente de todo
 * es el perito. Las posiciones no van al contrato, que las pide con coordenadas: las coloca el
 * perito en el mapa, y la descripción le dice dónde.
 */
import MASAS_TIPICAS from "./data/masas-tipicas.json";
import { AVISO_VOLCADURA, comoVolcaduraSinChoque, narraVolcaduraSinChoque } from "./volcadura";
import {
  CLAVE_ORDEN_IMPACTOS,
  esCarambola,
  ordenesPosibles,
  ordenNarrado,
  textoOrden,
} from "./orden-impactos";
import {
  expedienteDeSalida,
  problemasExpediente,
  VALORES,
  type Conteos,
  type Conversion,
  type Expediente,
  type PosicionDescrita,
  type SalidaCorpus,
} from "./corpus";
import { conVelocidadesNarradas } from "./velocidad-narrada";
import { conClasesDelModelo, conMasasDelModelo } from "./fichas";
import { usaRelieve, usarRelieve } from "./terreno";
import { GLOSARIO, glosarioParaPrompt } from "./hecho-lectura";

import { conVocabulario, type MencionLeida } from "./relato";

export const VERSION_PROMPT_ESCENA = "escena-narracion-v2";

const lista = (campo: string) => VALORES[campo]!.join(", ");

export const SISTEMA_ESCENA = `Eres asistente de los peritos de CESVI México. Lees la narración técnica de un hecho de tránsito que escribe el perito y ordenas lo que dice en una lista de datos, con el vocabulario técnico de los dictámenes de CESVI. Solo ordenas: no opinas, no completas lo que falta y no calculas.

Cada dato es una fila: sección, n (el número del grupo dentro de la sección: el daño 1, el impacto 1…), vehículo (V1, V2… o «ninguno»), campo, valor y cita.

Reglas generales:
- Solo escribe lo que la narración dice. Si no lo dice, no pongas la fila.
- «cita» es un fragmento copiado literal de la narración, de 3 a 40 palabras, sin cambiar ni una letra. Ponla en la primera fila de cada grupo y en cada fila que salga de otra frase; en las demás filas del grupo, "". Una cita que no esté en la narración se descarta.
- Los números se copian tal como están escritos, con su unidad (p. ej. "1,450 kg" o "15.89 m"). No conviertas, no redondees y no hagas cuentas.
- Los campos de valores cerrados usan exactamente uno de los valores de la lista; si ninguno corresponde, no pongas la fila.
- Nunca escribas placas, VIN, números de serie ni nombres de personas.

Vehículos: el que la narración llama «vehículo A» es V1, el «vehículo B» es V2, y así; si no los nombra con letras, V1, V2… en el orden en que aparecen.

Secciones y campos:
- caso (n 1, vehículo «ninguno»): modalidad (solo si la narración la nombra: ${lista("modalidad")}), fecha_hora, lugar (la vía y el punto como los escribe), municipio, entidad.
- vehiculo (n 1, 2…; vehículo V1, V2…): marca, modelo (el tipo o versión), anio, clase (solo si es clara: ${lista("clase")}), masa (también si la llama peso: "1,450 kg") y rigidez ("A = 52,000 N/m, B = 345,000 N/m²"), si las escribe.
- dano (un grupo por cada zona dañada de cada vehículo; vehículo = el dañado): cara (${lista("cara")}); tercio (izquierdo, centro o derecho en el frente y la parte posterior; delantero, medio o trasero en los laterales); vertice (${lista("vertice")}); altura ("45 a 95 cm"); direccion (${lista("direccion")}; una fila por dirección); tipo (${lista("tipo")}; una fila por tipo); magnitud (${lista("magnitud")}); medidas (las de deformación C1…C6 y el ancho L con su unidad: "C1 0.96 m, C2 0.86 m, L 1.689 m"; si la narración hace la cuenta, «C1 = 85 – 45 = 40 cm», copia el resultado: "C1 40 cm"); intercambio; previo («si» si la narración dice que el daño es previo o sin relación).
- impacto (n = el orden: 1, 2…; vehículo «ninguno»): solo si la narración dice qué vehículos u objetos entraron en contacto. participante (una fila por vehículo), objeto_fijo (la contraparte si es un objeto, la superficie o un cuerpo no identificado) y contacto (una fila por vehículo cuya cara de contacto en ese impacto dice la narración: el vehículo y la cara, p. ej. "V1 frontal"; caras: ${lista("cara")}).
- movimiento (un grupo por vehículo cuyo movimiento antes del impacto dice la narración; vehículo = ese): maniobra (${lista("maniobra")}): «reversa» si retrocedía, «se_detiene» si estaba detenido o estacionado, «circula» si avanzaba, y las demás si las dice.
- restos (n 1): longitud de la zona de restos, si la mide.
- huella (un grupo por huella; vehículo = el que la dejó o «ninguno»): tipo_huella (${lista("tipo_huella")}) y longitud.
- objeto_fijo (un grupo por objeto fijo dañado): descripcion.
- posicion (un grupo por vehículo y fase que la narración ubique; vehículo = el ubicado): fase (inicial, impacto o final) y descripcion (dónde queda, en palabras: «sobre el acotamiento derecho, a 15.89 m del punto de contacto»).

Vocabulario de los dictámenes de CESVI, con en cuántos de los ${GLOSARIO.dictamenes} dictámenes aparece cada término:
${glosarioParaPrompt()}`;

/**
 * El mensaje de la lectura. Con `rechazadas` es una relectura (R12b, ADR 0093): el Verificador de
 * citas no encontró esas citas en la narración, y se le dice al modelo para que copie literal. La
 * primera lectura no cambia (las grabadas siguen valiendo).
 */
export function mensajeEscena(narracion: string, rechazadas: readonly string[] = []): string {
  const base = `Narración del perito:\n\n${narracion}`;
  if (!rechazadas.length) return base;
  // Las citas y los números descartados viajan en la misma lista; los números llevan su prefijo (W9).
  const numeros = rechazadas.filter((c) => c.startsWith("número: ")).map((c) => c.slice(8));
  const citas = rechazadas.filter((c) => !c.startsWith("número: "));
  const partes = [base];
  if (citas.length)
    partes.push(
      `En una lectura anterior, estas citas no estaban en la narración y sus datos se descartaron. Vuelve a leer y copia cada cita literal del texto:\n${citas.map((c) => `- «${c}»`).join("\n")}`,
    );
  if (numeros.length)
    partes.push(
      `En una lectura anterior, estos números no estaban escritos en su cita y se descartaron. Vuelve a leer y, para cada dato con número, pon como cita el fragmento literal donde está escrito ese número:\n${numeros.map((n) => `- ${n}`).join("\n")}`,
    );
  return partes.join("\n\n");
}

type Id = Expediente["vehiculos"][number]["id"];
type Zona = NonNullable<Expediente["danos"]>[number]["zona"];

/**
 * Cómo se contesta una pregunta (comentario de René, 2026-10-24): cada una pide un solo dato y trae su
 * control; «No sé» va siempre aparte, como opción secundaria.
 */
export type ControlPregunta =
  | { tipo: "sino" }
  | { tipo: "opciones"; opciones: { valor: string; etiqueta: string }[] }
  | {
      tipo: "numero";
      unidad: "kg" | "m" | "km/h";
      /** El valor típico de su clase, con su fuente; al usarlo queda como supuesto. */
      tipico?: { valor: number; fuente: string };
    }
  /** Se contesta colocándolo en el mapa (paso del lugar). */
  | { tipo: "mapa" };

export interface PreguntaEscena {
  clave: string;
  texto: string;
  /** Por qué importa para reconstruir. */
  porQue: string;
  control: ControlPregunta;
  vehiculo?: Id;
  impacto?: number;
}

/** Las clases que se ofrecen al preguntar el tipo de vehículo, con la del contrato que usa cada una. */
export const CLASES_PREGUNTA: { valor: string; etiqueta: string }[] = [
  { valor: "sedan_compacto", etiqueta: "Sedán" },
  { valor: "hatchback", etiqueta: "Hatchback" },
  { valor: "suv_compacta", etiqueta: "SUV" },
  { valor: "pickup", etiqueta: "Pickup" },
  { valor: "camion_unitario", etiqueta: "Camión" },
  { valor: "motocicleta", etiqueta: "Moto" },
  { valor: "otro", etiqueta: "Otro" },
];

/** Los objetos fijos que se ofrecen cuando hay un solo vehículo (el texto va al impacto). */
export const OBJETOS_PREGUNTA: { valor: string; etiqueta: string }[] = [
  { valor: "poste", etiqueta: "Un poste" },
  { valor: "arbol", etiqueta: "Un árbol" },
  { valor: "muro", etiqueta: "Un muro o una barda" },
  { valor: "otro", etiqueta: "Otro objeto fijo" },
];
const OBJETO_TEXTO: Record<string, string> = {
  poste: "poste",
  arbol: "árbol",
  muro: "muro",
  otro: "objeto fijo",
};

/** Las caras de un vehículo que se ofrecen al preguntar la zona de contacto. */
export const CARAS_PREGUNTA: { valor: string; etiqueta: string }[] = [
  { valor: "frontal", etiqueta: "Frente" },
  { valor: "posterior", etiqueta: "Parte trasera" },
  { valor: "lateral_izquierdo", etiqueta: "Costado izquierdo" },
  { valor: "lateral_derecho", etiqueta: "Costado derecho" },
];

/**
 * La masa típica de una clase, con su fuente (`data/masas-tipicas.json`, generado de E2 y de las
 * fichas de fabricante por `data/cesvi/scripts/masas-tipicas.mjs`), o null si no hay dato.
 */
export function masaTipica(clase: string | undefined): { valor: number; fuente: string } | null {
  const m = clase
    ? (MASAS_TIPICAS.masas as Record<string, { kg: number; fuente: string }>)[clase]
    : undefined;
  return m ? { valor: m.kg, fuente: m.fuente } : null;
}

/**
 * Un dato que Croquis leyó en la narración, con la frase literal de donde sale (para marcarlo en el
 * relato: El hecho, rediseño «Laboratorio» §8). Solo entran los que tienen su cita en el texto.
 */
export interface DatoLeidoEscena {
  /** «vehiculo», «dano», «lugar» o «medida»: cómo se marca en el relato. */
  tipo: "vehiculo" | "dano" | "lugar" | "medida";
  /** El vehículo del dato («V1»…), si es de uno. */
  vehiculo: string | null;
  campo: string;
  valor: string;
  cita: string;
}

export interface EscenaNarrada {
  expediente: Expediente;
  /**
   * Dónde nombra el relato a cada vehículo y, si su clase salió del vocabulario mexicano sin ser
   * exacta, cuál se supuso (W2 del plan v4). Las escenas guardadas antes no lo traen.
   */
  menciones?: MencionLeida[];
  /** Lo que Croquis leyó, con sus citas (opcional: las escenas guardadas antes no lo traen). */
  lectura?: DatoLeidoEscena[];
  posiciones: PosicionDescrita[];
  conteos: Conteos;
  /** Errores del esquema o del validador semántico (vacío si la escena es válida). */
  problemas: string[];
  /** Lo que más cambia la reconstrucción y la narración no dice, en ese orden. Todas admiten «No sé». */
  preguntas: PreguntaEscena[];
  /** Lo que Croquis tiene que decir del caso antes de seguir («todavía no reconstruye volcaduras»). */
  aviso?: string;
}

/**
 * La zona dañada de un vehículo si es una sola cara (sin contar los daños previos): la cara, y el
 * tercio y el vértice solo si todos sus daños coinciden. null si no tiene daños o si están en más
 * de una cara.
 */
function zonaUnica(e: Expediente, v: Id): Zona | null {
  const zs = (e.danos ?? []).filter((d) => d.vehiculo === v && !d.dano_previo).map((d) => d.zona);
  const unico = <T>(xs: T[]) => (new Set(xs).size === 1 ? xs[0] : undefined);
  const cara = unico(zs.map((z) => z.cara));
  if (!cara) return null;
  const tercio = unico(zs.map((z) => z.tercio));
  const vertice = unico(zs.map((z) => z.vertice));
  return { cara, ...(tercio && { tercio }), ...(vertice && { vertice }) };
}

/**
 * El de en medio de una carambola (René, 2026-11-24: el Aveo, «daños en la parte posterior y en la
 * frontal»): si sus daños están en varias caras y los otros impactos ya dicen cuáles usaron, la que
 * queda es la de este impacto. Si no queda exactamente una, null (se pregunta).
 */
function zonaQueQueda(
  e: Expediente,
  impactos: NonNullable<Expediente["impactos"]>,
  este: NonNullable<Expediente["impactos"]>[number],
  v: Id,
): Zona | null {
  const caras = new Set(
    (e.danos ?? []).filter((d) => d.vehiculo === v && !d.dano_previo).map((d) => d.zona.cara),
  );
  for (const x of impactos) {
    if (x === este) continue;
    const z = x.zonas?.find((y) => y.vehiculo === v);
    if (!z) return null;
    caras.delete(z.zona.cara);
  }
  return caras.size === 1 ? { cara: [...caras][0]! } : null;
}

/**
 * Las zonas de contacto de cada impacto, de los daños que narra el perito: un vehículo que
 * participa en un solo impacto y tiene sus daños en una sola cara (`zonaUnica`) la aporta.
 * Si tiene varias zonas o varios impactos, la asignación es ambigua y se pregunta.
 */
function conZonas(e: Expediente): { expediente: Expediente; ambiguas: [number, Id][] } {
  const impactos = e.impactos ?? [];
  const ambiguas: [number, Id][] = [];
  const nuevos = impactos.map((i) => {
    // Las que dice la narración (R4b) se quedan; las demás salen de los daños.
    const zonas: { vehiculo: Id; zona: Zona }[] = [...(i.zonas ?? [])];
    for (const v of i.vehiculos ?? []) {
      if (zonas.some((z) => z.vehiculo === v)) continue;
      const enCuantos = impactos.filter((x) => x.vehiculos?.includes(v)).length;
      const zona = enCuantos === 1 ? zonaUnica(e, v) : zonaQueQueda(e, impactos, i, v);
      if (zona) zonas.push({ vehiculo: v, zona });
      else ambiguas.push([i.orden, v]);
    }
    return zonas.length ? { ...i, zonas } : i;
  });
  return {
    expediente: nuevos.length ? { ...e, impactos: nuevos } : e,
    ambiguas,
  };
}

/**
 * Si la narración no dice qué entró en contacto, Croquis propone el impacto solo cuando no hay
 * ambigüedad: dos vehículos con sus daños en una sola cara cada uno, o un vehículo con sus daños en
 * una sola cara y un solo objeto fijo dañado. El impacto va con fuente «supuesto» y el perito
 * lo confirma; con más vehículos, zonas u objetos, se pregunta.
 */
function impactoPropuesto(e: Expediente): NonNullable<Expediente["impactos"]>[number] | null {
  const vs = e.vehiculos.map((v) => v.id);
  const objetos = e.evidencias?.objetos_fijos_danados ?? [];
  if (vs.length === 2 && vs.every((v) => zonaUnica(e, v))) {
    return {
      orden: 1,
      vehiculos: vs,
      zonas: vs.map((v) => ({ vehiculo: v, zona: zonaUnica(e, v)! })),
      fuente: "supuesto",
    };
  }
  if (vs.length === 1 && zonaUnica(e, vs[0]!) && objetos.length === 1) {
    return {
      orden: 1,
      vehiculos: vs,
      objeto_fijo: objetos[0]!.slice(0, 120),
      zonas: [{ vehiculo: vs[0]!, zona: zonaUnica(e, vs[0]!)! }],
      fuente: "supuesto",
    };
  }
  return null;
}

const enPalabras = (z: Zona) =>
  [z.cara.replace("_", " "), z.tercio, z.vertice?.replace("_", " ")].filter(Boolean).join(" ");

export function escenaDeNarracion(s: SalidaCorpus, narracion: string): EscenaNarrada {
  // El vocabulario mexicano le da a cada vehículo su mención y, si falta, su clase (O5).
  const v = conVocabulario(s, narracion);
  const leida = escenaDeConversion(expedienteDeSalida(v.salida, narracion, "perito"), narracion);
  return {
    ...leida,
    posiciones: conSalidaNarrada(leida.posiciones, narracion),
    lectura: lecturaDeNarracion(v.salida, narracion),
    menciones: v.menciones,
  };
}

/** «Proyectada hacia atrás», «fue lanzado hacia atrás»: el vehículo salió del choque para atrás. */
const HACIA_ATRAS =
  /\b(?:proyectad[oa]s?|lanzad[oa]s?|impulsad[oa]s?|desplazad[oa]s?|empujad[oa]s?|regres[oó]|sali[oó])\s+(?:\w+\s+){0,2}hacia\s+atr[aá]s\b/i;

/**
 * El reposo, con la dirección de salida que la narración dice en la misma oración y la lectura dejó
 * fuera de su descripción (René, 2026-11-28, caso 5: «La motocicleta fue proyectada hacia atrás y quedó
 * tendida … a 9 m del punto de impacto»; sin el «hacia atrás», Croquis la ponía 9 m adelante y la
 * reconstrucción no cuadraba).
 */
export function conSalidaNarrada(
  posiciones: readonly PosicionDescrita[],
  narracion: string,
): PosicionDescrita[] {
  const oraciones = narracion.split(/(?<=[.;])\s+/);
  return posiciones.map((p) => {
    if (p.fase !== "final" || /atr[aá]s/i.test(p.descripcion) || !p.cita?.texto) return p;
    const clave = p.cita.texto.slice(0, 40);
    const oracion = oraciones.find((o) => o.includes(clave));
    if (!oracion || !HACIA_ATRAS.test(oracion)) return p;
    return { ...p, descripcion: `${p.descripcion}, proyectado hacia atrás` };
  });
}

const CAMPOS_DE_DANO = new Set([
  "cara",
  "tercio",
  "vertice",
  "zona",
  "zona_contacto",
  "acentuacion",
  "direccion_fuerza",
  "direccion",
  "tipo",
  "tipos",
]);

/** El tipo de marca de un dato por su sección y su campo. */
export function tipoDeDato(seccion: string, campo: string): DatoLeidoEscena["tipo"] {
  if (seccion === "dano" || CAMPOS_DE_DANO.has(campo)) return "dano";
  if (seccion === "vehiculo") return "vehiculo";
  if (/longitud|metros|distancia|altura|ancho|masa|velocidad/.test(campo)) return "medida";
  return "lugar";
}

/** Los datos de la salida de Claude cuya cita está literal en la narración (sin repetir citas). */
export function lecturaDeNarracion(s: SalidaCorpus, narracion: string): DatoLeidoEscena[] {
  const vistas = new Set<string>();
  const out: DatoLeidoEscena[] = [];
  for (const d of s.datos) {
    const cita = d.cita?.trim();
    if (!cita || !narracion.includes(cita) || vistas.has(`${d.campo}|${cita}`)) continue;
    vistas.add(`${d.campo}|${cita}`);
    out.push({
      tipo: tipoDeDato(d.seccion, d.campo),
      vehiculo: d.vehiculo === "ninguno" ? null : d.vehiculo,
      campo: d.campo,
      valor: d.valor,
      cita,
    });
  }
  return out;
}

/** Los datos de una lectura del hecho (la descripción de un caso de CESVI, ADR 0055), con su cita. */
export function lecturaDeHecho(
  l: {
    modalidad: { valor: string; cita: string } | null;
    vehiculos: Record<string, Record<string, unknown>>;
    restos: { valor: string; cita: string }[];
    huellas: { valor: string; cita: string }[];
    via: { valor: string; cita: string }[];
  },
  narracion: string,
): DatoLeidoEscena[] {
  const out: DatoLeidoEscena[] = [];
  const poner = (
    tipo: DatoLeidoEscena["tipo"],
    vehiculo: string | null,
    campo: string,
    d: unknown,
  ) => {
    const x = d as { valor?: string; cita?: string } | null;
    if (!x?.cita || !narracion.includes(x.cita)) return;
    out.push({ tipo, vehiculo, campo, valor: String(x.valor ?? ""), cita: x.cita });
  };
  poner("lugar", null, "modalidad", l.modalidad);
  for (const [letra, v] of Object.entries(l.vehiculos)) {
    const id = `V${letra.charCodeAt(0) - 64}`;
    for (const [campo, d] of Object.entries(v)) {
      // Las maniobras no se marcan (el relato las cuenta; el diseño no las resalta).
      if (Array.isArray(d)) continue;
      const lugar = campo === "sentido" || campo === "carril" || campo === "posicion_final";
      poner(lugar ? "lugar" : tipoDeDato("vehiculo", campo), id, campo, d);
    }
  }
  for (const d of l.restos) poner("lugar", null, "restos", d);
  for (const d of l.huellas) poner("lugar", null, "huella", d);
  for (const d of l.via) poner("lugar", null, "via", d);
  return out;
}

/**
 * La escena de un expediente ya convertido (la narración del perito o un dictamen importado, R5):
 * las zonas de contacto, el impacto que se puede suponer y lo que más cambia la reconstrucción y el
 * texto no dice. Con el texto (`narracion`), en una carambola pregunta el orden de los impactos si
 * el texto no lo dice (T6.3).
 */
export function escenaDeConversion(c: Conversion, narracion?: string): EscenaNarrada {
  // La velocidad que dice o describe la narración (ronda 4), leída sin el modelo y con su cita.
  let narrado = narracion ? conVelocidadesNarradas(c.expediente, narracion) : c.expediente;
  // La masa del modelo leído (René, 2026-11-20): la de su ficha o la típica de su clase, como supuesto
  // declarado. Solo se pregunta la de un vehículo sin modelo.
  // La clase que la lectura no dio, por su modelo (René, 2026-11-24), antes de su masa típica.
  // Un ciclista que la lectura dejó como vehículo sin marca ni modelo (revisión de la cadena,
  // 2026-11-24: en el 3D salía como un auto pegado a la camioneta): es una bicicleta si sus propias
  // citas (maniobra, daños) hablan de un ciclista, aunque el vocabulario le haya dado otra clase; o,
  // si nada lo cita, si es el único sin nada y la narración habla de un ciclista.
  if (narracion && /\b(?:ciclista|bicicleta)\b/i.test(narracion)) {
    const citas = (id: string) =>
      [
        ...(
          (narrado.versiones ?? []).flatMap((v) => v.maniobras ?? []) as {
            vehiculo: string;
            cita?: { texto?: string };
          }[]
        )
          .filter((m) => m.vehiculo === id)
          .map((m) => m.cita?.texto ?? ""),
        ...(narrado.danos ?? []).filter((d) => d.vehiculo === id).map((d) => d.cita?.texto ?? ""),
      ].join(" ");
    const sinModelo = narrado.vehiculos.filter((v) => !v.modelo?.valor && !v.marca?.valor);
    const citado = sinModelo.filter((v) => /\b(?:ciclista|bicicleta)\b/i.test(citas(v.id)));
    const elegidos = citado.length
      ? citado
      : sinModelo.filter((v) => !v.clase).length === 1
        ? sinModelo.filter((v) => !v.clase)
        : [];
    if (elegidos.length)
      narrado = {
        ...narrado,
        vehiculos: narrado.vehiculos.map((v) =>
          elegidos.includes(v) ? { ...v, clase: "bicicleta" } : v,
        ),
      };
  }
  narrado = conMasasDelModelo(conClasesDelModelo(narrado), masaTipica);
  // Una subida o una bajada narradas (ronda 4): la reconstrucción usa el relieve real del lugar, no
  // una pendiente supuesta. Sobre un puente no: el relieve es el del suelo de abajo.
  const cond = narrado.caso.condiciones;
  if (cond?.pendiente && !cond.estructura && !usaRelieve(narrado))
    narrado = usarRelieve(narrado, true);
  const leido = conZonas(narrado);
  const preguntas: PreguntaEscena[] = [];
  // Una volcadura sin choque contra nada (René, 2026-11-28): no se supone un impacto ni se pregunta
  // contra qué chocó; se dice que Croquis todavía no la reconstruye.
  const vuelco = narraVolcaduraSinChoque(leido.expediente, narracion);
  const propuesto =
    vuelco || leido.expediente.impactos?.length ? null : impactoPropuesto(leido.expediente);
  const expediente = vuelco
    ? comoVolcaduraSinChoque(leido.expediente)
    : propuesto
      ? { ...leido.expediente, impactos: [propuesto] }
      : leido.expediente;
  const { ambiguas } = leido;
  if (propuesto) {
    const partes = propuesto.zonas!.map((z) => `${z.vehiculo} en su ${enPalabras(z.zona)}`);
    preguntas.push({
      clave: "impacto-propuesto",
      texto: `La narración no dice qué entró en contacto. Por los daños, Croquis supone un impacto entre ${partes.join(" y ")}${propuesto.objeto_fijo ? ` contra ${propuesto.objeto_fijo}` : ""}. ¿Es correcto?`,
      porQue:
        "Sin los impactos no hay reconstrucción; este es un supuesto hasta que el perito lo confirme.",
      control: { tipo: "sino" },
      impacto: 1,
    });
  }
  // Si no hay impactos (o el perito dice que el supuesto no es correcto): cuáles chocaron primero;
  // con un solo vehículo, contra qué.
  const ids = expediente.vehiculos.map((v) => v.id);
  const pares = ids.flatMap((a, i) => ids.slice(i + 1).map((b) => [a, b] as const));
  if (!vuelco)
    preguntas.push(
      ids.length === 1
        ? {
            clave: "impactos",
            texto: `¿Contra qué chocó ${ids[0]}?`,
            porQue: "Sin los impactos no hay reconstrucción.",
            control: {
              tipo: "opciones",
              opciones: OBJETOS_PREGUNTA.map((o) => ({
                valor: `${ids[0]}|objeto:${o.valor}`,
                etiqueta: o.etiqueta,
              })),
            },
          }
        : {
            clave: "impactos",
            texto: "¿Qué vehículos chocaron primero?",
            porQue: "Sin los impactos no hay reconstrucción.",
            control: {
              tipo: "opciones",
              opciones: [
                ...pares.map(([a, b]) => ({ valor: `${a}|${b}`, etiqueta: `${a} y ${b}` })),
                ...ids.map((v) => ({
                  valor: `${v}|objeto:otro`,
                  etiqueta: `${v} contra un objeto fijo`,
                })),
              ],
            },
          },
    );
  // Carambola (T6.3): si el texto no dice en qué orden ocurrieron los impactos, el orden en que
  // quedaron al leerlos es un supuesto de Croquis; el perito lo declara. La primera opción es ese.
  const ordenes = ordenesPosibles(expediente);
  if (ordenes.length && narracion !== undefined && !ordenNarrado(narracion)) {
    preguntas.push({
      clave: CLAVE_ORDEN_IMPACTOS,
      texto: "La narración no dice en qué orden ocurrieron los impactos. ¿Cuál fue?",
      porQue:
        "El primer impacto es el origen de la reconstrucción, y el orden decide qué vehículo empuja a cuál.",
      control: {
        tipo: "opciones",
        opciones: ordenes.map((s) => ({ valor: s.join(","), etiqueta: textoOrden(expediente, s) })),
      },
    });
  }
  for (const [orden, v] of ambiguas) {
    // En una carambola cada choque lleva su zona (René, 2026-11-24: la pregunta se leía como «¿dónde
    // quedaron los daños?» y parecía que solo dejaba una cara para el de en medio).
    const imp = (expediente.impactos ?? []).find((x) => x.orden === orden);
    const contra = (imp?.vehiculos ?? []).filter((x) => x !== v);
    const varios = (expediente.impactos ?? []).filter((x) => x.vehiculos?.includes(v)).length > 1;
    preguntas.push({
      clave: `zona-${orden}-${v}`,
      texto: contra.length
        ? `En el choque de ${v} contra ${contra.join(" y ")}, ¿con qué parte golpeó ${v}?`
        : `¿Con qué zona entró en contacto ${v} en el impacto ${orden}?`,
      porQue: varios
        ? `${v} chocó más de una vez: aquí va solo la parte de este choque; la de cada otro choque va en su propia pregunta. La zona de contacto fija la dirección de la fuerza.`
        : "La zona de contacto fija la dirección de la fuerza en el impacto.",
      control: { tipo: "opciones", opciones: CARAS_PREGUNTA },
      vehiculo: v,
      impacto: orden,
    });
  }
  // La velocidad que la narración no dice (ronda 4): es lo que más cambia la reconstrucción cuando
  // la evidencia no la fija. «No sé» deja la típica de la vía como supuesto, con su rango.
  const detenidos = new Set(
    (expediente.versiones ?? [])
      .find((x) => x.tipo === "evidencia")
      ?.maniobras?.filter((m) => m.tipo === "se_detiene")
      .map((m) => m.vehiculo) ?? [],
  );
  for (const v of expediente.vehiculos) {
    if (v.velocidad_narrada || detenidos.has(v.id)) continue;
    preguntas.push({
      clave: `velocidad-${v.id}`,
      texto: `¿A qué velocidad venía ${v.id} antes del impacto?`,
      porQue:
        "Si la evidencia no fija la velocidad, la reconstrucción usa la que des, como supuesto con su rango. Con «No sé», la típica de la vía.",
      control: { tipo: "numero", unidad: "km/h" },
      vehiculo: v.id,
    });
  }
  for (const v of expediente.vehiculos) {
    // Un solo dato por pregunta: primero la clase (si falta) y luego la masa, aparte.
    if (!v.clase) {
      preguntas.push({
        clave: `clase-${v.id}`,
        texto: `¿Qué tipo de vehículo es ${v.id}?`,
        porQue: "La clase da sus medidas y su masa típica, y la rigidez de su carrocería.",
        control: { tipo: "opciones", opciones: CLASES_PREGUNTA },
        vehiculo: v.id,
      });
    }
    if (!v.masa) {
      const tipico = masaTipica(v.clase);
      preguntas.push({
        clave: `masa-${v.id}`,
        texto: `¿Cuál es la masa de ${v.id}?`,
        porQue: "La masa reparte la cantidad de movimiento y cambia las velocidades.",
        control: { tipo: "numero", unidad: "kg", ...(tipico ? { tipico } : {}) },
        vehiculo: v.id,
      });
    }
  }
  if (!expediente.evidencias?.restos?.longitud) {
    preguntas.push({
      clave: "restos",
      texto: "¿Qué longitud tiene la zona de restos?",
      porQue: "Los restos fijan el desplazamiento después del impacto.",
      control: { tipo: "numero", unidad: "m" },
    });
  }
  for (const v of expediente.vehiculos) {
    if (!c.posiciones.some((p) => p.vehiculo === v.id && p.fase === "final")) {
      preguntas.push({
        clave: `final-${v.id}`,
        texto: `¿Dónde quedó ${v.id} al final?`,
        porQue: "La posición final es evidencia para la inversión de velocidades.",
        control: { tipo: "mapa" },
        vehiculo: v.id,
      });
    }
  }
  return {
    expediente,
    posiciones: c.posiciones,
    conteos: c.conteos,
    problemas: problemasExpediente(expediente),
    preguntas,
    ...(vuelco ? { aviso: AVISO_VOLCADURA } : {}),
  };
}

export { problemasExpediente } from "./corpus";
export type { Expediente, PosicionDescrita, SalidaCorpus } from "./corpus";

// --- Lo que corrige el perito -------------------------------------------------------------------

type Fase = "inicial" | "impacto" | "final";

/**
 * Coloca un vehículo en una fase sobre el mapa (fuente «perito»): reemplaza su posición anterior en
 * esa fase dentro de la versión de la evidencia, que se crea si no existe.
 */
export function conPosicion(
  e: Expediente,
  p: {
    vehiculo: Id;
    fase: Fase;
    punto: { lat: number; lon: number };
    rumbo: number;
    /**
     * «supuesto»: en una pose de impacto, la que propone Croquis y el perito todavía no acepta (se
     * ve como fantasma); en una final, un reposo que el reporte no da y el perito supone (ADR 0091).
     */
    fuente?: "perito" | "supuesto";
  },
): Expediente {
  const versiones = [...(e.versiones ?? [])];
  let i = versiones.findIndex((v) => v.tipo === "evidencia");
  if (i < 0) {
    versiones.unshift({ tipo: "evidencia" });
    i = 0;
  }
  const v = versiones[i]!;
  const rumbo = ((p.rumbo % 360) + 360) % 360;
  const previa = (v.posiciones ?? []).find((x) => x.vehiculo === p.vehiculo && x.fase === p.fase);
  // Mover un reposo supuesto no lo vuelve dato: sigue siendo supuesto hasta que el perito lo diga.
  const fuente =
    p.fuente ?? (p.fase === "final" && previa?.fuente === "supuesto" ? "supuesto" : "perito");
  versiones[i] = {
    ...v,
    posiciones: [
      ...(v.posiciones ?? []).filter((x) => !(x.vehiculo === p.vehiculo && x.fase === p.fase)),
      { vehiculo: p.vehiculo, fase: p.fase, punto: p.punto, rumbo, fuente },
    ],
  };
  return { ...e, versiones };
}

/**
 * Marca (o desmarca) el reposo de un vehículo como supuesto: el reporte no lo da y el perito lo
 * supone. En la inversión pesa menos que lo medido (ADR 0091).
 */
export function conReposoSupuesto(e: Expediente, vehiculo: Id, supuesto: boolean): Expediente {
  return {
    ...e,
    versiones: (e.versiones ?? []).map((v) =>
      v.tipo !== "evidencia"
        ? v
        : {
            ...v,
            posiciones: (v.posiciones ?? []).map((p) =>
              p.vehiculo === vehiculo && p.fase === "final"
                ? { ...p, fuente: supuesto ? "supuesto" : "perito" }
                : p,
            ),
          },
    ),
  };
}

/** ¿El reposo de este vehículo está marcado como supuesto? */
export function reposoSupuesto(e: Expediente, vehiculo: Id): boolean {
  return (e.versiones ?? []).some(
    (v) =>
      v.tipo === "evidencia" &&
      (v.posiciones ?? []).some(
        (p) => p.vehiculo === vehiculo && p.fase === "final" && p.fuente === "supuesto",
      ),
  );
}

/** La masa que da el perito (kg). */
export function conMasa(e: Expediente, vehiculo: Id, kg: number): Expediente {
  return {
    ...e,
    vehiculos: e.vehiculos.map((v) =>
      v.id === vehiculo ? { ...v, masa: { valor: kg, unidad: "kg", fuente: "perito" } } : v,
    ),
  };
}

/** La longitud de la zona de restos que mide el perito (m). */
export function conRestos(e: Expediente, m: number): Expediente {
  const ev = e.evidencias ?? {};
  return {
    ...e,
    evidencias: {
      ...ev,
      restos: { ...ev.restos, longitud: { valor: m, unidad: "m", fuente: "perito" } },
    },
  };
}

/**
 * Una huella de frenado que mide el perito en el mapa (V2): reemplaza la de ese vehículo si ya la
 * había medido él; las del reporte se quedan.
 */
export function conHuella(e: Expediente, vehiculo: Id, m: number): Expediente {
  const ev = e.evidencias ?? {};
  const otras = (ev.huellas ?? []).filter(
    (h) => !(h.vehiculo === vehiculo && h.tipo === "frenado" && h.longitud?.fuente === "perito"),
  );
  return {
    ...e,
    evidencias: {
      ...ev,
      huellas: [
        ...otras,
        { tipo: "frenado", vehiculo, longitud: { valor: m, unidad: "m", fuente: "perito" } },
      ],
    },
  };
}

/** El perito confirma un impacto que Croquis supuso: deja de ser supuesto. */
/**
 * Si una pregunta sigue pendiente con lo que ya tiene el expediente: las contestadas se ocultan. La
 * masa típica cuenta como contestada (queda como supuesto) y la masa se vuelve a preguntar si se
 * elige otra clase.
 */
export function preguntaPendiente(
  p: PreguntaEscena,
  e: Expediente,
  finales: readonly { vehiculo: Id }[],
): boolean {
  const vehiculo = e.vehiculos.find((v) => v.id === p.vehiculo);
  if (p.clave === "impacto-propuesto")
    return e.impactos?.some((i) => i.fuente === "supuesto") ?? false;
  if (p.clave === "impactos") return !e.impactos?.length;
  // El orden de una carambola: mientras siga habiendo más de un impacto entre vehículos. Al
  // contestarla, quien lleva la lista de preguntas la quita (`sinPregunta`).
  if (p.clave === CLAVE_ORDEN_IMPACTOS) return esCarambola(e);
  if (p.clave.startsWith("zona-"))
    return !e.impactos
      ?.find((i) => i.orden === p.impacto)
      ?.zonas?.some((z) => z.vehiculo === p.vehiculo);
  if (p.clave.startsWith("clase-")) return !vehiculo?.clase;
  if (p.clave.startsWith("masa-")) return !vehiculo?.masa;
  if (p.clave.startsWith("velocidad-")) return !vehiculo?.velocidad_narrada;
  if (p.clave === "restos") return !e.evidencias?.restos?.longitud;
  if (p.clave.startsWith("final-")) return !finales.some((x) => x.vehiculo === p.vehiculo);
  // La que agrega el Preguntador cuando la física no cuadra (R12b): hasta que haya huellas de frenado.
  if (p.clave.startsWith("huella-"))
    return !e.evidencias?.huellas?.some((h) => h.vehiculo === p.vehiculo && h.tipo === "frenado");
  return true;
}

/** La clase que contesta el perito (`otro` no cambia la clase: se pregunta la masa sin típica). */
export function conClase(e: Expediente, vehiculo: Id, clase: string): Expediente {
  if (clase === "otro") return e;
  return {
    ...e,
    vehiculos: e.vehiculos.map((v) =>
      v.id === vehiculo ? { ...v, clase: clase as NonNullable<typeof v.clase> } : v,
    ),
  };
}

/** La masa típica de su clase, marcada como supuesto (null si su clase no tiene dato). */
export function conMasaTipica(e: Expediente, vehiculo: Id): Expediente | null {
  const t = masaTipica(e.vehiculos.find((v) => v.id === vehiculo)?.clase);
  if (!t) return null;
  return {
    ...e,
    vehiculos: e.vehiculos.map((v) =>
      v.id === vehiculo ? { ...v, masa: { valor: t.valor, unidad: "kg", fuente: "supuesto" } } : v,
    ),
  };
}

/** La zona de contacto de un vehículo en un impacto, la cara que elige el perito. */
export function conZonaImpacto(
  e: Expediente,
  orden: number,
  vehiculo: Id,
  cara: string,
): Expediente {
  return {
    ...e,
    impactos: e.impactos?.map((i) =>
      i.orden === orden
        ? {
            ...i,
            zonas: [
              ...(i.zonas ?? []).filter((z) => z.vehiculo !== vehiculo),
              { vehiculo, zona: { cara: cara as Zona["cara"] } },
            ],
          }
        : i,
    ),
  };
}

/**
 * El primer impacto que contesta el perito: dos vehículos (`A|B`) o uno contra un objeto fijo
 * (`A|objeto:poste`).
 */
export function conPrimerImpacto(e: Expediente, valor: string): Expediente {
  const [a, b] = valor.split("|") as [Id, string];
  const impacto = b.startsWith("objeto:")
    ? {
        orden: 1,
        vehiculos: [a],
        objeto_fijo: OBJETO_TEXTO[b.slice(7)] ?? "objeto fijo",
        fuente: "perito" as const,
      }
    : { orden: 1, vehiculos: [a, b], fuente: "perito" as const };
  return { ...e, impactos: [impacto] };
}

/** «No es correcto» al impacto que supuso Croquis: se quita y se pregunta cuáles chocaron. */
export function sinImpactoSupuesto(e: Expediente): Expediente {
  return { ...e, impactos: (e.impactos ?? []).filter((i) => i.fuente !== "supuesto") };
}

export function confirmarImpacto(e: Expediente, orden: number): Expediente {
  return {
    ...e,
    impactos: e.impactos?.map((i) =>
      i.orden === orden && i.fuente === "supuesto" ? { ...i, fuente: "perito" } : i,
    ),
  };
}
