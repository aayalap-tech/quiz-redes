export default {
  "intermedio-m3-v1": {
    titulo: "Intermedio | Módulo 3 - Video 1: OSPF Multiárea y Tipos de Routers",
    tiempoSegundos: 55,
    codigoDesbloqueo: "INT-M3V1-412",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la regla fundamental de diseño en una topología OSPF Multiárea?",
        opciones: ["Todas las áreas deben conectarse entre sí en malla completa", "Todas las áreas regulares deben conectarse físicamente o mediante enlace virtual al Área 0 (Backbone)", "Solo se permiten 2 áreas por router", "El Área 0 no puede contener interfaces activas"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cómo se denomina un router OSPF que tiene interfaces conectadas tanto al Área 0 como a otra área regular (por ejemplo, Área 1)?",
        opciones: ["ASBR (Autonomous System Boundary Router)", "ABR (Area Border Router)", "Internal Router", "Backbone Switch"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cómo se denomina el router OSPF que conecta la red OSPF con otro sistema autónomo o inyecta una ruta estática por defecto?",
        opciones: ["ABR", "ASBR", "DR", "BDR"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando dentro de 'router ospf 1' propaga automáticamente una ruta estática por defecto hacia todos los demás routers OSPF?",
        opciones: ["default-route propagate", "default-information originate", "redistribute default", "ip route 0.0.0.0 ospf"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Con qué código aparecen las rutas aprendidas desde otra área OSPF dentro de la tabla de enrutamiento?",
        opciones: ["O", "O IA (Inter-Area)", "O E2", "D EX"],
        correcta: 1
      }
    ]
  },

  "intermedio-m3-v2": {
    titulo: "Intermedio | Módulo 3 - Video 2: Elección de DR/BDR y Router ID en OSPF",
    tiempoSegundos: 55,
    codigoDesbloqueo: "INT-M3V2-758",
    variaciones: [
      {
        id: 1,
        pregunta: "¿En qué orden de prioridad elige un router Cisco su OSPF Router ID al iniciar el proceso?",
        opciones: ["IP física más baja, Loopback, manual", "Configuración manual (router-id), IP de interfaz Loopback más alta, IP de interfaz física activa más alta", "Dirección MAC más alta, IP física más baja", "Número de serie del equipo"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué criterio utiliza OSPF en redes Ethernet multiacceso para elegir al Router Designado (DR)?",
        opciones: ["La interfaz con mayor prioridad OSPF (predeterminada 1) y, en empate, el Router ID más alto", "El router con menor ancho de banda", "El router más antiguo", "La prioridad más baja"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Qué valor de prioridad OSPF se configura en una interfaz para evitar que ese router participe en la elección de DR/BDR?",
        opciones: ["0", "1", "100", "255"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Qué comando reinicia el proceso OSPF para aplicar un cambio recién realizado en el Router ID?",
        opciones: ["reload ospf", "clear ip ospf process", "no router ospf 1", "restart ospf"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué direcciones IPv4 multicast utilizan los routers OSPF para comunicarse en una red multiacceso?",
        opciones: ["224.0.0.1 y 224.0.0.2", "224.0.0.5 (AllSPFRouters) y 224.0.0.6 (AllDRouters)", "224.0.0.9 y 224.0.0.10", "239.255.255.250"],
        correcta: 1
      }
    ]
  },

  "intermedio-m3-v3": {
    titulo: "Intermedio | Módulo 3 - Video 3: Métrica Costo y Temporizadores OSPF",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M3V3-196",
    variaciones: [
      {
        id: 1,
        pregunta: "¿En base a qué parámetro calcula OSPF el costo (métrica) de una interfaz?",
        opciones: ["El número de saltos", "El ancho de banda de referencia dividido entre el ancho de banda de la interfaz", "El retardo en microsegundos", "La distancia geográfica"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Por qué es necesario ajustar el ancho de banda de referencia en OSPF cuando se utilizan enlaces GigabitEthernet (1 Gbps) y 10Gbps?",
        opciones: ["Porque el valor predeterminado (100 Mbps) asigna el mismo costo de 1 tanto a FastEthernet como a GigabitEthernet", "Porque OSPF no soporta cables de fibra óptica", "Para reducir el tamaño de los paquetes Hello", "Para cambiar la Distancia Administrativa"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Cuáles son los temporizadores predeterminados de Hello y Dead en OSPF sobre una red Ethernet?",
        opciones: ["5 y 15 segundos", "10 y 40 segundos", "30 y 120 segundos", "60 y 180 segundos"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué ocurre si dos routers OSPF vecinos tienen configurados tiempos Hello o Dead diferentes?",
        opciones: ["Negocian un promedio automáticamente", "No forman adyacencia de vecindad OSPF", "Uno de ellos cambia a RIP", "Funcionan pero con mayor retardo"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite verificar la lista de routers vecinos OSPF y su estado (como FULL/DR)?",
        opciones: ["show ip route ospf", "show ip ospf neighbor", "show ip protocols", "show cdp neighbors"],
        correcta: 1
      }
    ]
  },

  "intermedio-m3-v4": {
    titulo: "Intermedio | Módulo 3 - Video 4: Fundamentos y Configuración de EIGRP",
    tiempoSegundos: 50,
    codigoDesbloqueo: "INT-M3V4-863",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué algoritmo utiliza EIGRP para calcular rutas libres de bucles y mantener rutas de respaldo instantáneas?",
        opciones: ["Dijkstra (SPF)", "DUAL (Diffusing Update Algorithm)", "Bellman-Ford", "RSA"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es la Distancia Administrativa predeterminada de las rutas internas en EIGRP?",
        opciones: ["1", "90", "110", "120"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué parámetros utiliza por defecto EIGRP para calcular su métrica compuesta?",
        opciones: ["Únicamente conteo de saltos", "Ancho de banda (Bandwidth) y Retardo (Delay)", "Costo y prioridad", "Carga y confiabilidad"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cómo llama EIGRP a la ruta de respaldo libre de bucles almacenada en la tabla de topología?",
        opciones: ["Successor", "Feasible Successor", "Backup Root", "Passive Route"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué parámetro debe coincidir obligatoriamente entre dos routers para formar una vecindad EIGRP?",
        opciones: ["El Router ID", "El número de Sistema Autónomo (AS) y los valores K de la métrica", "La dirección MAC", "El nombre de host"],
        correcta: 1
      }
    ]
  }
};