export default {
  "basico-m1-v1": {
    titulo: "Básico | Módulo 1 - Video 1: Modelo OSI y Direccionamiento IP",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M1V1-842",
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
  },

  "basico-m1-v2": {
    titulo: "Básico | Módulo 1 - Video 2: Subnetting y Máscaras de Subred",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M1V2-519",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuántas direcciones IP utilizables para hosts tiene una subred con prefijo /26?",
        opciones: ["64 hosts", "62 hosts", "30 hosts", "126 hosts"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es la dirección de Broadcast de la red 192.168.1.0/24?",
        opciones: ["192.168.1.1", "192.168.1.254", "192.168.1.255", "192.168.0.255"],
        correcta: 2
      },
      {
        id: 3,
        pregunta: "¿Qué prefijo CIDR se utiliza habitualmente en enlaces punto a punto entre dos routers para ahorrar direcciones IP?",
        opciones: ["/24", "/28", "/30", "/16"],
        correcta: 2
      },
      {
        id: 4,
        pregunta: "¿Cuántos bits tiene una dirección IPv4 completa?",
        opciones: ["16 bits", "32 bits", "64 bits", "128 bits"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Cuál es la máscara de subred equivalente a un prefijo /27?",
        opciones: ["255.255.255.192", "255.255.255.224", "255.255.255.240", "255.255.255.248"],
        correcta: 1
      }
    ]
  },

  "basico-m1-v3": {
    titulo: "Básico | Módulo 1 - Video 3: Protocolos TCP, UDP y Puertos",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M1V3-735",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la diferencia principal entre TCP y UDP?",
        opciones: ["TCP es orientado a la conexión y garantiza la entrega; UDP es no orientado a la conexión y más rápido", "UDP es más seguro que TCP", "TCP solo funciona en redes locales", "UDP garantiza el orden de los paquetes"],
        correcta: 0
      },
      {
        id: 2,
        pregunta: "¿Qué puerto utiliza por defecto el protocolo HTTPS para navegación web segura?",
        opciones: ["Puerto 80", "Puerto 22", "Puerto 443", "Puerto 53"],
        correcta: 2
      },
      {
        id: 3,
        pregunta: "¿Cómo se denomina el proceso de inicio de sesión de 3 pasos en TCP?",
        opciones: ["Three-Way Handshake (SYN, SYN-ACK, ACK)", "ARP Request", "DHCP DORA", "Ping Flood"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Qué utilidad de red utiliza mensajes Echo Request y Echo Reply del protocolo ICMP?",
        opciones: ["Tracert", "Ping", "Nslookup", "Netstat"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué protocolo resuelve una dirección IPv4 conocida a su dirección física MAC dentro de una red local?",
        opciones: ["DNS", "DHCP", "ARP", "NAT"],
        correcta: 2
      }
    ]
  },

  "basico-m1-v4": {
    titulo: "Básico | Módulo 1 - Video 4: Comandos Básicos en Cisco IOS",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M1V4-628",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué comando permite ingresar al modo de configuración global desde el modo privilegiado (#)?",
        opciones: ["enable", "configure terminal", "interface g0/0", "setup"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué comando se usa dentro de una interfaz de router para encenderla administrativamente?",
        opciones: ["enable interface", "no shutdown", "interface up", "start"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando cifra todas las contraseñas en texto plano dentro del archivo running-config?",
        opciones: ["enable secret", "service password-encryption", "crypto password", "encrypt all"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando muestra de forma resumida el estado físico, protocolo y dirección IP de todas las interfaces del router?",
        opciones: ["show running-config", "show ip interface brief", "show version", "show interfaces status"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando evita que el router intente traducir un comando mal escrito como si fuera un nombre de dominio DNS?",
        opciones: ["no ip routing", "no ip domain-lookup", "no dns", "terminal no monitor"],
        correcta: 1
      }
    ]
  }
};