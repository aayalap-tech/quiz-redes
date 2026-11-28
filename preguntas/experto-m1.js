module.exports = {
  "experto-m1-v1": {
    titulo: "Experto - M1 Video 1: Fundamentos de eBGP e iBGP",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M1V1-901",
    preguntas: [
      {
        id: "exp_m1v1_1",
        pregunta: "¿Cuál es la principal diferencia de vecindad entre eBGP e iBGP?",
        opciones: [
          "eBGP se establece entre distintos Sistemas Autónomos (AS) e iBGP dentro del mismo AS",
          "iBGP usa el puerto TCP 179 y eBGP utiliza UDP 520",
          "eBGP requiere malla completa obligatoria entre todos los routers de Internet",
          "iBGP modifica el atributo AS_PATH al anunciar prefijos internos"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v1_2",
        pregunta: "¿Qué protocolo de transporte y puerto utiliza BGP para establecer sesiones entre pares?",
        opciones: [
          "TCP puerto 179",
          "UDP puerto 179",
          "IP protocolo 89",
          "TCP puerto 443"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v1_3",
        pregunta: "¿Por qué iBGP exige una topología Full-Mesh (malla completa) o Route Reflectors?",
        opciones: [
          "Porque un router iBGP no reenvía rutas aprendidas de un vecino iBGP hacia otro vecino iBGP para evitar bucles",
          "Porque BGP no soporta métricas de ancho de banda en enlaces internos",
          "Porque el TTL de los paquetes iBGP siempre es igual a 1",
          "Porque sin malla completa no funciona la autenticación MD5"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v1_4",
        pregunta: "¿Qué valor de TTL por defecto tienen los paquetes de sesión en eBGP directamente conectados?",
        opciones: [
          "1 (requiriendo ebgp-multihop si se usan interfaces Loopback)",
          "255",
          "64",
          "128"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v1_5",
        pregunta: "¿En qué estado de la máquina de estados BGP se intercambian mensajes UPDATE con las rutas de red?",
        opciones: [
          "Established",
          "OpenConfirm",
          "Active",
          "Connect"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m1-v2": {
    titulo: "Experto - M1 Video 2: Atributos BGP y Selección de Ruta",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M1V2-415",
    preguntas: [
      {
        id: "exp_m1v2_1",
        pregunta: "¿Cuál es el primer atributo que evalúa BGP para elegir la mejor ruta tras verificar que el Next-Hop sea alcanzable?",
        opciones: [
          "Weight (atributo propietario de Cisco, mayor valor gana)",
          "AS_PATH más corto",
          "MED (Multi-Exit Discriminator) más bajo",
          "Router ID más bajo"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v2_2",
        pregunta: "¿Qué atributo BGP es local al Sistema Autónomo y se usa para indicar a todos los routers internos cuál es el mejor punto de salida?",
        opciones: [
          "Local Preference (mayor valor tiene prioridad)",
          "Weight",
          "Origin",
          "Community"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v2_3",
        pregunta: "¿Para qué se utiliza la técnica de AS-Path Prepending en el tráfico entrante hacia nuestro AS?",
        opciones: [
          "Para alargar artificialmente nuestro número de AS en los anuncios y hacer menos atractiva una ruta de respaldo",
          "Para encriptar la tabla de enrutamiento BGP entre dos ISP",
          "Para resumir múltiples prefijos /24 en un solo bloque /16",
          "Para evitar que el router reinicie la sesión TCP ante fluctuaciones"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v2_4",
        pregunta: "¿Qué atributo BGP permite sugerir a un Sistema Autónomo vecino cuál de múltiples enlaces hacia nosotros debe preferir para tráfico entrante?",
        opciones: [
          "MED (Multi-Exit Discriminator, donde el menor valor gana)",
          "Weight",
          "Local Preference",
          "Next-Hop-Self"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v2_5",
        pregunta: "¿Qué comando se configura en un router de borde iBGP para evitar problemas de alcanzabilidad con rutas aprendidas por eBGP?",
        opciones: [
          "neighbor [IP] next-hop-self",
          "neighbor [IP] ebgp-multihop 2",
          "bgp default local-preference 200",
          "auto-summary"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m1-v3": {
    titulo: "Experto - M1 Video 3: Redistribución de Rutas y Route-Maps",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M1V3-772",
    preguntas: [
      {
        id: "exp_m1v3_1",
        pregunta: "¿Cuál es el riesgo principal al realizar redistribución mutua entre dos protocolos de enrutamiento (ej. OSPF y EIGRP) en dos puntos distintos?",
        opciones: [
          "Bucles de enrutamiento y enrutamiento subóptimo por diferencias en la Distancia Administrativa",
          "Pérdida inmediata de las direcciones MAC en los switches de acceso",
          "Colisión de direcciones IPv6 Link-Local",
          "Bloqueo automático de las interfaces físicas por Spanning Tree"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v3_2",
        pregunta: "¿Qué parámetro es obligatorio especificar (métrica semilla) al redistribuir rutas externas hacia OSPF si no se usa el valor por defecto?",
        opciones: [
          "El parámetro 'subnets' para que no redistribuya únicamente redes con clase (classful)",
          "El número de Sistema Autónomo de BGP",
          "La máscara wildcard inversa del enlace serial",
          "El tiempo de espera de DHCP"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v3_3",
        pregunta: "¿Qué función cumple una sentencia 'route-map' con etiqueta (route-tag) durante la redistribución?",
        opciones: [
          "Marcar las rutas redistribuidas para filtrarlas en el segundo router de borde y impedir que regresen al protocolo original",
          "Comprimir las tablas ARP en memoria RAM",
          "Asignar direcciones IP dinámicas a los enlaces punto a punto",
          "Aumentar la velocidad de reloj en interfaces seriales"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v3_4",
        pregunta: "¿Qué ocurre al final de un Route-Map si un paquete o ruta no coincide con ninguna sentencia 'permit' declarada?",
        opciones: [
          "Se aplica un 'deny' implícito que descarta o bloquea la ruta",
          "Se reenvía automáticamente con métrica 1",
          "Se envía por la interfaz Null0 con prioridad alta",
          "El router ignora el route-map y usa la tabla estándar"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v3_5",
        pregunta: "¿Qué tipo de ruta externa OSPF (E1 vs E2) suma el costo interno de OSPF al costo externo inicial?",
        opciones: [
          "OSPF External Type 1 (E1)",
          "OSPF External Type 2 (E2)",
          "OSPF NSSA Type 7",
          "OSPF Inter-Area (IA)"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m1-v4": {
    titulo: "Experto - M1 Video 4: Policy-Based Routing (PBR) y VRF",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M1V4-338",
    preguntas: [
      {
        id: "exp_m1v4_1",
        pregunta: "¿En qué se diferencia el Policy-Based Routing (PBR) del enrutamiento tradicional?",
        opciones: [
          "Permite enrutar tráfico basándose en la IP de origen, puerto o aplicación antes de consultar la tabla de enrutamiento destino",
          "Solo funciona sobre enlaces inalámbricos Wi-Fi 6",
          "Reemplaza por completo la tabla MAC de los switches",
          "Únicamente enruta paquetes de control ICMP"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v4_2",
        pregunta: "¿En qué dirección de la interfaz se aplica siempre una política PBR mediante el comando 'ip policy route-map'?",
        opciones: [
          "En sentido entrante (inbound) en la interfaz por donde llega el tráfico",
          "En sentido saliente (outbound) hacia el ISP",
          "De forma global sin asociarse a ninguna interfaz",
          "Únicamente en interfaces Loopback"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v4_3",
        pregunta: "¿Qué tecnología permite mantener múltiples tablas de enrutamiento completamente aisladas dentro de un mismo router físico?",
        opciones: [
          "VRF (Virtual Routing and Forwarding)",
          "HSRP (Hot Standby Router Protocol)",
          "PortFast",
          "CDP (Cisco Discovery Protocol)"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v4_4",
        pregunta: "¿Qué ventaja ofrece VRF-Lite en redes empresariales multi-cliente o con departamentos aislados?",
        opciones: [
          "Permite usar direcciones IP privadas solapadas (duplicadas) en distintos departamentos sin conflictos en el mismo router",
          "Duplica el ancho de banda físico de los puertos GigabitEthernet",
          "Elimina la necesidad de configurar VLANs en los switches",
          "Convierte direcciones IPv4 en IPv6 automáticamente"
        ],
        correcta: 0
      },
      {
        id: "exp_m1v4_5",
        pregunta: "¿Qué comando se utiliza para verificar la tabla de enrutamiento específica de una instancia VRF llamada 'FINANZAS'?",
        opciones: [
          "show ip route vrf FINANZAS",
          "show vrf interface brief",
          "show ip bgp summary FINANZAS",
          "show running-config vrf"
        ],
        correcta: 0
      }
    ]
  }
};