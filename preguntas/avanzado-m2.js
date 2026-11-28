export default {
  "avanzado-m2-v1": {
    titulo: "Avanzado | Módulo 2 - Video 1: Fundamentos de BGP (eBGP e iBGP)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "AVA-M2V1-624",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué tipo de protocolo de enrutamiento es BGP-4?",
        opciones: ["Estado de enlace (Link-State)", "Vector ruta (Path-Vector)", "Vector distancia puro", "Protocolo de gateway interior (IGP)"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué protocolo de transporte y puerto utiliza BGP para establecer sesiones con sus vecinos (peers)?",
        opciones: ["UDP puerto 520", "TCP puerto 179", "IP protocolo 89", "IP protocolo 88"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cuál es la diferencia entre una sesión eBGP y una sesión iBGP?",
        opciones: ["eBGP se establece entre routers de distintos Sistemas Autónomos (AS); iBGP entre routers del mismo AS", "iBGP cifra el tráfico y eBGP no", "eBGP solo soporta IPv6", "iBGP tiene Distancia Administrativa 20"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Cuáles son las Distancias Administrativas predeterminadas de eBGP e iBGP en Cisco IOS?",
        opciones: ["20 para eBGP y 200 para iBGP", "110 para eBGP y 90 para iBGP", "200 para eBGP y 20 para iBGP", "1 para eBGP y 5 para iBGP"],
        correcta: 0
      },
      {
        id: 5,
        pregunta: "¿En qué estado debe encontrarse una sesión BGP para confirmar que los routers están intercambiando rutas correctamente?",
        opciones: ["Active", "Idle", "Established", "OpenConfirm"],
        correcta: 2
      }
    ]
  },

  "avanzado-m2-v2": {
    titulo: "Avanzado | Módulo 2 - Video 2: Atributos de Ruta BGP y Selección de Mejor Camino",
    tiempoSegundos: 60,
    codigoDesbloqueo: "AVA-M2V2-837",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es el primer atributo que evalúa un router Cisco en el algoritmo de selección de mejor ruta BGP?",
        opciones: ["AS_PATH más corto", "Weight (Peso) más alto (atributo propietario de Cisco local al router)", "LOCAL_PREF más alto", "MED más bajo"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué atributo BGP se utiliza dentro de un mismo Sistema Autónomo para indicar a todos los routers internos cuál es el punto de salida preferido hacia Internet?",
        opciones: ["MED (Multi-Exit Discriminator)", "LOCAL_PREF (Local Preference)", "Origin", "Next-Hop"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cómo previene BGP los bucles de enrutamiento entre diferentes Sistemas Autónomos?",
        opciones: ["Mediante temporizadores Holddown", "Descartando cualquier anuncio de ruta que contenga su propio número de AS en el atributo AS_PATH", "Limitando el conteo a 15 saltos", "Usando el algoritmo Dijkstra"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando se usa dentro de una sesión iBGP para asegurar que el router de borde anuncie su propia IP como siguiente salto hacia los routers internos?",
        opciones: ["neighbor [ip] ebgp-multihop", "neighbor [ip] next-hop-self", "neighbor [ip] update-source", "neighbor [ip] default-originate"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite ver la tabla BGP completa con todas las rutas recibidas y sus atributos (Weight, LocPrf, Path)?",
        opciones: ["show ip route bgp", "show ip bgp", "show ip bgp summary", "show protocols bgp"],
        correcta: 1
      }
    ]
  },

  "avanzado-m2-v3": {
    titulo: "Avanzado | Módulo 2 - Video 3: Redistribución de Rutas entre Protocolos",
    tiempoSegundos: 60,
    codigoDesbloqueo: "AVA-M2V3-195",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué parámetro es obligatorio especificar al redistribuir rutas desde OSPF hacia EIGRP?",
        opciones: ["El Router ID", "La métrica semilla (seed metric) de 5 componentes (Bandwidth, Delay, Reliability, Load, MTU)", "La VLAN nativa", "El número de área"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué palabra clave debe incluirse al redistribuir redes en OSPF para que también se incluyan las subredes y no únicamente las redes con clase?",
        opciones: ["metric-type 1", "subnets", "include-all", "classless"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cuál es la diferencia entre las rutas externas OSPF Tipo 1 (O E1) y Tipo 2 (O E2)?",
        opciones: ["E1 suma el costo interno OSPF al costo externo; E2 mantiene fijo el costo externo sin sumar el costo interno", "E2 tiene menor Distancia Administrativa que E1", "E1 solo se usa para IPv6", "No existe diferencia en el cálculo de métrica"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Qué riesgo grave ocurre cuando se realiza redistribución mutua en dos puntos entre dos protocolos (por ejemplo, OSPF y EIGRP) sin filtrado?",
        opciones: ["Se apagan las interfaces Loopback", "Bucles de enrutamiento y realimentación de rutas (route feedback) debido a diferencias en la Distancia Administrativa", "Se borra la memoria Flash", "Se bloquea el acceso por consola"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué herramienta avanzada de Cisco IOS permite filtrar rutas y modificar sus atributos (como etiquetas o métricas) durante la redistribución?",
        opciones: ["DHCP Snooping", "Route-Maps", "Port Security", "CDP"],
        correcta: 1
      }
    ]
  },

  "avanzado-m2-v4": {
    titulo: "Avanzado | Módulo 2 - Video 4: Enrutamiento Basado en Políticas (PBR)",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M2V4-462",
    variaciones: [
      {
        id: 1,
        pregunta: "¿En qué se diferencia Policy-Based Routing (PBR) del enrutamiento tradicional?",
        opciones: ["PBR solo funciona en switches de Capa 2", "PBR permite tomar decisiones de reenvío basadas en la IP de origen, puerto o aplicación antes de consultar la tabla de enrutamiento normal", "PBR elimina la necesidad de direcciones IP", "PBR solo enruta tráfico multicast"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿En qué dirección se aplica un Route-Map de PBR sobre una interfaz de router?",
        opciones: ["Únicamente en el tráfico entrante (ip policy route-map [nombre])", "Únicamente en el tráfico saliente", "En ambos sentidos", "En el modo de configuración de línea VTY"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Qué cláusula dentro de un Route-Map define qué paquetes coinciden con la política mediante una ACL o longitud de paquete?",
        opciones: ["set", "match", "permit", "action"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué ocurre con un paquete si no coincide con ninguna sentencia 'permit' dentro de un Route-Map aplicado con PBR?",
        opciones: ["Se descarta inmediatamente", "Se reenvía normalmente utilizando la tabla de enrutamiento estándar del router", "Se devuelve al remitente con un error ICMP", "Se envía por broadcast"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite verificar cuántos paquetes han coincidido con cada regla de una política PBR activa?",
        opciones: ["show ip route", "show route-map", "show ip policy", "show access-lists"],
        correcta: 1
      }
    ]
  }
};