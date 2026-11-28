export default {
  "intermedio-m2-v1": {
    titulo: "Intermedio | Módulo 2 - Video 1: Spanning Tree Protocol (STP 802.1D)",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M2V1-539",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué problema grave de Capa 2 previene el protocolo Spanning Tree (STP) cuando existen enlaces redundantes entre switches?",
        opciones: ["Conflictos de direcciones IP", "Bucles de conmutación y tormentas de broadcast", "Saturación de la memoria NVRAM", "Caída del servidor DNS"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cómo elige STP qué switch se convertirá en el Puente Raíz (Root Bridge) de la topología?",
        opciones: ["El switch con mayor velocidad de puertos", "El switch con el Bridge ID (Prioridad + Dirección MAC) más bajo", "El switch con la dirección IP más alta", "El switch encendido más recientemente"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cuál es el valor de prioridad de puente (Bridge Priority) predeterminado en un switch Cisco?",
        opciones: ["0", "4096", "32768", "65535"],
        correcta: 2
      },
      {
        id: 4,
        pregunta: "¿Qué rol asume el puerto de un switch no raíz que tiene el menor costo acumulado hacia el Root Bridge?",
        opciones: ["Puerto Designado (Designated Port)", "Puerto Raíz (Root Port)", "Puerto Alternativo (Blocked)", "Puerto Troncal"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué tramas intercambian los switches cada 2 segundos para construir y mantener la topología sin bucles de STP?",
        opciones: ["Paquetes Hello OSPF", "Tramas BPDU (Bridge Protocol Data Units)", "Mensajes CDP", "Tramas ARP"],
        correcta: 1
      }
    ]
  },

  "intermedio-m2-v2": {
    titulo: "Intermedio | Módulo 2 - Video 2: Rapid STP (802.1w) y PortFast",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M2V2-804",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la principal mejora de Rapid PVST+ (802.1w) frente al STP clásico (802.1D)?",
        opciones: ["Soporta más de 4096 VLANs", "Reduce el tiempo de convergencia de 30-50 segundos a apenas unos pocos segundos", "Reemplaza las direcciones MAC por IP", "No utiliza BPDUs"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Para qué sirve habilitar la función 'spanning-tree portfast' en un puerto de acceso?",
        opciones: ["Duplica el ancho de banda del puerto", "Permite que el puerto pase inmediatamente al estado Forwarding sin esperar los temporizadores de STP", "Convierte el puerto en troncal automáticamente", "Bloquea paquetes DHCP"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿En qué tipo de puertos NUNCA se debe habilitar PortFast para evitar bucles temporales?",
        opciones: ["Puertos conectados a PCs de escritorio", "Puertos conectados a impresoras de red", "Puertos conectados a otros switches o hubs", "Puertos conectados a teléfonos IP"],
        correcta: 2
      },
      {
        id: 4,
        pregunta: "¿Qué comando fuerza a un switch Cisco a convertirse en el Root Bridge principal para la VLAN 10?",
        opciones: ["spanning-tree vlan 10 root primary", "spanning-tree vlan 10 priority 65535", "spanning-tree mode rapid-pvst", "vlan 10 root enable"],
        correcta: 0
      },
      {
        id: 5,
        pregunta: "¿Qué comando activa Rapid PVST+ de forma global en un switch Cisco?",
        opciones: ["spanning-tree rapid enable", "spanning-tree mode rapid-pvst", "spanning-tree version 2", "rstp enable"],
        correcta: 1
      }
    ]
  },

  "intermedio-m2-v3": {
    titulo: "Intermedio | Módulo 2 - Video 3: EtherChannel (LACP y PAgP)",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M2V3-271",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué logra la tecnología EtherChannel al agrupar entre 2 y 8 enlaces físicos Ethernet entre dos switches?",
        opciones: ["Crea dos redes VLAN separadas", "Los combina en un único enlace lógico de mayor ancho de banda y redundancia sin que STP bloquee los puertos", "Convierte enlaces de cobre en fibra óptica", "Asigna una IP pública a cada puerto"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es el protocolo estándar abierto (IEEE 802.3ad) para negociar dinámicamente un EtherChannel?",
        opciones: ["PAgP", "LACP", "VTP", "DTP"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué combinación de modos LACP forma correctamente un EtherChannel entre dos switches?",
        opciones: ["Passive con Passive", "Active con Active, o Active con Passive", "Auto con Auto", "Desirable con Passive"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué requisito físico y lógico deben cumplir todos los puertos miembros de un mismo grupo Port-Channel?",
        opciones: ["Tener direcciones MAC consecutivas", "Tener exactamente la misma velocidad, modo dúplex, tipo de puerto (access/trunk) y VLANs permitidas", "Estar conectados a routers distintos", "Tener PortFast activado"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite verificar el estado del enlace lógico Port-Channel y sus puertos físicos agrupados?",
        opciones: ["show vlan brief", "show etherchannel summary", "show interfaces trunk", "show spanning-tree"],
        correcta: 1
      }
    ]
  },

  "intermedio-m2-v4": {
    titulo: "Intermedio | Módulo 2 - Video 4: DTP, VTP y Mejores Prácticas de Troncales",
    tiempoSegundos: 45,
    codigoDesbloqueo: "INT-M2V4-693",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué comando desactiva la negociación automática del protocolo DTP en un puerto troncal por seguridad?",
        opciones: ["no dtp", "switchport nonegotiate", "switchport mode access", "no switchport trunk"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es el riesgo de conectar un switch nuevo con un número de revisión VTP más alto en modo Servidor a una red en producción?",
        opciones: ["Reinicia todos los switches de la red", "Puede sobrescribir y borrar todas las VLANs existentes en los demás switches del dominio VTP", "Bloquea el acceso por SSH", "Cambia las direcciones IP de los routers"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿En qué modo VTP un switch no crea, modifica ni sincroniza VLANs con otros switches, pero sí reenvía anuncios VTP por sus troncales?",
        opciones: ["Modo Servidor", "Modo Cliente", "Modo Transparente", "Modo Pasivo"],
        correcta: 2
      },
      {
        id: 4,
        pregunta: "¿Qué comando restringe el tráfico troncal para que únicamente pasen las VLANs 10, 20 y 99?",
        opciones: ["switchport access vlan 10,20,99", "switchport trunk allowed vlan 10,20,99", "vlan allowed 10,20,99", "switchport trunk native vlan 10,20,99"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué ocurre si los dos extremos de un enlace troncal tienen configurada una VLAN nativa diferente?",
        opciones: ["El enlace se apaga físicamente", "Se genera una advertencia de Native VLAN Mismatch y puede ocurrir salto de VLAN (VLAN hopping)", "El tráfico se cifra automáticamente", "El switch cambia de modo a Cliente"],
        correcta: 1
      }
    ]
  }
};