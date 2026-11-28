export default {
  "avanzado-m3-v1": {
    titulo: "Avanzado | Módulo 3 - Video 1: Fundamentos de QoS y Marcado DSCP/CoS",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M3V1-573",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuáles son los cuatro factores principales que degradan el tráfico sensible en tiempo real (como Voz IP y videoconferencias) que QoS busca controlar?",
        opciones: ["VLAN, NAT, DNS y DHCP", "Ancho de banda, Retardo (Delay), Variación del retardo (Jitter) y Pérdida de paquetes (Packet Loss)", "CPU, RAM, Flash y NVRAM", "Dúplex, velocidad, MTU y MAC"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿En qué campo del encabezado IPv4 se almacenan los 6 bits de marcado DSCP (Differentiated Services Code Point)?",
        opciones: ["Time to Live (TTL)", "Type of Service (ToS) / Differentiated Services", "Protocol", "Identification"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué valor DSCP es el estándar recomendado por Cisco para el tráfico de voz (Bearer traffic) que requiere mínima latencia?",
        opciones: ["AF11", "EF (Expedited Forwarding - valor decimal 46)", "CS0 (Best Effort)", "AF41"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Dónde se almacena el marcado CoS (Class of Service) de 3 bits en Capa 2?",
        opciones: ["En la dirección MAC de origen", "Dentro de la etiqueta troncal IEEE 802.1Q (campo PRI)", "En el encabezado ARP", "En la trama BPDU"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Cuál es la recomendación de diseño respecto al lugar donde debe realizarse la clasificación y el marcado del tráfico?",
        opciones: ["En el router de borde hacia el ISP", "Lo más cerca posible del origen del tráfico (por ejemplo, en el switch de acceso o el propio teléfono IP)", "Únicamente en los servidores centrales", "En los enlaces WAN"],
        correcta: 1
      }
    ]
  },

  "avanzado-m3-v2": {
    titulo: "Avanzado | Módulo 3 - Video 2: Colas (LLQ/CBWFQ), Policing y Shaping",
    tiempoSegundos: 60,
    codigoDesbloqueo: "AVA-M3V2-894",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué mecanismo de gestión de congestión combina una cola de prioridad estricta (para voz) con colas de ancho de banda garantizado (CBWFQ)?",
        opciones: ["FIFO", "LLQ (Low Latency Queuing)", "WRED", "Traffic Shaping"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es la diferencia clave entre Traffic Policing y Traffic Shaping cuando el tráfico excede la velocidad contratada?",
        opciones: ["Policing almacena el exceso en búfer; Shaping lo descarta", "Policing descarta o remarca inmediatamente los paquetes excedentes; Shaping retiene los paquetes en un búfer para suavizar la salida", "Policing solo funciona en salida y Shaping en entrada", "No existe diferencia"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué técnica de prevención de congestión descarta paquetes selectivamente antes de que la cola se llene por completo, evitando la sincronización global de TCP?",
        opciones: ["Tail Drop", "WRED (Weighted Random Early Detection)", "Port Security", "NAT Overload"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cuáles son los tres componentes de configuración de la arquitectura MQC (Modular QoS CLI) en Cisco IOS?",
        opciones: ["VLAN, Trunk y EtherChannel", "Class-map, Policy-map y Service-policy", "Access-list, Route-map y Prefix-list", "Keyring, Proposal y Profile"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando se usa dentro de una 'policy-map' para asignar una cola de prioridad estricta con ancho de banda garantizado para voz?",
        opciones: ["bandwidth percent 30", "priority [kbps o percent]", "shape average 1000000", "police 500000"],
        correcta: 1
      }
    ]
  },

  "avanzado-m3-v3": {
    titulo: "Avanzado | Módulo 3 - Video 3: Direccionamiento IP Multicast e IGMP",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M3V3-321",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué rango de direcciones IPv4 Clase D está reservado exclusivamente para el tráfico Multicast?",
        opciones: ["192.168.0.0 a 192.168.255.255", "224.0.0.0 a 239.255.255.255", "172.16.0.0 a 172.31.255.255", "240.0.0.0 a 255.255.255.255"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué protocolo utilizan los hosts finales para informar a su router local que desean unirse o abandonar un grupo multicast?",
        opciones: ["PIM", "IGMP (Internet Group Management Protocol)", "ICMP", "OSPF"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué función cumple IGMP Snooping en un switch de Capa 2?",
        opciones: ["Bloquea todo el tráfico multicast", "Inspecciona los mensajes IGMP entre hosts y routers para enviar el tráfico multicast únicamente a los puertos que lo solicitaron, en lugar de inundar toda la VLAN", "Convierte multicast en unicast", "Asigna direcciones IP multicast"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Con qué prefijo hexadecimal comienzan todas las direcciones MAC multicast en IPv4?",
        opciones: ["00:0C:29", "01:00:5E", "FF:FF:FF", "33:33:00"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué mejora principal introdujo IGMPv3 frente a IGMPv2?",
        opciones: ["Eliminó los mensajes Leave", "Soporte para Source-Specific Multicast (SSM), permitiendo al host elegir de qué servidor origen específico desea recibir el flujo", "Cifrado AES", "Compatibilidad con IPX"],
        correcta: 1
      }
    ]
  },

  "avanzado-m3-v4": {
    titulo: "Avanzado | Módulo 3 - Video 4: Enrutamiento Multicast con PIM",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M3V4-706",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué protocolo utilizan los routers para construir árboles de distribución multicast a través de la red?",
        opciones: ["IGMP", "PIM (Protocol Independent Multicast)", "BGP", "HSRP"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es la diferencia fundamental entre PIM Dense Mode y PIM Sparse Mode?",
        opciones: ["Dense Mode inunda toda la red primero y luego poda ramas sin receptores; Sparse Mode solo envía tráfico a los routers que lo solicitan explícitamente", "Sparse Mode solo funciona en redes LAN", "Dense Mode requiere un Rendezvous Point (RP)", "No existe diferencia"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Qué rol cumple el Rendezvous Point (RP) en una red configurada con PIM Sparse Mode?",
        opciones: ["Es el servidor DHCP", "Actúa como punto de encuentro central donde los orígenes registran sus flujos multicast y los receptores se unen al árbol compartido", "Bloquea el tráfico multicast", "Asigna direcciones MAC"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué verificación realiza RPF (Reverse Path Forwarding) en cada router multicast para evitar bucles?",
        opciones: ["Verifica que el paquete multicast haya llegado por la misma interfaz que el router usaría para alcanzar la IP de origen según su tabla unicast", "Comprueba la contraseña del paquete", "Verifica el número de VLAN", "Mide el retardo del enlace"],
        correcta: 0
      },
      {
        id: 5,
        pregunta: "¿Qué comando global habilita el enrutamiento multicast en un router Cisco?",
        opciones: ["ip routing", "ip multicast-routing", "router pim", "ip igmp enable"],
        correcta: 1
      }
    ]
  }
};