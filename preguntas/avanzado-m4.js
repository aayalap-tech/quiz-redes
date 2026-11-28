export default {
  "avanzado-m4-v1": {
    titulo: "Avanzado | Módulo 4 - Video 1: Arquitectura AAA, TACACS+ y RADIUS",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M4V1-438",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué significan las siglas AAA en seguridad de redes?",
        opciones: ["Acceso, Alerta y Auditoría", "Autenticación, Autorización y Contabilidad (Accounting)", "Análisis, Aislamiento y Administración", "Aprobación, Asignación y Archivo"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es una diferencia clave entre TACACS+ y RADIUS?",
        opciones: ["TACACS+ usa UDP y RADIUS usa TCP", "TACACS+ cifra todo el paquete completo y separa Autenticación, Autorización y Contabilidad; RADIUS cifra solo la contraseña y combina Autenticación con Autorización", "RADIUS es propietario de Cisco", "TACACS+ no soporta contabilidad de comandos"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué protocolo de transporte y puerto utiliza TACACS+?",
        opciones: ["UDP puerto 1812", "TCP puerto 49", "UDP puerto 161", "TCP puerto 22"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Para qué escenario se recomienda especialmente TACACS+ frente a RADIUS?",
        opciones: ["Para autenticar usuarios Wi-Fi", "Para administrar el acceso de ingenieros a routers y switches, permitiendo autorizar y auditar cada comando individual ejecutado", "Para asignar direcciones IP", "Para cifrar túneles VPN"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando global es el primer paso obligatorio para habilitar la arquitectura AAA en Cisco IOS?",
        opciones: ["aaa enable", "aaa new-model", "enable secret aaa", "tacacs-server enable"],
        correcta: 1
      }
    ]
  },

  "avanzado-m4-v2": {
    titulo: "Avanzado | Módulo 4 - Video 2: Control de Acceso Basado en Puertos (IEEE 802.1X)",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M4V2-851",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué problema de seguridad física resuelve el estándar IEEE 802.1X en los switches de acceso?",
        opciones: ["Evita cortes de energía", "Impide que un dispositivo no autenticado obtenga acceso a la red al conectarse a un puerto de pared o Wi-Fi", "Aumenta la velocidad del puerto a 10 Gbps", "Reemplaza el cableado UTP"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuáles son los tres componentes/roles que intervienen en una autenticación 802.1X?",
        opciones: ["Router, Switch y Firewall", "Suplicante (cliente), Autenticador (switch o WLC) y Servidor de Autenticación (RADIUS)", "Master, Slave y Backup", "Admin, User y Guest"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué protocolo encapsula los mensajes de autenticación entre el Suplicante y el Autenticador en Capa 2?",
        opciones: ["EAPOL (Extensible Authentication Protocol over LAN)", "CDP", "LLDP", "VTP"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Qué tráfico es el único permitido en un puerto 802.1X mientras el cliente aún no se ha autenticado?",
        opciones: ["Tráfico HTTP", "Únicamente tráfico EAPOL, CDP y STP", "Tráfico ICMP (Ping)", "Tráfico DNS"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué mecanismo se utiliza como respaldo en puertos 802.1X para dispositivos sin cliente suplicante (como impresoras o cámaras IP)?",
        opciones: ["Telnet", "MAB (MAC Authentication Bypass)", "NAT Estático", "RIPv2"],
        correcta: 1
      }
    ]
  },

  "avanzado-m4-v3": {
    titulo: "Avanzado | Módulo 4 - Video 3: Zone-Based Policy Firewall (ZBFW)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "AVA-M4V3-269",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cómo funciona un firewall con inspección de estado (Stateful Firewall) como Zone-Based Policy Firewall?",
        opciones: ["Bloquea todo el tráfico saliente", "Inspecciona los flujos de sesión activos y permite automáticamente el tráfico de retorno correspondiente a conexiones legítimas iniciadas desde el interior", "Filtra únicamente por dirección MAC", "No requiere reglas de seguridad"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "En Zone-Based Firewall, ¿qué ocurre de forma predeterminada con el tráfico entre dos interfaces que pertenecen a zonas de seguridad diferentes si no se ha configurado un 'zone-pair'?",
        opciones: ["Se permite todo el tráfico", "Se bloquea todo el tráfico por defecto", "Se cifra automáticamente", "Se redirige a la zona Self"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué representa la zona especial llamada 'self' en Zone-Based Policy Firewall?",
        opciones: ["La red de invitados", "El propio router (tráfico destinado a o generado por las interfaces del router, como SSH, OSPF o pings hacia el router)", "La interfaz hacia Internet", "Los servidores DMZ"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué acción dentro de un 'policy-map type inspect' permite el tráfico y crea una entrada en la tabla de estado para permitir su respuesta?",
        opciones: ["pass", "inspect", "drop", "permit"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué ocurre con el tráfico entre una interfaz asignada a una zona y otra interfaz que NO pertenece a ninguna zona?",
        opciones: ["Se permite normalmente", "Es bloqueado por el firewall (no se permite tráfico entre interfaces con zona y sin zona)", "Se convierte en tráfico multicast", "Reinicia el router"],
        correcta: 1
      }
    ]
  },

  "avanzado-m4-v4": {
    titulo: "Avanzado | Módulo 4 - Video 4: Hardening de Plano de Control (CoPP) y Seguridad IOS",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M4V4-914",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué plano del router procesa los protocolos de enrutamiento (OSPF/BGP), SSH, SNMP y paquetes dirigidos a la CPU del equipo?",
        opciones: ["Plano de Datos (Data Plane)", "Plano de Control (Control Plane)", "Plano Físico", "Plano Óptico"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué función cumple Control Plane Policing (CoPP)?",
        opciones: ["Limita la velocidad de descarga de los usuarios", "Protege la CPU del router contra ataques DoS aplicando políticas de QoS (rate-limiting) al tráfico destinado al plano de control", "Bloquea puertos USB", "Cifra la memoria NVRAM"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué función de seguridad valida que la dirección IP de origen de un paquete entrante tenga una ruta de regreso válida por esa misma interfaz para frenar ataques de IP Spoofing?",
        opciones: ["DHCP Snooping", "uRPF (Unicast Reverse Path Forwarding)", "PortFast", "LLDP"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando protege el archivo de imagen de Cisco IOS y la configuración de inicio contra borrados accidentales o maliciosos?",
        opciones: ["service password-encryption", "secure boot-image y secure boot-config", "enable secret", "no ip http server"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando se configura en las líneas VTY para restringir el acceso SSH únicamente a las direcciones IP definidas en la ACL 99?",
        opciones: ["ip access-group 99 in", "access-class 99 in", "ip ssh acl 99", "permit host 99"],
        correcta: 1
      }
    ]
  }
};