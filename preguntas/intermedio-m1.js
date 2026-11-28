export default {
  "intermedio-m1-v1": {
    titulo: "Intermedio | Módulo 1 - Video 1: Subnetting de Máscara Variable (VLSM)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "INT-M1V1-482",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la ventaja principal de aplicar VLSM frente al subnetting tradicional (FLSM)?",
        opciones: ["Simplifica las tablas ARP", "Evita el desperdicio de direcciones IP ajustando el tamaño de cada subred a la cantidad real de hosts", "Elimina la necesidad de usar puertas de enlace", "Permite usar direcciones IP privadas en Internet sin NAT"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "Al diseñar un esquema de direccionamiento con VLSM, ¿en qué orden se deben asignar las subredes?",
        opciones: ["De la subred con menos hosts a la de más hosts", "De la subred con mayor requerimiento de hosts a la de menor requerimiento", "En orden alfabético según el nombre de la VLAN", "De forma aleatoria"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué prefijo CIDR es el más adecuado para una subred que requiere exactamente 50 hosts utilizables?",
        opciones: ["/27 (30 hosts)", "/26 (62 hosts)", "/25 (126 hosts)", "/28 (14 hosts)"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "Si tienes el bloque 172.16.10.0/24 y asignas primero una subred /25 (172.16.10.0/25), ¿cuál es la primera dirección de red disponible para la siguiente subred?",
        opciones: ["172.16.10.64", "172.16.10.128", "172.16.10.127", "172.16.10.255"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Cuántos bits de host se necesitan reservar como mínimo para cubrir una subred de 120 empleados?",
        opciones: ["6 bits (62 hosts)", "7 bits (126 hosts)", "8 bits (254 hosts)", "5 bits (30 hosts)"],
        correcta: 1
      }
    ]
  },

  "intermedio-m1-v2": {
    titulo: "Intermedio | Módulo 1 - Video 2: Sumarización de Rutas (Route Summarization)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "INT-M1V2-915",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es el objetivo principal de configurar rutas sumarizadas en una red empresarial?",
        opciones: ["Aumentar la velocidad de los enlaces físicos", "Reducir el tamaño de la tabla de enrutamiento y minimizar el consumo de CPU y memoria en los routers", "Cifrar las actualizaciones de enrutamiento", "Bloquear el tráfico multicast"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es la ruta sumarizada óptima que engloba exactamente las redes 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24 y 192.168.3.0/24?",
        opciones: ["192.168.0.0/23", "192.168.0.0/22", "192.168.0.0/21", "192.168.0.0/16"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué ocurre si un router recibe un paquete cuyo destino coincide con una ruta sumarizada y también con una ruta más específica (/28)?",
        opciones: ["Descarta el paquete por ambigüedad", "Usa la ruta más específica (/28) debido a la regla de coincidencia de prefijo más largo", "Usa siempre la ruta sumarizada", "Envía el paquete por ambas rutas"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cómo se calcula el prefijo de una ruta sumarizada?",
        opciones: ["Sumando todos los octetos", "Contando de izquierda a derecha cuántos bits coinciden exactamente en todas las redes a resumir", "Dividiendo la máscara original entre dos", "Restando 8 bits al prefijo original"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué se recomienda configurar en el router que anuncia una ruta sumarizada para evitar bucles de enrutamiento hacia subredes inexistentes dentro del resumen?",
        opciones: ["Una ruta estática hacia la interfaz Null0", "Apagar el protocolo OSPF", "Deshabilitar el comando ip routing", "Activar Port Security"],
        correcta: 0
      }
    ]
  },

  "intermedio-m1-v3": {
    titulo: "Intermedio | Módulo 1 - Video 3: Fundamentos y Direccionamiento IPv6",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M1V3-347",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuántos bits de longitud tiene una dirección IPv6 y en qué formato numérico se representa?",
        opciones: ["64 bits en decimal", "128 bits en hexadecimal", "128 bits en octal", "256 bits en hexadecimal"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué tipo de dirección IPv6 comienza siempre con el prefijo FE80::/10 y solo es válida dentro del enlace local?",
        opciones: ["Global Unicast", "Unique Local", "Link-Local", "Multicast"],
        correcta: 2
      },
      {
        id: 3,
        pregunta: "¿Cuántas veces se puede utilizar la doble dos puntos (::) para comprimir bloques de ceros en una misma dirección IPv6?",
        opciones: ["Tantas veces como bloques de ceros existan", "Únicamente una vez por dirección", "Dos veces como máximo", "Nunca"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué tipo de tráfico desaparece por completo en IPv6 al ser reemplazado por Multicast y Anycast?",
        opciones: ["Unicast", "Broadcast", "Tráfico ICMP", "Tráfico TCP"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando global es obligatorio ejecutar en un router Cisco para habilitar el reenvío de paquetes IPv6?",
        opciones: ["ip routing", "ipv6 unicast-routing", "ipv6 enable", "router ipv6"],
        correcta: 1
      }
    ]
  },

  "intermedio-m1-v4": {
    titulo: "Intermedio | Módulo 1 - Video 4: SLAAC, EUI-64 y Enrutamiento IPv6",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M1V4-620",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué método permite a un host IPv6 autoconfigurarse una dirección Global Unicast sin necesidad de un servidor DHCPv6?",
        opciones: ["ARP", "SLAAC (Stateless Address Autoconfiguration)", "NAT64", "RARP"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué valor hexadecimal de 16 bits se inserta en el centro de una dirección MAC de 48 bits al generar un ID de interfaz mediante EUI-64?",
        opciones: ["FFFF", "FFFE", "0000", "FE80"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué mensajes del protocolo ICMPv6 utiliza un cliente para descubrir routers en su red local y obtener el prefijo IPv6?",
        opciones: ["Echo Request y Echo Reply", "Router Solicitation (RS) y Router Advertisement (RA)", "DHCP Discover y Offer", "ARP Request y Reply"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cuál es la dirección IPv6 equivalente a la ruta por defecto 0.0.0.0/0 de IPv4?",
        opciones: ["FE80::/10", "::/0", "::1/128", "FF02::1"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite verificar las direcciones IPv6 asignadas y el estado de las interfaces en un router Cisco?",
        opciones: ["show ip interface brief", "show ipv6 interface brief", "show ipv6 route", "show running-config ipv6"],
        correcta: 1
      }
    ]
  }
};