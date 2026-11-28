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

export default function handler(req, res) {
  const videoId = req.query.v;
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