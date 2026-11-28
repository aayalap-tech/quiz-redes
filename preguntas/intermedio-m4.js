export default {
  "intermedio-m4-v1": {
    titulo: "Intermedio | Módulo 4 - Video 1: Redundancia de Gateway con HSRP",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M4V1-504",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué problema resuelve el protocolo HSRP (Hot Standby Router Protocol)?",
        opciones: ["Aumenta la velocidad de descarga de Internet", "Proporciona redundancia de puerta de enlace predeterminada mediante una IP y MAC virtuales compartidas entre dos o más routers", "Bloquea ataques de fuerza bruta por SSH", "Asigna direcciones IP dinámicas"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué dirección IP se configura como Puerta de Enlace (Default Gateway) en las computadoras de los usuarios cuando se usa HSRP?",
        opciones: ["La IP física del router principal", "La dirección IP virtual compartida de HSRP", "La IP del servidor DNS", "La dirección de broadcast"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cuál es la prioridad HSRP predeterminada y qué comando permite que un router recupere el rol Activo automáticamente tras reiniciarse?",
        opciones: ["Prioridad 100 y el comando 'standby [grupo] preempt'", "Prioridad 1 y el comando 'standby auto'", "Prioridad 255 y el comando 'standby active'", "Prioridad 50 y el comando 'standby reload'"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Qué roles asumen los dos routers principales en un grupo HSRP operativo?",
        opciones: ["Master y Slave", "Active y Standby", "Primary y Secondary", "Root y Designated"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite comprobar qué router está en estado Active y cuál en estado Standby en HSRP?",
        opciones: ["show ip route", "show standby brief", "show vrrp", "show ip interface brief"],
        correcta: 1
      }
    ]
  },

  "intermedio-m4-v2": {
    titulo: "Intermedio | Módulo 4 - Video 2: Protección contra Ataques DHCP (DHCP Snooping)",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M4V2-729",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué ataque de Capa 2 mitiga la función DHCP Snooping?",
        opciones: ["Inundación de tramas BPDU", "Instalación de servidores DHCP falsos (Rogue DHCP) que entregan puertas de enlace maliciosas", "Suplantación de direcciones IPv6", "Ataques de diccionario SSH"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cómo clasifica DHCP Snooping los puertos de un switch por defecto al activarse?",
        opciones: ["Todos como confiables (Trusted)", "Todos como no confiables (Untrusted), bloqueando mensajes DHCP Offer desde puertos de usuario", "En modo troncal", "En estado Err-disabled"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿En qué puertos del switch se debe configurar el comando 'ip dhcp snooping trust'?",
        opciones: ["En todos los puertos conectados a PCs de empleados", "Únicamente en los puertos de enlace ascendente (uplink) que llevan hacia el servidor DHCP legítimo", "En puertos sin conexión", "En ningún puerto"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué tabla construye dinámicamente el switch gracias a DHCP Snooping para registrar qué MAC, IP, VLAN y puerto pertenecen a cada cliente legítimo?",
        opciones: ["La tabla ARP", "La base de datos de enlaces DHCP Snooping (DHCP Snooping Binding Table)", "La tabla de enrutamiento", "La tabla NAT"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando activa DHCP Snooping para la VLAN 10 además de habilitarlo globalmente?",
        opciones: ["ip dhcp snooping vlan 10", "vlan 10 snooping enable", "switchport dhcp trust 10", "dhcp protect vlan 10"],
        correcta: 0
      }
    ]
  },

  "intermedio-m4-v3": {
    titulo: "Intermedio | Módulo 4 - Video 3: Inspección Dinámica de ARP (DAI)",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M4V3-381",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué ataque de red bloquea la Inspección Dinámica de ARP (Dynamic ARP Inspection - DAI)?",
        opciones: ["ARP Spoofing / ARP Poisoning (ataques Man-in-the-Middle en la red local)", "Denegación de servicio DNS", "Saturación de enlaces WAN", "Escaneo de puertos TCP"],
        correcta: 0
      },
      {
        id: 2,
        pregunta: "¿De qué función previa depende DAI para validar si los paquetes ARP de los clientes son legítimos?",
        opciones: ["De OSPF", "De la base de datos generada por DHCP Snooping", "De NAT Overload", "De VTP"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué acción toma DAI cuando recibe una respuesta ARP en un puerto no confiable cuya relación IP-MAC no coincide con la tabla de DHCP Snooping?",
        opciones: ["La reenvía al router", "Descarta el paquete ARP y registra una alerta de seguridad", "Cambia la VLAN del puerto", "Apaga el switch"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando habilita la Inspección Dinámica de ARP en la VLAN 20?",
        opciones: ["ip arp inspection vlan 20", "arp protect vlan 20", "switchport arp inspect 20", "dai enable 20"],
        correcta: 0
      },
      {
        id: 5,
        pregunta: "¿Qué puertos deben configurarse con 'ip arp inspection trust'?",
        opciones: ["Los puertos de usuarios finales", "Los enlaces troncales hacia otros switches y routers", "Los puertos de impresoras", "Ningún puerto"],
        correcta: 1
      }
    ]
  },

  "intermedio-m4-v4": {
    titulo: "Intermedio | Módulo 4 - Video 4: BPDU Guard y Control de Tormentas",
    tiempoSegundos: 45,
    codigoDesbloqueo: "INT-M4V4-942",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué ocurre si un puerto con PortFast y BPDU Guard habilitados recibe una trama BPDU (por ejemplo, al conectar un switch no autorizado)?",
        opciones: ["El puerto se convierte en troncal", "BPDU Guard coloca inmediatamente el puerto en estado Err-disabled para proteger la topología STP", "El switch se reinicia", "Se desactiva PortFast automáticamente"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué comando activa BPDU Guard dentro de una interfaz de acceso específica?",
        opciones: ["spanning-tree bpduguard enable", "spanning-tree portfast disable", "switchport bpdu block", "no spanning-tree bpdu"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Qué función de Capa 2 limita el porcentaje de tráfico broadcast, multicast o unicast desconocido para evitar saturar el enlace?",
        opciones: ["Port Security", "Storm Control", "EtherChannel", "HSRP"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué función de STP evita que un puerto alternativo bloqueado pase erróneamente a Forwarding si deja de recibir BPDUs por un fallo unidireccional del cable?",
        opciones: ["PortFast", "Loop Guard", "UplinkFast", "DHCP Snooping"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué función de STP impide que un switch externo conectado a un puerto designado se convierta en el nuevo Root Bridge?",
        opciones: ["Root Guard", "BPDU Filter", "Port Security", "DAI"],
        correcta: 0
      }
    ]
  }
};