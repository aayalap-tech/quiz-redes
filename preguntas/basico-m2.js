export default {
  "basico-m2-v1": {
    titulo: "Básico | Módulo 2 - Video 1: Creación y Asignación de VLANs",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M2V1-714",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es el propósito principal de implementar VLANs en un switch?",
        opciones: ["Aumentar la velocidad física de los puertos", "Segmentar lógicamente una red y dividir dominios de broadcast", "Asignar direcciones IP públicas automáticamente", "Reemplazar la función de un firewall"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué comando crea la VLAN 10 desde el modo de configuración global en Cisco IOS?",
        opciones: ["interface vlan 10", "switchport access vlan 10", "vlan 10", "ip vlan 10"],
        correcta: 2
      },
      {
        id: 3,
        pregunta: "¿En qué VLAN se encuentran asignados por defecto todos los puertos de un switch Cisco nuevo?",
        opciones: ["VLAN 0", "VLAN 1", "VLAN 100", "VLAN 999"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando configura un puerto de switch para que pertenezca exclusivamente a una VLAN de usuario?",
        opciones: ["switchport mode trunk", "switchport mode access", "switchport nonegotiate", "no switchport"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite verificar el resumen de VLANs creadas y los puertos asignados a cada una?",
        opciones: ["show ip route", "show vlan brief", "show interfaces trunk", "show running-config vlan"],
        correcta: 1
      }
    ]
  },

  "basico-m2-v2": {
    titulo: "Básico | Módulo 2 - Video 2: Enlaces Troncales (Trunk) y 802.1Q",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M2V2-392",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué estándar IEEE se utiliza para etiquetar tramas de múltiples VLANs en un enlace troncal?",
        opciones: ["IEEE 802.11", "IEEE 802.3af", "IEEE 802.1Q", "IEEE 802.1X"],
        correcta: 2
      },
      {
        id: 2,
        pregunta: "¿Qué ocurre con el tráfico que pertenece a la VLAN nativa en un enlace troncal 802.1Q?",
        opciones: ["Se bloquea automáticamente", "Viaja sin etiqueta (untagged) a través del enlace troncal", "Se cifra con AES-256", "Se envía únicamente por broadcast"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando fuerza una interfaz de switch a operar como enlace troncal?",
        opciones: ["switchport mode access", "switchport mode trunk", "switchport trunk allowed", "trunk on"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando cambia la VLAN nativa de un puerto troncal a la VLAN 99?",
        opciones: ["switchport access vlan 99", "switchport trunk native vlan 99", "vlan 99 native", "switchport native 99"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando muestra únicamente las interfaces que están operando como enlaces troncales?",
        opciones: ["show vlan brief", "show interfaces trunk", "show ip interface brief", "show cdp neighbors"],
        correcta: 1
      }
    ]
  },

  "basico-m2-v3": {
    titulo: "Básico | Módulo 2 - Video 3: Enrutamiento Inter-VLAN (Router-on-a-Stick)",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M2V3-608",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Por qué se necesita un dispositivo de Capa 3 para comunicar dos VLANs diferentes?",
        opciones: ["Porque los switches no tienen memoria RAM", "Porque cada VLAN pertenece a una subred IP distinta", "Porque el cableado UTP no soporta dos VLANs", "Porque las direcciones MAC se repiten entre VLANs"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "En el método Router-on-a-Stick, ¿qué comando crea la subinterfaz para la VLAN 20 en GigabitEthernet0/0?",
        opciones: ["interface g0/0 vlan 20", "interface g0/0.20", "subinterface g0/0 20", "interface vlan 20"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando es obligatorio configurar dentro de una subinterfaz del router antes de asignarle su dirección IP?",
        opciones: ["switchport mode trunk", "encapsulation dot1Q [id-vlan]", "no switchport", "ip routing"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cómo debe estar configurado el puerto del switch que se conecta al router en un esquema Router-on-a-Stick?",
        opciones: ["En modo acceso en la VLAN 1", "En modo troncal (trunk)", "Con Port Security deshabilitado", "En modo half-duplex"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué dirección IP se configura normalmente en cada subinterfaz del router?",
        opciones: ["La dirección de red", "La dirección de broadcast", "La puerta de enlace predeterminada (Default Gateway) de esa VLAN", "La IP del servidor DNS"],
        correcta: 2
      }
    ]
  },

  "basico-m2-v4": {
    titulo: "Básico | Módulo 2 - Video 4: Seguridad de Puertos (Port Security)",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M2V4-951",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué requisito previo debe cumplir un puerto de switch antes de activar Port Security?",
        opciones: ["Estar en modo trunk", "Estar configurado explícitamente en modo acceso (switchport mode access)", "Tener una dirección IP asignada", "Estar apagado con shutdown"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es el modo de violación predeterminado en Cisco Port Security cuando se conecta una MAC no autorizada?",
        opciones: ["Protect", "Restrict", "Shutdown", "Alert"],
        correcta: 2
      },
      {
        id: 3,
        pregunta: "¿Qué parámetro de Port Security permite que el switch aprenda dinámicamente la MAC conectada y la guarde en la running-config?",
        opciones: ["mac-address auto", "mac-address sticky", "mac-address learn", "mac-address static"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿En qué estado queda un puerto cuando ocurre una violación en modo Shutdown?",
        opciones: ["Up/Up", "Administratively down", "Err-disabled", "Standby"],
        correcta: 2
      },
      {
        id: 5,
        pregunta: "¿Qué secuencia de comandos reactiva un puerto bloqueado por Port Security tras desconectar el equipo no autorizado?",
        opciones: ["reload", "shutdown y luego no shutdown", "clear mac address-table", "no switchport port-security"],
        correcta: 1
      }
    ]
  }
};