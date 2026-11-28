module.exports = {
  "experto-m3-v1": {
    titulo: "Experto - M3 Video 1: Arquitectura QoS y Clasificación/Marcado",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M3V1-285",
    preguntas: [
      {
        id: "exp_m3v1_1",
        pregunta: "¿Cuál es el modelo estándar de Calidad de Servicio (QoS) más utilizado en redes empresariales por su escalabilidad sin mantener estado por flujo?",
        opciones: [
          "DiffServ (Differentiated Services)",
          "IntServ (Integrated Services con RSVP)",
          "Best-Effort sin colas",
          "Token Ring"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v1_2",
        pregunta: "¿Cuántos bits utiliza el campo DSCP (Differentiated Services Code Point) dentro de la cabecera IP para clasificar paquetes?",
        opciones: [
          "6 bits (permitiendo hasta 64 clases de tráfico)",
          "3 bits (como IP Precedence)",
          "8 bits completos",
          "12 bits igual que el VLAN ID"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v1_3",
        pregunta: "¿Qué valor DSCP es el estándar recomendado mundialmente para marcar tráfico de Voz sobre IP (VoIP) en tiempo real?",
        opciones: [
          "EF (Expedited Forwarding - DSCP 46)",
          "AF11 (DSCP 10)",
          "CS0 (Best Effort - DSCP 0)",
          "AF41 (DSCP 34)"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v1_4",
        pregunta: "¿En qué punto de la red se recomienda realizar la clasificación y el marcado inicial del tráfico (Trust Boundary)?",
        opciones: [
          "Lo más cerca posible del origen (en el switch de acceso o el propio teléfono IP)",
          "Únicamente en el router de salida hacia Internet",
          "En los servidores DNS externos",
          "Solo cuando el enlace supera el 95% de saturación"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v1_5",
        pregunta: "¿Qué campo de Capa 2 en tramas Ethernet 802.1Q permite transportar la prioridad CoS (Class of Service)?",
        opciones: [
          "Los 3 bits PCP (Priority Code Point) de la etiqueta 802.1Q (valores 0 a 7)",
          "Los últimos 12 bits del VLAN ID",
          "La dirección MAC de destino",
          "El campo EtherType"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m3-v2": {
    titulo: "Experto - M3 Video 2: Gestión de Congestión (CBWFQ y LLQ)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M3V2-739",
    preguntas: [
      {
        id: "exp_m3v2_1",
        pregunta: "¿Qué mejora introduce LLQ (Low Latency Queuing) sobre CBWFQ?",
        opciones: [
          "Añade una cola de prioridad estricta (Priority Queue) para tráfico sensible al retardo como voz y video interactivo",
          "Elimina todas las colas y envía los paquetes por orden de llegada FIFO",
          "Aumenta la memoria física del router",
          "Comprime los paquetes de voz para que ocupen 1 byte"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v2_2",
        pregunta: "¿Qué ocurre si el tráfico en la cola de prioridad estricta de LLQ supera el ancho de banda asignado durante momentos de congestión?",
        opciones: [
          "Un policer integrado descarta el exceso para evitar que la voz deje sin ancho de banda (starvation) a las demás colas de datos",
          "Toma el 100% del enlace y desconecta las sesiones BGP",
          "Guarda los paquetes de voz en buffer durante 10 segundos",
          "Cambia automáticamente el marcado DSCP a Best Effort"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v2_3",
        pregunta: "¿Qué diferencia fundamental existe entre Traffic Policing y Traffic Shaping?",
        opciones: [
          "Policing descarta o remarca el tráfico excedente de inmediato; Shaping almacena el exceso en buffer y lo suaviza para enviarlo después",
          "Shaping descarta paquetes y Policing los almacena en memoria",
          "Policing solo funciona en salida (egress) y Shaping solo en entrada (ingress)",
          "Ambos realizan exactamente la misma acción sin usar buffers"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v2_4",
        pregunta: "¿Qué técnica de prevención de congestión descarta paquetes selectivamente antes de que la cola se llene por completo para evitar la sincronización global de TCP?",
        opciones: [
          "WRED (Weighted Random Early Detection)",
          "Tail Drop",
          "Port Security",
          "ARP Inspection"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v2_5",
        pregunta: "¿Cuáles son los tres componentes principales de la arquitectura MQC (Modular QoS CLI) en Cisco IOS?",
        opciones: [
          "Class-map (clasificar), Policy-map (aplicar acciones) y Service-policy (asociar a la interfaz)",
          "Access-list, Route-map y Prefix-list",
          "VLAN, Trunk y VTP",
          "Pool, Lease y Excluded-address"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m3-v3": {
    titulo: "Experto - M3 Video 3: Enrutamiento Multicast (IGMP y PIM)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M3V3-492",
    preguntas: [
      {
        id: "exp_m3v3_1",
        pregunta: "¿Qué rango de direcciones IPv4 está reservado exclusivamente para grupos Multicast (Clase D)?",
        opciones: [
          "224.0.0.0 a 239.255.255.255",
          "192.168.0.0 a 192.168.255.255",
          "240.0.0.0 a 255.255.255.255",
          "169.254.0.0 a 169.254.255.255"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v3_2",
        pregunta: "¿Qué protocolo utilizan los hosts finales (receptores) para informar a su router local que desean unirse a un grupo Multicast?",
        opciones: [
          "IGMP (Internet Group Management Protocol)",
          "PIM (Protocol Independent Multicast)",
          "ICMPv6",
          "SNMP"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v3_3",
        pregunta: "¿Para qué sirve IGMP Snooping en un switch de Capa 2?",
        opciones: [
          "Inspeccionar los mensajes IGMP para enviar el tráfico multicast únicamente hacia los puertos que tienen receptores interesados, evitando inundar toda la VLAN",
          "Convertir paquetes multicast en tráfico unicast cifrado",
          "Bloquear el acceso a Internet de los usuarios sin autenticación 802.1X",
          "Asignar direcciones IP multicast por DHCP"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v3_4",
        pregunta: "¿Qué diferencia operativa existe entre PIM Dense Mode (PIM-DM) y PIM Sparse Mode (PIM-SM)?",
        opciones: [
          "PIM-DM inunda toda la red periódicamente (push) y poda donde no hay receptores; PIM-SM solo envía tráfico hacia quienes lo solicitan explícitamente (pull) usando un Rendezvous Point (RP)",
          "PIM-DM solo funciona en redes WAN y PIM-SM en redes LAN",
          "PIM-SM no requiere tabla de enrutamiento unicast",
          "PIM-DM utiliza TCP y PIM-SM utiliza UDP"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v3_5",
        pregunta: "¿Qué es la verificación RPF (Reverse Path Forwarding) en el enrutamiento Multicast?",
        opciones: [
          "Una comprobación en la tabla unicast para asegurar que el paquete multicast llegó por la misma interfaz que el router usaría para alcanzar la IP de origen, previniendo bucles",
          "Un método para invertir la dirección MAC de origen y destino",
          "El cifrado de flujos de video IPTV",
          "La selección automática del Root Bridge"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m3-v4": {
    titulo: "Experto - M3 Video 4: Rendezvous Point (RP) y Anycast RP",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M3V4-951",
    preguntas: [
      {
        id: "exp_m3v4_1",
        pregunta: "¿Qué función cumple el Rendezvous Point (RP) en una red PIM Sparse Mode?",
        opciones: [
          "Actuar como punto de encuentro central donde los emisores registran sus fuentes multicast y los receptores se unen al árbol compartido (*,G)",
          "Asignar direcciones IP públicas a los servidores de streaming",
          "Sustituir al router de salida hacia Internet",
          "Calcular las rutas estáticas de respaldo"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v4_2",
        pregunta: "¿Qué protocolo dinámico estándar permite distribuir información sobre el Rendezvous Point (RP) a todos los routers PIM de la red?",
        opciones: [
          "BSR (Bootstrap Router) o Auto-RP",
          "VTP (VLAN Trunking Protocol)",
          "HSRP",
          "DHCP Relay"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v4_3",
        pregunta: "¿Cómo logra Anycast RP ofrecer alta disponibilidad y balanceo de carga para el Rendezvous Point?",
        opciones: [
          "Configurando la misma dirección IP Loopback en dos o más routers RP y sincronizando sus fuentes activas mediante MSDP o PIM",
          "Conectando un cable cruzado directo entre todos los receptores",
          "Desactivando la verificación RPF en los switches",
          "Usando direcciones IPv4 Clase E"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v4_4",
        pregunta: "¿Qué significa la transición SPT (Shortest Path Tree) Switchover en PIM Sparse Mode?",
        opciones: [
          "El proceso mediante el cual el router de último salto cambia del árbol compartido (*,G) hacia el árbol más corto directo (S,G) hacia la fuente tras recibir el primer paquete",
          "El apagado automático de interfaces inactivas por ahorro de energía",
          "La migración de IPv4 a IPv6 en tiempo real",
          "El reinicio del proceso IGMP cada 60 segundos"
        ],
        correcta: 0
      },
      {
        id: "exp_m3v4_5",
        pregunta: "¿Qué variante de PIM elimina por completo la necesidad de un Rendezvous Point (RP) cuando el receptor ya conoce de antemano la IP exacta de la fuente (S,G)?",
        opciones: [
          "PIM-SSM (Source-Specific Multicast) usando IGMPv3",
          "PIM Dense Mode",
          "RIPv2",
          "OSPF Stub Area"
        ],
        correcta: 0
      }
    ]
  }
};