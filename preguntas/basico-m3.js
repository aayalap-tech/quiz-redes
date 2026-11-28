export default {
  "basico-m3-v1": {
    titulo: "Básico | Módulo 3 - Video 1: Tabla de Enrutamiento y Rutas Estáticas",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M3V1-418",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué código en la tabla de enrutamiento de Cisco identifica una ruta estática?",
        opciones: ["C", "L", "S", "R"],
        correcta: 2
      },
      {
        id: 2,
        pregunta: "¿Cuál es la sintaxis correcta para configurar una ruta estática hacia la red 10.0.0.0/8 usando la IP de siguiente salto 192.168.1.2?",
        opciones: ["ip route 10.0.0.0 255.0.0.0 192.168.1.2", "route add 10.0.0.0 192.168.1.2", "ip static 10.0.0.0 255.0.0.0 192.168.1.2", "ip route 192.168.1.2 10.0.0.0 255.0.0.0"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Cuál es la Distancia Administrativa predeterminada de una ruta estática estándar?",
        opciones: ["0", "1", "90", "110"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando permite visualizar la tabla de enrutamiento completa en un router Cisco?",
        opciones: ["show ip interface brief", "show ip route", "show protocols", "show arp"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué significan los códigos 'C' y 'L' en la tabla de enrutamiento?",
        opciones: ["Configurada y Local", "Conectada directamente y Local (IP exacta de la interfaz)", "Central y LAN", "Compartida y Libre"],
        correcta: 1
      }
    ]
  },

  "basico-m3-v2": {
    titulo: "Básico | Módulo 3 - Video 2: Ruta Estática por Defecto y Flotante",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M3V2-827",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué dirección de red y máscara se utilizan para configurar una ruta estática por defecto (Default Route)?",
        opciones: ["255.255.255.255 0.0.0.0", "0.0.0.0 0.0.0.0", "127.0.0.1 255.0.0.0", "192.168.0.0 255.255.0.0"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cómo aparece identificada una ruta estática por defecto en la tabla de enrutamiento?",
        opciones: ["D*", "S*", "O*", "C*"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cómo se configura una ruta estática flotante para que actúe únicamente como respaldo de una ruta principal?",
        opciones: ["Con el comando backup route", "Asignándole una Distancia Administrativa mayor que la ruta principal", "Apagando la interfaz de respaldo", "Usando una máscara /32"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "Si tienes una ruta principal con Distancia Administrativa 1, ¿qué valor debes poner al final de la ruta estática flotante?",
        opciones: ["0", "1", "5", "Cualquier valor mayor a 1 (por ejemplo, 5 o 10)"],
        correcta: 3
      },
      {
        id: 5,
        pregunta: "¿En qué escenario es más común utilizar una ruta estática por defecto?",
        opciones: ["En routers centrales con miles de rutas", "En routers de borde que conectan una red empresarial hacia el ISP (Internet)", "Entre dos switches de capa 2", "Para bloquear el tráfico hacia Internet"],
        correcta: 1
      }
    ]
  },

  "basico-m3-v3": {
    titulo: "Básico | Módulo 3 - Video 3: Enrutamiento Dinámico con RIPv2",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M3V3-163",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué métrica utiliza RIPv2 para determinar la mejor ruta hacia un destino?",
        opciones: ["Ancho de banda", "Retardo", "Conteo de saltos (routers)", "Costo"],
        correcta: 2
      },
      {
        id: 2,
        pregunta: "¿Cuál es el límite máximo de saltos válidos en RIPv2 antes de considerar una red inalcanzable?",
        opciones: ["10 saltos", "15 saltos", "30 saltos", "255 saltos"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando desactiva la sumarización automática de redes con clase en RIPv2?",
        opciones: ["no auto-summary", "version 2", "passive-interface default", "no ip classless"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Cuál es la Distancia Administrativa predeterminada del protocolo RIP?",
        opciones: ["90", "100", "110", "120"],
        correcta: 3
      },
      {
        id: 5,
        pregunta: "¿Para qué sirve el comando 'passive-interface g0/0' dentro de la configuración de RIP?",
        opciones: ["Apaga la interfaz física", "Evita que se envíen actualizaciones de enrutamiento hacia la red LAN de usuarios", "Bloquea el tráfico de datos de los usuarios", "Convierte la interfaz en troncal"],
        correcta: 1
      }
    ]
  },

  "basico-m3-v4": {
    titulo: "Básico | Módulo 3 - Video 4: Introducción a OSPF de Área Única",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M3V4-549",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué tipo de protocolo de enrutamiento es OSPF?",
        opciones: ["Vector distancia", "Estado de enlace (Link-State)", "Vector ruta", "Enrutamiento estático"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué número de área es obligatorio utilizar como área troncal (Backbone) en OSPF?",
        opciones: ["Área 1", "Área 0", "Área 10", "Área 255"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué tipo de máscara utiliza el comando 'network' dentro de la configuración de OSPF?",
        opciones: ["Máscara de subred estándar", "Máscara Wildcard (inversa)", "Prefijo CIDR", "Máscara de clase"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cuál es la máscara Wildcard equivalente a una máscara de subred 255.255.255.0 (/24)?",
        opciones: ["0.0.0.255", "255.255.255.0", "0.0.255.255", "0.0.0.0"],
        correcta: 0
      },
      {
        id: 5,
        pregunta: "¿Cuál es la Distancia Administrativa predeterminada de OSPF?",
        opciones: ["90", "100", "110", "120"],
        correcta: 2
      }
    ]
  }
};