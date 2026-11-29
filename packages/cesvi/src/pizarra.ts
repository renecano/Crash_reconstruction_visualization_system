/**
 * R12b (PLAN-CESVI, ADR 0093): agentes especialistas con pizarra.
 *
 * La pizarra es el expediente y lo que los agentes escriben sobre él. Cada agente dice si tiene algo
 * que hacer con lo que hay en la pizarra (`quiere`) y, si le toca, actúa (`actua`). El coordinador
 * elige, en cada paso, al primero de `ORDEN_AGENTES` que quiere actuar, y lleva la bitácora de
 * mensajes. No es una cadena fija: el Verificador de citas puede rechazar datos y pedirle al Lector
 * que relea, y el Físico puede pedirle evidencia al Preguntador cuando la física no cuadra.
 *
 * La IA solo entra por el Lector (`ctx.leer`, la API de Claude o una respuesta grabada), y solo
 * traduce la narración a filas con su cita. Los números físicos los calcula el Físico (el solver)
 * y el Verificador CESVI (las fórmulas de CESVI). Todo es determinista: el mismo caso con las mismas
 * respuestas da la misma pizarra y la misma bitácora.
 */
import { conVocabulario } from "./relato";
import { agrupar, expedienteDeSalida, type Conversion, type SalidaCorpus } from "./corpus";
import { comparar, type ComparacionDictamen, type Conclusiones } from "./dictamenes-r4";
import {
  conSalidaNarrada,
  escenaDeConversion,
  lecturaDeNarracion,
  type EscenaNarrada,
  type PreguntaEscena,
} from "./escena-narracion";
import { ubicarCita } from "./hecho-lectura";
import type { Reconstruccion } from "./reconstruccion";
import { supuestosDeclarados, supuestosEnUnaLinea } from "./supuestos";
import type { PasoVelocidad } from "./formulas";
import { verificacionCesvi, type VerificacionVehiculo } from "./verificacion";
import { kmhConUnidad, velocidad } from "./formato";

type Expediente = Conversion["expediente"];
type Id = Expediente["vehiculos"][number]["id"];

export const ORDEN_AGENTES = [
  "lector",
  "verificador_citas",
  "validador",
  "preguntador",
  "fisico",
  "verificador_cesvi",
  "comparador",
  "redactor",
] as const;
export type NombreAgente = (typeof ORDEN_AGENTES)[number] | "coordinador" | "perito";

export const NOMBRE_AGENTE: Record<NombreAgente, string> = {
  lector: "Lector IA",
  verificador_citas: "Verificador de citas",
  validador: "Validador",
  preguntador: "Preguntador",
  fisico: "Físico",
  verificador_cesvi: "Verificador CESVI",
  comparador: "Comparador",
  redactor: "Redactor",
  coordinador: "Coordinador",
  perito: "Perito",
};

/** Cuántas veces puede pedir el Verificador de citas que se relea la narración. */
export const MAX_RELECTURAS = 1;
/** Tope de pasos del coordinador (cada paso, un agente). */
export const MAX_PASOS = 40;
/**
 * Banderas del solver con las que el Físico le pide evidencia al Preguntador: las que el perito
 * puede contestar con un dato del lugar (la posición final o las huellas de frenado).
 */
const BANDERAS_DE_EVIDENCIA = new Set([
  "reposo_inalcanzable",
  "reposo_supuesto_vs_dano",
  "velocidad_vs_evidencia",
]);

/**
 * Cada bandera, en palabras: la bitácora entra al dictamen que firma el perito y no lleva
 * identificadores internos (auditoría del 2026-11-15, I2).
 */
const MOTIVO_BANDERA: Record<string, string> = {
  reposo_inalcanzable: "ninguna velocidad lleva al vehículo a la posición final dada",
  reposo_supuesto_vs_dano:
    "la posición final supuesta queda lejos de la que deja la reconstrucción más cercana al daño medido",
  velocidad_vs_evidencia: "la velocidad declarada no cuadra con la evidencia física",
};

export interface MensajeBitacora {
  /** Orden en la bitácora, desde 1. */
  n: number;
  de: NombreAgente;
  /** A quién va: otro agente o la pizarra (lo que escribe para todos). */
  para: NombreAgente | "pizarra";
  tipo: "escribe" | "pide" | "rechaza" | "avisa";
  texto: string;
}

export interface Pizarra {
  narracion: string | null;
  /** Las conclusiones de CESVI, si el caso trae su reporte (las usa el Comparador). */
  conclusiones: Conclusiones | null;
  /** Las lecturas del Lector, en orden; la verificada es `conversion`. */
  lecturas: SalidaCorpus[];
  verificadas: number;
  relecturas: number;
  /** El Verificador de citas le pidió al Lector que relea, con las citas que no encontró. */
  pedidoRelectura: { rechazadas: string[]; atendido: boolean } | null;
  lecturaFallida: boolean;
  conversion: Conversion | null;
  /** La lectura de donde salió `conversion` (sus citas van a `escena.lectura`). */
  salidaElegida?: SalidaCorpus | null;
  /** La misma lectura elegida, tal como la dio el modelo (sin el vocabulario): de ella salen las menciones. */
  lecturaCruda?: SalidaCorpus | null;
  escena: EscenaNarrada | null;
  expediente: Expediente | null;
  preguntas: PreguntaEscena[];
  preguntasPublicadas: boolean;
  /** El perito pidió reconstruir (en la app el Físico no corre solo: tarda segundos). */
  pideReconstruir: boolean;
  reconstruccion: Reconstruccion | null;
  reconstruidoDe: Expediente | null;
  /** El Físico le pidió evidencia al Preguntador, con las banderas del solver. */
  pedidoEvidencia: {
    banderas: { codigo: string; vehiculo: Id | null }[];
    atendido: boolean;
  } | null;
  verificacion: VerificacionVehiculo[] | null;
  verificadoDe: Expediente | null;
  comparacion: ComparacionDictamen | null;
  comparadoDe: Expediente | null;
  pideDictamen: boolean;
  dictamen: boolean;
  bitacora: MensajeBitacora[];
}

/** Lo que los agentes usan de afuera: el modelo (solo el Lector) y el solver (solo el Físico). */
export interface ContextoPizarra {
  /** Lee la narración a filas con su cita; con `rechazadas`, relee avisando qué no se encontró. null si no hay lectura. */
  leer: (narracion: string, rechazadas?: readonly string[]) => Promise<SalidaCorpus | null>;
  /** Reconstruye el expediente con el solver. Sin él, el Físico no actúa. */
  reconstruir?: (e: Expediente) => Promise<Reconstruccion>;
  /** El Físico reconstruye en cuanto hay escena, sin esperar al perito (las evaluaciones). */
  fisicoAutomatico?: boolean;
}

export function pizarraNueva(
  narracion: string | null,
  o: { conclusiones?: Conclusiones | null; expediente?: Expediente | null } = {},
): Pizarra {
  return {
    narracion,
    conclusiones: o.conclusiones ?? null,
    lecturas: [],
    verificadas: 0,
    relecturas: 0,
    pedidoRelectura: null,
    lecturaFallida: false,
    conversion: null,
    escena: null,
    expediente: o.expediente ?? null,
    preguntas: [],
    preguntasPublicadas: false,
    pideReconstruir: false,
    reconstruccion: null,
    reconstruidoDe: null,
    pedidoEvidencia: null,
    verificacion: null,
    verificadoDe: null,
    comparacion: null,
    comparadoDe: null,
    pideDictamen: false,
    dictamen: false,
    bitacora: [],
  };
}

interface Agente {
  nombre: (typeof ORDEN_AGENTES)[number];
  quiere: (p: Pizarra, ctx: ContextoPizarra) => boolean;
  actua: (p: Pizarra, ctx: ContextoPizarra, decir: Decir) => Pizarra | Promise<Pizarra>;
}
type Decir = (para: MensajeBitacora["para"], tipo: MensajeBitacora["tipo"], texto: string) => void;

const pendienteRelectura = (p: Pizarra) =>
  Boolean(p.pedidoRelectura && !p.pedidoRelectura.atendido);
// Un paso del método de CESVI: dos decimales.
const kmh = (x: number) => kmhConUnidad(x, "metodo");
const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

/** Las citas de una lectura que no están en la narración, en el orden en que vienen. */
export function citasRechazadas(s: SalidaCorpus, narracion: string): string[] {
  const out: string[] = [];
  for (const g of agrupar(s.datos).grupos)
    for (const c of g.citas) if (!ubicarCita(narracion, c) && !out.includes(c)) out.push(c);
  return out;
}

const rechazos = (c: Conversion) => c.conteos.citas_fuera + c.conteos.numeros_fuera;
/** Los datos que pasaron la revisión: citas encontradas y números escritos en su cita. */
const verificados = (c: Conversion) =>
  c.conteos.citas - c.conteos.citas_fuera + (c.conteos.numeros - c.conteos.numeros_fuera);

/** El prefijo con que un número descartado viaja junto a las citas rechazadas (W9). */
export const PREFIJO_NUMERO = "número: ";

/**
 * Lo que se le dice al Lector al pedir que relea (W9, T6.5): las citas que no están en la narración
 * y los números que no están escritos en su cita. Antes solo iban las citas, y si lo rechazado eran
 * números la relectura era la misma petición que la primera lectura.
 */
export function rechazosParaReleer(s: SalidaCorpus, narracion: string, conv: Conversion): string[] {
  const out = citasRechazadas(s, narracion);
  for (const n of conv.numerosFuera ?? []) {
    const texto = `${PREFIJO_NUMERO}${n.numero}${n.cita ? ` (no está escrito en «${n.cita}»)` : ""}`;
    if (!out.includes(texto)) out.push(texto);
  }
  return out;
}

const lector: Agente = {
  nombre: "lector",
  quiere: (p) =>
    Boolean(p.narracion) &&
    // La primera lectura, solo si la escena no viene ya leída (un caso de ejemplo, guardado o
    // importado); una relectura, si el Verificador la pidió.
    ((p.lecturas.length === 0 && !p.lecturaFallida && !p.escena) || pendienteRelectura(p)),
  async actua(p, ctx, decir) {
    const relee = pendienteRelectura(p);
    const s = await ctx.leer(p.narracion!, relee ? p.pedidoRelectura!.rechazadas : undefined);
    if (relee) {
      const pedido = { ...p.pedidoRelectura!, atendido: true };
      if (!s) {
        decir(
          "verificador_citas",
          "avisa",
          "No hay relectura: se sigue con los datos ya verificados.",
        );
        return { ...p, pedidoRelectura: pedido };
      }
      decir(
        "pizarra",
        "escribe",
        `Relectura: ${plural(s.datos.length, "fila", "filas")} con su cita.`,
      );
      return { ...p, pedidoRelectura: pedido, lecturas: [...p.lecturas, s] };
    }
    if (!s) {
      decir("pizarra", "avisa", "No se pudo leer la narración: el perito llena la escena a mano.");
      return { ...p, lecturaFallida: true };
    }
    decir("pizarra", "escribe", `Lectura: ${plural(s.datos.length, "fila", "filas")} con su cita.`);
    return { ...p, lecturas: [...p.lecturas, s] };
  },
};

const verificadorCitas: Agente = {
  nombre: "verificador_citas",
  quiere: (p) => p.lecturas.length > p.verificadas,
  actua(p, _ctx, decir) {
    // El vocabulario mexicano le da a cada vehículo su mención y, si falta, su clase (W2, O5).
    const s = conVocabulario(p.lecturas.at(-1)!, p.narracion!).salida;
    const conv = expedienteDeSalida(s, p.narracion!, "perito");
    const k = conv.conteos;
    decir(
      "pizarra",
      "escribe",
      `Citas encontradas en la narración: ${k.citas - k.citas_fuera} de ${k.citas}; números con su cita: ${k.numeros - k.numeros_fuera} de ${k.numeros}. Lo que no está en el texto se descarta.`,
    );
    let conversion = conv;
    if (p.conversion) {
      // La relectura: se queda con ella si rechaza menos datos **y** no trae menos datos verificados
      // (W9: una relectura que rechaza menos porque trae menos datos, por ejemplo sin las caras de
      // contacto, era peor). En cualquier otro caso, la primera.
      if (rechazos(conv) < rechazos(p.conversion) && verificados(conv) >= verificados(p.conversion))
        decir(
          "pizarra",
          "escribe",
          "La relectura tiene menos datos rechazados: se usa la relectura.",
        );
      else {
        conversion = p.conversion;
        decir(
          "pizarra",
          "escribe",
          rechazos(conv) < rechazos(p.conversion)
            ? "La relectura rechaza menos, pero trae menos datos verificados: se queda la primera lectura."
            : "La relectura no rechaza menos: se queda la primera lectura.",
        );
      }
    }
    let q: Pizarra = {
      ...p,
      verificadas: p.verificadas + 1,
      conversion,
      salidaElegida: conversion === p.conversion ? p.salidaElegida : s,
      lecturaCruda: conversion === p.conversion ? p.lecturaCruda : p.lecturas.at(-1)!,
      escena: conversion === p.conversion ? p.escena : null,
    };
    const fuera = rechazosParaReleer(s, p.narracion!, conv);
    if (rechazos(conv) > 0 && p.relecturas < MAX_RELECTURAS) {
      decir(
        "lector",
        "rechaza",
        `${plural(rechazos(conv), "dato no está", "datos no están")} en la narración (${plural(fuera.length, "cita", "citas")}): pide releer.`,
      );
      q = {
        ...q,
        relecturas: p.relecturas + 1,
        pedidoRelectura: { rechazadas: fuera, atendido: false },
      };
    }
    return q;
  },
};

const validador: Agente = {
  nombre: "validador",
  quiere: (p) => Boolean(p.conversion) && !p.escena && !pendienteRelectura(p),
  actua(p, _ctx, decir) {
    const convertida0 = escenaDeConversion(p.conversion!, p.narracion ?? undefined);
    // «Proyectada hacia atrás» en la descripción del reposo, como en `escenaDeNarracion` (René,
    // 2026-11-29: en el navegador el caso 5 de la demo ponía la moto 9 m hacia adelante, y la
    // reconstrucción no cuadraba; en Node, que lee con `escenaDeNarracion`, sí).
    const convertida = p.narracion
      ? {
          ...convertida0,
          posiciones: conSalidaNarrada(convertida0.posiciones, p.narracion),
        }
      : convertida0;
    // Lo leído con sus citas, de la lectura elegida: El hecho lo marca en el relato.
    const escena = p.salidaElegida
      ? {
          ...convertida,
          lectura: lecturaDeNarracion(p.salidaElegida, p.narracion!),
          // Las menciones, de la lectura tal como llegó: el vocabulario se aplica una sola vez, como en
          // `escenaDeNarracion` (si no, la clase que puso el vocabulario perdía su «supuesto»).
          menciones: conVocabulario(p.lecturaCruda ?? p.salidaElegida, p.narracion!).menciones,
        }
      : convertida;
    const n = escena.expediente.vehiculos.length;
    decir(
      "pizarra",
      escena.problemas.length ? "avisa" : "escribe",
      escena.problemas.length
        ? `Escena con ${plural(escena.problemas.length, "problema", "problemas")} del esquema o del validador: ${escena.problemas.slice(0, 3).join("; ")}.`
        : `Escena válida: ${plural(n, "vehículo", "vehículos")}, ${plural(escena.expediente.impactos?.length ?? 0, "impacto", "impactos")}.`,
    );
    return { ...p, escena, expediente: escena.expediente, preguntasPublicadas: false };
  },
};

/**
 * Quita una pregunta de la pizarra y de su escena: la que el perito ya contestó y cuyo estado no
 * queda en el expediente (el orden de los impactos, T6.3). No se le vuelve a hacer.
 */
export function sinPregunta(p: Pizarra, clave: string): Pizarra {
  const fuera = <T extends { clave: string }>(qs: readonly T[]) =>
    qs.filter((q) => q.clave !== clave);
  return {
    ...p,
    preguntas: fuera(p.preguntas),
    escena: p.escena ? { ...p.escena, preguntas: fuera(p.escena.preguntas) } : p.escena,
  };
}

/** La pregunta con la que el Preguntador atiende una bandera del Físico. */
function preguntaPorBandera(codigo: string, v: Id | null): PreguntaEscena | null {
  if (!v) return null;
  if (codigo === "reposo_inalcanzable" || codigo === "reposo_supuesto_vs_dano")
    return {
      clave: `final-${v}`,
      texto: `¿Dónde quedó ${v} al final? Una posición medida en el lugar fija mejor su velocidad.`,
      porQue:
        "Con la posición final que hay, la física no cuadra. Si se midió en el lugar, colócala; si no, queda el supuesto.",
      control: { tipo: "mapa" },
      vehiculo: v,
    };
  if (codigo === "velocidad_vs_evidencia")
    return {
      clave: `huella-${v}`,
      texto: `¿Qué longitud tienen las huellas de frenado de ${v}?`,
      porQue:
        "La velocidad que da la evidencia no cuadra con la declarada; unas huellas medidas la fijan. Si no las hay, queda el supuesto.",
      control: { tipo: "numero", unidad: "m" },
      vehiculo: v,
    };
  return null;
}

const preguntador: Agente = {
  nombre: "preguntador",
  quiere: (p) =>
    (Boolean(p.escena) && !p.preguntasPublicadas) ||
    Boolean(p.pedidoEvidencia && !p.pedidoEvidencia.atendido),
  actua(p, _ctx, decir) {
    if (p.escena && !p.preguntasPublicadas) {
      const preguntas = p.escena.preguntas;
      decir(
        "pizarra",
        "escribe",
        preguntas.length
          ? `${plural(preguntas.length, "pregunta", "preguntas")} para el perito, de lo que más cambia la reconstrucción: ${preguntas.map((x) => x.clave).join(", ")}.`
          : "Nada que preguntar: la narración trae lo que la reconstrucción necesita.",
      );
      return { ...p, preguntas, preguntasPublicadas: true };
    }
    const nuevas: PreguntaEscena[] = [];
    for (const b of p.pedidoEvidencia!.banderas) {
      const q = preguntaPorBandera(b.codigo, b.vehiculo);
      if (
        q &&
        !p.preguntas.some((x) => x.clave === q.clave) &&
        !nuevas.some((x) => x.clave === q.clave)
      )
        nuevas.push(q);
    }
    decir(
      "fisico",
      "escribe",
      nuevas.length
        ? `Pregunta al perito: ${nuevas.map((x) => x.texto).join(" ")}`
        : "Lo que pide el Físico ya está entre las preguntas al perito.",
    );
    return {
      ...p,
      preguntas: [...p.preguntas, ...nuevas],
      pedidoEvidencia: { ...p.pedidoEvidencia!, atendido: true },
    };
  },
};

const fisico: Agente = {
  nombre: "fisico",
  quiere: (p, ctx) =>
    Boolean(ctx.reconstruir) &&
    Boolean(p.expediente) &&
    Boolean(p.escena) &&
    (p.pideReconstruir || Boolean(ctx.fisicoAutomatico)) &&
    p.reconstruidoDe !== p.expediente,
  async actua(p, ctx, decir) {
    const e = p.expediente!;
    let r: Reconstruccion;
    try {
      r = await ctx.reconstruir!(e);
    } catch (err) {
      decir("pizarra", "avisa", `El solver no pudo reconstruir: ${(err as Error).message}`);
      return { ...p, pideReconstruir: false, reconstruidoDe: e, reconstruccion: null };
    }
    const fijadas = r.velocidades.filter((v) => v.previa);
    decir(
      "pizarra",
      "escribe",
      fijadas.length
        ? `Reconstrucción: ${fijadas.map((v) => `${v.vehiculo} a ${velocidad(v.previa!)}`).join(", ")}.`
        : "Reconstrucción hecha; la evidencia todavía no fija ninguna velocidad.",
    );
    // Lo que el reporte no trae entra como supuesto declarado, con su justificación (ADR 0091).
    const supuestos = supuestosDeclarados(e, r);
    if (supuestos.length)
      decir(
        "pizarra",
        "escribe",
        `Con los supuestos declarados: ${supuestosEnUnaLinea(supuestos)}.`,
      );
    const consistencia = (r.resultado.consistencia ?? []) as {
      codigo: string;
      datos?: { vehiculo?: string };
    }[];
    const banderas: { codigo: string; vehiculo: Id | null }[] = consistencia
      .filter((c) => BANDERAS_DE_EVIDENCIA.has(c.codigo))
      .map((c) => ({
        codigo: c.codigo,
        vehiculo: c.datos?.vehiculo ? (r.ids[c.datos.vehiculo] ?? null) : null,
      }));
    const motivos = [...new Set(banderas.map((b) => b.codigo))].map(
      (c) => MOTIVO_BANDERA[c] ?? "la física no cuadra",
    );
    if (!fijadas.length) motivos.push("la evidencia todavía no fija ninguna velocidad");
    if (!fijadas.length)
      for (const v of Object.values(r.ids))
        if (!banderas.some((b) => b.vehiculo === v))
          banderas.push({ codigo: "reposo_inalcanzable", vehiculo: v });
    let q: Pizarra = { ...p, reconstruccion: r, reconstruidoDe: e, pideReconstruir: false };
    if (banderas.length) {
      decir(
        "preguntador",
        "pide",
        `La física no cuadra o no alcanza (${motivos.join("; ")}): pide evidencia al perito.`,
      );
      q = { ...q, pedidoEvidencia: { banderas, atendido: false } };
    }
    return q;
  },
};

const verificadorCesvi: Agente = {
  nombre: "verificador_cesvi",
  quiere: (p) => Boolean(p.expediente) && p.verificadoDe !== p.expediente && !pendienteRelectura(p),
  actua(p, _ctx, decir) {
    const v = verificacionCesvi(p.expediente!);
    const ebs = v.flatMap((x) => {
      const paso = x.pasos.find((s) => s.titulo.startsWith("Velocidad equivalente de barrera"));
      return paso ? [`${x.vehiculo} a ${kmh((paso.paso as PasoVelocidad).calculo.kmh)}`] : [];
    });
    decir(
      "pizarra",
      "escribe",
      ebs.length
        ? `Método de CESVI (EBS por deformación): ${ebs.join(", ")}.`
        : "Sin medidas de deformación completas: no hay EBS con el método de CESVI.",
    );
    return { ...p, verificacion: v, verificadoDe: p.expediente };
  },
};

const comparador: Agente = {
  nombre: "comparador",
  quiere: (p) =>
    Boolean(p.conclusiones && p.escena && p.expediente) && p.comparadoDe !== p.expediente,
  actua(p, _ctx, decir) {
    const c = comparar(p.conclusiones!, p.expediente!, p.escena!.posiciones, p.narracion ?? "");
    const m = c.modalidad;
    decir(
      "pizarra",
      "escribe",
      `Contra lo que concluyó CESVI: modalidad ${m.coincide === null ? "sin comparar" : m.coincide ? "coincide" : "no coincide"}; ${plural(c.velocidades.length, "velocidad", "velocidades")} del dictamen para comparar.`,
    );
    return { ...p, comparacion: c, comparadoDe: p.expediente };
  },
};

const redactor: Agente = {
  nombre: "redactor",
  quiere: (p) => p.pideDictamen && !p.dictamen,
  actua(p, _ctx, decir) {
    const partes = [
      p.reconstruccion ? "la reconstrucción" : null,
      p.verificacion?.length ? "la verificación con el método de CESVI" : null,
      p.comparacion ? "la comparación con lo que concluyó CESVI" : null,
      "esta bitácora",
    ].filter(Boolean);
    decir("pizarra", "escribe", `Dictamen redactado con ${partes.join(", ")}.`);
    return { ...p, dictamen: true };
  },
};

const AGENTES: Agente[] = [
  lector,
  verificadorCitas,
  validador,
  preguntador,
  fisico,
  verificadorCesvi,
  comparador,
  redactor,
];

/**
 * El coordinador: en cada paso actúa el primer agente de `ORDEN_AGENTES` que tiene algo que hacer,
 * hasta que ninguno quiere actuar (espera al perito) o se llega a `MAX_PASOS`.
 */
export async function coordinar(p0: Pizarra, ctx: ContextoPizarra): Promise<Pizarra> {
  let p = p0;
  const bitacora = [...p0.bitacora];
  for (let paso = 0; paso < MAX_PASOS; paso++) {
    const a = AGENTES.find((x) => x.quiere(p, ctx));
    if (!a) return { ...p, bitacora };
    const decir: Decir = (para, tipo, texto) =>
      bitacora.push({ n: bitacora.length + 1, de: a.nombre, para, tipo, texto });
    p = await a.actua({ ...p, bitacora }, ctx, decir);
  }
  bitacora.push({
    n: bitacora.length + 1,
    de: "coordinador",
    para: "pizarra",
    tipo: "avisa",
    texto: `Se llegó al tope de ${MAX_PASOS} pasos.`,
  });
  return { ...p, bitacora };
}

/**
 * La pizarra de un caso que abre con su escena ya leída (el ejemplo de AXA, un caso guardado o un
 * dictamen importado): el Lector, el Verificador de citas y el Validador ya no tienen nada que hacer.
 * Un caso guardado trae su bitácora: se sigue escribiendo después de ella.
 */
export function pizarraDeEscena(
  narracion: string | null,
  escena: EscenaNarrada,
  o: {
    conclusiones?: Conclusiones | null;
    origen: string;
    bitacora?: readonly MensajeBitacora[];
  },
): Pizarra {
  return delPerito(
    {
      ...pizarraNueva(narracion, { conclusiones: o.conclusiones ?? null }),
      bitacora: (o.bitacora ?? []).map((m, i) => ({ ...m, n: i + 1 })),
    },
    `Abre el caso (${o.origen}) con su escena ya leída.`,
    {
      escena,
      expediente: escena.expediente,
      preguntas: escena.preguntas,
      preguntasPublicadas: true,
    },
  );
}

/** Lo que hace el perito en la pizarra, para la bitácora (cambia el expediente, pide reconstruir…). */
export function delPerito(p: Pizarra, texto: string, cambios: Partial<Pizarra> = {}): Pizarra {
  const bitacora = [
    ...p.bitacora,
    {
      n: p.bitacora.length + 1,
      de: "perito" as const,
      para: "pizarra" as const,
      tipo: "escribe" as const,
      texto,
    },
  ];
  return { ...p, ...cambios, bitacora };
}

const TIPOS: readonly MensajeBitacora["tipo"][] = ["escribe", "pide", "rechaza", "avisa"];
const QUIENES = new Set<string>(Object.keys(NOMBRE_AGENTE));

/**
 * La bitácora de un archivo de caso, solo con los mensajes que tienen forma de mensaje (los demás se
 * descartan: un archivo editado a mano no rompe el caso). Vacía si no es una lista.
 */
export function bitacoraDeArchivo(datos: unknown): MensajeBitacora[] {
  if (!Array.isArray(datos)) return [];
  return datos
    .filter(
      (m): m is MensajeBitacora =>
        typeof m === "object" &&
        m !== null &&
        QUIENES.has(String((m as MensajeBitacora).de)) &&
        (QUIENES.has(String((m as MensajeBitacora).para)) ||
          (m as MensajeBitacora).para === "pizarra") &&
        TIPOS.includes((m as MensajeBitacora).tipo) &&
        typeof (m as MensajeBitacora).texto === "string" &&
        (m as MensajeBitacora).texto.length <= 4000,
    )
    .map((m, i) => ({ n: i + 1, de: m.de, para: m.para, tipo: m.tipo, texto: m.texto }));
}

/** Un mensaje en palabras: «3 · Verificador de citas → Lector IA (rechaza): …». */
export function mensajeEnPalabras(m: MensajeBitacora): string {
  const para = m.para === "pizarra" ? "" : ` → ${NOMBRE_AGENTE[m.para]}`;
  return `${m.n} · ${NOMBRE_AGENTE[m.de]}${para} (${m.tipo}): ${m.texto}`;
}
