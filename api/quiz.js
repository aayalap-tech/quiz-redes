const bancoPreguntas = {
  "m1-v1": {
    titulo: "Módulo 1 - Video 1: Modelo OSI y Direccionamiento IP",
    tiempoSegundos: 45,
    codigoDesbloqueo: "NET-M1V1-842",
    variaciones: [
      {
        id: 1,
        pregunta: "¿En qué capa del modelo OSI opera un Switch tradicional basado en direcciones MAC?",
        opciones: ["Capa 1 (Física)", "Capa 2 (Enlace de datos)", "Capa 3 (Red)", "Capa 4 (Transporte)"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es la máscara de subred en formato decimal equivalente a un prefijo /24?",
        opciones: ["255.255.0.0", "255.255.255.128", "255.255.255.0", "255.255.255.252"],
        correcta: 2
      },
      {
        id: 3,
        pregunta: "¿Qué protocolo se encarga de traducir nombres de dominio (como google.com) a direcciones IP?",
        opciones: ["DHCP", "ARP", "DNS", "ICMP"],
        correcta: 2
      },
      {
        id: 4,
        pregunta: "¿Qué comando en Cisco IOS te permite pasar del modo usuario (>) al modo privilegiado (#)?",
        opciones: ["configure terminal", "enable", "show running-config", "interface vlan 1"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Cuál de las siguientes direcciones IPv4 corresponde a un rango privado de Clase C?",
        opciones: ["192.168.10.5", "8.8.8.8", "172.32.0.1", "11.0.0.1"],
        correcta: 0
      }
    ]
  }
};

export default function handler(req, res) {
  const videoId = req.query.v;
  const modulo = bancoPreguntas[videoId];

  if (!modulo) {
    return res.status(404).json({ error: "Acceso no válido. Abre este enlace desde tu lección en Hotmart." });
  }

  // PETICIÓN GET: Elige al azar sin repetir hasta completar todo el banco
  if (req.method === "GET") {
    const evitarTexto = req.query.evitar || "";
    const vistasIds = evitarTexto ? evitarTexto.split(",").map(Number) : [];

    // Filtramos las preguntas que todavía NO han salido
    let disponibles = modulo.variaciones.filter(p => !vistasIds.includes(p.id));
    let cicloReiniciado = false;

    // Si ya salieron todas (disponibles quedó vacío), reiniciamos el banco completo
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

  // PETICIÓN POST: Validación de respuesta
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