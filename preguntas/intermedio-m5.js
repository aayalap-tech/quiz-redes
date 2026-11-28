export default {
  "intermedio-m5-v1": {
    titulo: "Intermedio | Módulo 5 - Video 1: Arquitectura WLAN, WLC y CAPWAP",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M5V1-615",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué protocolo utilizan los puntos de acceso ligeros (Lightweight AP) para comunicarse con un Controlador LAN Inalámbrico (WLC)?",
        opciones: ["SNMP", "CAPWAP (Control And Provisioning of Wireless Access Points)", "OSPF", "TACACS+"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué puertos UDP utiliza el protocolo CAPWAP para sus túneles de control y de datos?",
        opciones: ["UDP 67 y 68", "UDP 5246 y 5247", "UDP 161 y 162", "UDP 514 y 515"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cómo se denominan los tres canales que no se solapan entre sí en la banda Wi-Fi de 2.4 GHz?",
        opciones: ["Canales 1, 5 y 10", "Canales 1, 6 y 11", "Canales 2, 7 y 12", "Canales 36, 40 y 44"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cuál es la principal ventaja de la banda de 5 GHz frente a la de 2.4 GHz?",
        opciones: ["Mayor alcance a través de paredes gruesas", "Mayor cantidad de canales sin solapamiento, menos interferencias y mayores velocidades de transmisión", "Menor consumo de batería en todos los dispositivos", "Compatibilidad con equipos de hace 20 años"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué modo de operación permite a un AP ligero en una sucursal remota seguir conmutando tráfico local si pierde conexión con el WLC central?",
        opciones: ["Modo Monitor", "Modo FlexConnect", "Modo Sniffer", "Modo Rogue Detector"],
        correcta: 1
      }
    ]
  },

  "intermedio-m5-v2": {
    titulo: "Intermedio | Módulo 5 - Video 2: Seguridad Inalámbrica WPA2 y WPA3",
    tiempoSegundos: 45,
    codigoDesbloqueo: "INT-M5V2-248",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué protocolo de cifrado robusto es el estándar en WPA2?",
        opciones: ["WEP", "TKIP", "AES-CCMP", "DES"],
        correcta: 2
      },
      {
        id: 2,
        pregunta: "¿Qué diferencia existe entre WPA2-Personal (PSK) y WPA2-Enterprise (802.1X)?",
        opciones: ["Personal no cifra los datos", "Personal usa una única contraseña compartida para todos; Enterprise autentica a cada usuario individualmente contra un servidor RADIUS", "Enterprise solo funciona en 2.4 GHz", "Personal requiere certificados digitales"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué protocolo reemplaza al intercambio de 4 vías vulnerable en WPA3-Personal para proteger contra ataques de diccionario fuera de línea?",
        opciones: ["TKIP", "SAE (Simultaneous Authentication of Equals)", "CHAP", "PAP"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué protocolo de autenticación se utiliza en las redes inalámbricas empresariales (802.1X) para validar credenciales?",
        opciones: ["DHCP", "RADIUS", "NTP", "Syslog"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué función ofrece WPA3 en redes Wi-Fi abiertas (Enhanced Open) mediante OWE?",
        opciones: ["Elimina la necesidad de tener un router", "Cifra individualmente el tráfico entre cada cliente y el AP incluso sin contraseña", "Aumenta la potencia de la antena", "Bloquea el acceso a páginas HTTPS"],
        correcta: 1
      }
    ]
  },

  "intermedio-m5-v3": {
    titulo: "Intermedio | Módulo 5 - Video 3: Sincronización de Tiempo con NTP y Syslog",
    tiempoSegundos: 45,
    codigoDesbloqueo: "INT-M5V3-873",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Por qué es crítico configurar NTP (Network Time Protocol) en todos los routers y switches de una red?",
        opciones: ["Para acelerar el enrutamiento OSPF", "Para que los registros de eventos (logs) y certificados tengan exactamente la misma hora y fecha al auditar fallos", "Para asignar direcciones IP", "Para calcular el ancho de banda"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué puerto UDP utiliza el protocolo NTP?",
        opciones: ["UDP 53", "UDP 123", "UDP 161", "UDP 514"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué puerto UDP utiliza por defecto un servidor Syslog para recibir los mensajes de registro de los dispositivos de red?",
        opciones: ["UDP 69", "UDP 123", "UDP 514", "UDP 22"],
        correcta: 2
      },
      {
        id: 4,
        pregunta: "¿Cuál es el nivel de severidad más crítico (nivel 0) en los mensajes Syslog de Cisco?",
        opciones: ["Debugging (7)", "Informational (6)", "Emergencies (0)", "Warnings (4)"],
        correcta: 2
      },
      {
        id: 5,
        pregunta: "¿Qué comando envía los mensajes Syslog de un router hacia un servidor externo con IP 192.168.10.50?",
        opciones: ["syslog server 192.168.10.50", "logging host 192.168.10.50", "ntp server 192.168.10.50", "snmp-server host 192.168.10.50"],
        correcta: 1
      }
    ]
  },

  "intermedio-m5-v4": {
    titulo: "Intermedio | Módulo 5 - Video 4: Monitoreo de Red con SNMP y CDP/LLDP",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M5V4-319",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la diferencia principal entre SNMPv2c y SNMPv3?",
        opciones: ["SNMPv3 solo funciona en switches", "SNMPv3 incorpora autenticación de usuarios y cifrado de paquetes, mientras SNMPv2c envía cadenas de comunidad en texto plano", "SNMPv2c es más moderno que SNMPv3", "SNMPv3 no usa MIBs"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué puerto UDP utiliza el agente SNMP para recibir consultas de monitoreo y qué puerto usa para enviar alertas (Traps)?",
        opciones: ["161 para consultas y 162 para Traps", "514 para consultas y 515 para Traps", "80 para consultas y 443 para Traps", "67 para consultas y 68 para Traps"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Qué protocolo estándar abierto permite descubrir información de dispositivos vecinos directamente conectados (como marca, modelo y puerto) en redes multivendor?",
        opciones: ["CDP", "LLDP (Link Layer Discovery Protocol)", "VTP", "HSRP"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Por qué se recomienda desactivar CDP en las interfaces que conectan hacia el proveedor de Internet (ISP) o redes externas?",
        opciones: ["Porque consume mucho ancho de banda", "Para evitar filtrar información sensible del equipo (versión de IOS, modelo e IP) a terceros", "Porque bloquea el tráfico NAT", "Porque impide usar SSH"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite ver la lista de equipos Cisco vecinos directamente conectados junto con sus interfaces locales y remotas?",
        opciones: ["show ip arp", "show cdp neighbors", "show ip route", "show vlan brief"],
        correcta: 1
      }
    ]
  }
};