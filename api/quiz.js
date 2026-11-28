import basicoM1 from "../preguntas/basico-m1.js";
import basicoM2 from "../preguntas/basico-m2.js";
import basicoM3 from "../preguntas/basico-m3.js";
import basicoM4 from "../preguntas/basico-m4.js";
import basicoM5 from "../preguntas/basico-m5.js";

import intermedioM1 from "../preguntas/intermedio-m1.js";
import intermedioM2 from "../preguntas/intermedio-m2.js";
import intermedioM3 from "../preguntas/intermedio-m3.js";
import intermedioM4 from "../preguntas/intermedio-m4.js";
import intermedioM5 from "../preguntas/intermedio-m5.js";

import avanzadoM1 from "../preguntas/avanzado-m1.js";
import avanzadoM2 from "../preguntas/avanzado-m2.js";
import avanzadoM3 from "../preguntas/avanzado-m3.js";
import avanzadoM4 from "../preguntas/avanzado-m4.js";
import avanzadoM5 from "../preguntas/avanzado-m5.js";

import expertoM1 from "../preguntas/experto-m1.js";
import expertoM2 from "../preguntas/experto-m2.js";
import expertoM3 from "../preguntas/experto-m3.js";
import expertoM4 from "../preguntas/experto-m4.js";
import expertoM5 from "../preguntas/experto-m5.js";

const bancoPreguntas = {
  ...basicoM1, ...basicoM2, ...basicoM3, ...basicoM4, ...basicoM5,
  ...intermedioM1, ...intermedioM2, ...intermedioM3, ...intermedioM4, ...intermedioM5,
  ...avanzadoM1, ...avanzadoM2, ...avanzadoM3, ...avanzadoM4, ...avanzadoM5,
  ...expertoM1, ...expertoM2, ...expertoM3, ...expertoM4, ...expertoM5,
};

// Códigos fijos y estáticos (Enlace Codificado -> ID Normal)
const codigosFijos = {
  // BÁSICO (20)
  "b1m1v1-84k": "basico-m1-v1",
  "b1m1v2-39m": "basico-m1-v2",
  "b1m1v3-72p": "basico-m1-v3",
  "b1m1v4-15x": "basico-m1-v4",

  "b1m2v1-61r": "basico-m2-v1",
  "b1m2v2-94t": "basico-m2-v2",
  "b1m2v3-28w": "basico-m2-v3",
  "b1m2v4-53z": "basico-m2-v4",

  "b1m3v1-47b": "basico-m3-v1",
  "b1m3v2-80c": "basico-m3-v2",
  "b1m3v3-19d": "basico-m3-v3",
  "b1m3v4-66f": "basico-m3-v4",

  "b1m4v1-31g": "basico-m4-v1",
  "b1m4v2-75h": "basico-m4-v2",
  "b1m4v3-58j": "basico-m4-v3",
  "b1m4v4-92k": "basico-m4-v4",

  "b1m5v1-24l": "basico-m5-v1",
  "b1m5v2-68n": "basico-m5-v2",
  "b1m5v3-83q": "basico-m5-v3",
  "b1m5v4-46s": "basico-m5-v4",

  // INTERMEDIO (20)
  "i2m1v1-11a": "intermedio-m1-v1",
  "i2m1v2-57e": "intermedio-m1-v2",
  "i2m1v3-89i": "intermedio-m1-v3",
  "i2m1v4-34o": "intermedio-m1-v4",

  "i2m2v1-76u": "intermedio-m2-v1",
  "i2m2v2-22y": "intermedio-m2-v2",
  "i2m2v3-65k": "intermedio-m2-v3",
  "i2m2v4-98m": "intermedio-m2-v4",

  "i2m3v1-41p": "intermedio-m3-v1",
  "i2m3v2-85r": "intermedio-m3-v2",
  "i2m3v3-17t": "intermedio-m3-v3",
  "i2m3v4-60v": "intermedio-m3-v4",

  "i2m4v1-37x": "intermedio-m4-v1",
  "i2m4v2-71z": "intermedio-m4-v2",
  "i2m4v3-54b": "intermedio-m4-v3",
  "i2m4v4-90d": "intermedio-m4-v4",

  "i2m5v1-29f": "intermedio-m5-v1",
  "i2m5v2-63h": "intermedio-m5-v2",
  "i2m5v3-88j": "intermedio-m5-v3",
  "i2m5v4-44l": "intermedio-m5-v4",

  // AVANZADO (20)
  "a3m1v1-13n": "avanzado-m1-v1",
  "a3m1v2-59q": "avanzado-m1-v2",
  "a3m1v3-82s": "avanzado-m1-v3",
  "a3m1v4-36u": "avanzado-m1-v4",

  "a3m2v1-78w": "avanzado-m2-v1",
  "a3m2v2-25y": "avanzado-m2-v2",
  "a3m2v3-67a": "avanzado-m2-v3",
  "a3m2v4-95c": "avanzado-m2-v4",

  "a3m3v1-42e": "avanzado-m3-v1",
  "a3m3v2-86g": "avanzado-m3-v2",
  "a3m3v3-18i": "avanzado-m3-v3",
  "a3m3v4-62k": "avanzado-m3-v4",

  "a3m4v1-35m": "avanzado-m4-v1",
  "a3m4v2-74p": "avanzado-m4-v2",
  "a3m4v3-51r": "avanzado-m4-v3",
  "a3m4v4-91t": "avanzado-m4-v4",

  "a3m5v1-27v": "avanzado-m5-v1",
  "a3m5v2-69x": "avanzado-m5-v2",
  "a3m5v3-84z": "avanzado-m5-v3",
  "a3m5v4-48b": "avanzado-m5-v4",

  // EXPERTO (20)
  "e4m1v1-14d": "experto-m1-v1",
  "e4m1v2-56f": "experto-m1-v2",
  "e4m1v3-81h": "experto-m1-v3",
  "e4m1v4-33j": "experto-m1-v4",

  "e4m2v1-77l": "experto-m2-v1",
  "e4m2v2-21n": "experto-m2-v2",
  "e4m2v3-64p": "experto-m2-v3",
  "e4m2v4-96r": "experto-m2-v4",

  "e4m3v1-43t": "experto-m3-v1",
  "e4m3v2-87v": "experto-m3-v2",
  "e4m3v3-16x": "experto-m3-v3",
  "e4m3v4-59z": "experto-m3-v4",

  "e4m4v1-32a": "experto-m4-v1",
  "e4m4v2-73c": "experto-m4-v2",
  "e4m4v3-52e": "experto-m4-v3",
  "e4m4v4-93g": "experto-m4-v4",

  "e4m5v1-26i": "experto-m5-v1",
  "e4m5v2-61k": "experto-m5-v2",
  "e4m5v3-80m": "experto-m5-v3",
  "e4m5v4-45p": "experto-m5-v4",
};

function resolverVideoId(entrada) {
  if (!entrada) return null;
  if (bancoPreguntas[entrada]) return entrada;
  if (codigosFijos[entrada]) return codigosFijos[entrada];
  return null;
}

export default function handler(req, res) {
  const videoId = resolverVideoId(req.query.v);
  const modulo = bancoPreguntas[videoId];

  if (!modulo) {
    return res.status(404).json({ error: "Acceso no válido. Abre este enlace desde tu lección en Hotmart." });
  }

  if (req.method === "GET") {
    const evitarTexto = req.query.evitar || "";
    const vistasIds = evitarTexto ? evitarTexto.split(",").map(Number) : [];

    let disponibles = modulo.variaciones.filter(p => !vistasIds.includes(p.id));
    let cicloReiniciado = false;

    if (disponibles.length === 0) {
      disponibles = modulo.variaciones;
      cicloReiniciado = true;
    }

    const indiceAzar = Math.floor(Math.random() * disponibles.length);
    const preguntaElegida = disponibles[indiceAzar];

    return res.status(200).json({
      titulo: modulo.titulo,
      tiempo: modulo.tiempoSegundos,
      preguntaId: preguntaElegida.id,
      pregunta: preguntaElegida.pregunta,
      opciones: preguntaElegida.opciones,
      cicloReiniciado
    });
  }

  if (req.method === "POST") {
    const { preguntaId, respuestaSeleccionada } = req.body;
    const preguntaOriginal = modulo.variaciones.find(p => p.id === preguntaId);

    if (!preguntaOriginal) {
      return res.status(400).json({ error: "Pregunta no válida." });
    }

    if (respuestaSeleccionada === preguntaOriginal.correcta) {
      return res.status(200).json({
        aprobado: true,
        codigo: modulo.codigoDesbloqueo
      });
    } else {
      return res.status(200).json({
        aprobado: false,
        mensaje: "Respuesta incorrecta. Repasa el video e inténtalo con una nueva pregunta."
      });
    }
  }
}