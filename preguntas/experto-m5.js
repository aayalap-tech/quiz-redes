module.exports = {
  "experto-m5-v1": {
    titulo: "Experto - M5 Video 1: Arquitectura Cisco SD-WAN y Planos",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M5V1-540",
    preguntas: [
      {
        id: "exp_m5v1_1",
        pregunta: "¿Cuál es la función del componente vSmart en la arquitectura Cisco SD-WAN?",
        opciones: [
          "Es el controlador central del plano de control encargado de distribuir rutas OMP, políticas y claves de cifrado hacia los routers WAN Edge",
          "Es el plano de datos físico que reenvía paquetes en las sucursales",
          "Es el portal gráfico web donde el administrador diseña plantillas",
          "Es el servidor DHCP de las redes locales"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v1_2",
        pregunta: "¿Qué componente de Cisco SD-WAN actúa como orquestador inicial (plano de orquestación) para autenticar los dispositivos cuando se conectan a la red?",
        opciones: [
          "vBond",
          "vManage",
          "vSmart",
          "cEdge"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v1_3",
        pregunta: "¿Qué protocolo propietario utiliza Cisco SD-WAN en el plano de control para intercambiar rutas, TLOCs y políticas entre vSmart y los routers Edge?",
        opciones: [
          "OMP (Overlay Management Protocol)",
          "OSPFv3",
          "EIGRP",
          "VTP"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v1_4",
        pregunta: "¿Qué representa un TLOC (Transport Locator) en Cisco SD-WAN?",
        opciones: [
          "El punto de conexión físico de un router WAN Edge hacia un transporte (ej. MPLS o Internet), identificado por System IP, Color y Encapsulación",
          "La dirección MAC de la tarjeta de red del usuario",
          "El número de serie del chasis del switch",
          "La contraseña de administrador del portal vManage"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v1_5",
        pregunta: "¿Qué permite la función Application-Aware Routing (AAR) en SD-WAN?",
        opciones: [
          "Medir en tiempo real la latencia, pérdida de paquetes y jitter de cada enlace (BFD) y mover automáticamente aplicaciones críticas al mejor enlace disponible",
          "Bloquear el acceso a redes sociales mediante listas de puertos TCP",
          "Aumentar la velocidad contratada con el proveedor de fibra óptica",
          "Sustituir el direccionamiento IPv4 por MACsec"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m5-v2": {
    titulo: "Experto - M5 Video 2: Redes Basadas en Intención (SD-Access)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M5V2-816",
    preguntas: [
      {
        id: "exp_m5v2_1",
        pregunta: "¿Qué tecnologías fundamentales componen el plano de control y el plano de datos del Fabric en Cisco SD-Access?",
        opciones: [
          "LISP (Locator/ID Separation Protocol) para el plano de control y VXLAN para el plano de datos",
          "RIPv2 para el plano de control y Frame Relay para el plano de datos",
          "Spanning Tree y EtherChannel",
          "HSRP y NAT estático"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v2_2",
        pregunta: "¿Cómo logra Cisco SD-Access la microsegmentación de usuarios y dispositivos independientemente de su dirección IP o VLAN?",
        opciones: [
          "Mediante SGT (Scalable Group Tags) transportados dentro de la cabecera VXLAN-GPO",
          "Creando miles de ACLs basadas en direcciones IP en cada switch de acceso",
          "Asignando una dirección IP pública a cada computadora",
          "Desactivando el enrutamiento entre subredes"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v2_3",
        pregunta: "¿Qué función cumple un Edge Node en la arquitectura Cisco SD-Access?",
        opciones: [
          "Es el switch de acceso donde se conectan los endpoints finales, encargado de autenticarlos y encapsular/desencapsular tráfico VXLAN",
          "Es el controlador central Cisco DNA Center",
          "Es el firewall perimetral hacia Internet",
          "Es el servidor NTP de la empresa"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v2_4",
        pregunta: "¿Qué ventaja ofrece Anycast Gateway en todos los Edge Nodes de un Fabric SD-Access?",
        opciones: [
          "Permite que los dispositivos móviles hagan roaming entre distintos pisos o edificios manteniendo exactamente la misma dirección IP y puerta de enlace sin perder conectividad",
          "Duplica el ancho de banda de los enlaces inalámbricos",
          "Elimina la necesidad de tener un controlador inalámbrico WLC",
          "Convierte puertos de cobre en puertos de fibra óptica"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v2_5",
        pregunta: "¿Qué papel desempeña la red Underlay en SD-Access?",
        opciones: [
          "Proporcionar conectividad IP básica y alcanzabilidad entre todos los nodos físicos del fabric (habitualmente mediante IS-IS o OSPF)",
          "Almacenar las políticas de seguridad de los usuarios",
          "Cifrar las contraseñas de los administradores",
          "Gestionar las licencias de software en la nube"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m5-v3": {
    titulo: "Experto - M5 Video 3: APIs REST, JSON, NETCONF y RESTCONF",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M5V3-273",
    preguntas: [
      {
        id: "exp_m5v3_1",
        pregunta: "¿Qué formato de intercambio de datos ligero y legible por humanos utiliza pares clave-valor y listas, siendo el más usado en APIs REST modernas?",
        opciones: [
          "JSON (JavaScript Object Notation)",
          "CSV",
          "SNMP MIB",
          "Syslog"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v3_2",
        pregunta: "¿Qué diferencia clave existe entre NETCONF y RESTCONF en la programabilidad de dispositivos de red?",
        opciones: [
          "NETCONF usa transporte SSH (puerto 830) y codificación XML; RESTCONF usa HTTPS y soporta tanto JSON como XML",
          "RESTCONF solo funciona por puerto serial y NETCONF por HTTP sin cifrar",
          "NETCONF no utiliza modelos de datos YANG",
          "RESTCONF es un protocolo de enrutamiento dinámico"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v3_3",
        pregunta: "¿Qué función cumple el lenguaje de modelado YANG en la automatización de redes?",
        opciones: [
          "Definir de forma estructurada y estandarizada cómo se organizan los datos de configuración y estado operativo en los dispositivos de red",
          "Reemplazar el lenguaje de programación Python",
          "Cifrar las sesiones SSH entre servidores",
          "Monitorear el consumo eléctrico de los switches"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v3_4",
        pregunta: "¿Qué método HTTP en una API REST o RESTCONF se utiliza habitualmente para consultar o leer información sin modificar la configuración del dispositivo?",
        opciones: [
          "GET",
          "POST",
          "DELETE",
          "PATCH"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v3_5",
        pregunta: "¿Qué significa que una operación de automatización o método HTTP (como PUT o DELETE) sea 'idempotente'?",
        opciones: [
          "Que ejecutar la misma solicitud una o múltiples veces produce exactamente el mismo estado final en el dispositivo sin efectos secundarios",
          "Que la operación requiere reiniciar el router tras aplicarse",
          "Que solo puede ejecutarse una vez al año",
          "Que borra toda la configuración previa antes de ejecutarse"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m5-v4": {
    titulo: "Experto - M5 Video 4: Automatización con Python y Ansible",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M5V4-995",
    preguntas: [
      {
        id: "exp_m5v4_1",
        pregunta: "¿Por qué Ansible se considera una herramienta 'Agentless' (sin agentes) en la automatización de redes?",
        opciones: [
          "Porque no requiere instalar ningún software adicional en los routers o switches; se conecta directamente mediante SSH o APIs desde el nodo de control",
          "Porque funciona sin necesidad de tener conectividad de red",
          "Porque no utiliza archivos de inventario",
          "Porque genera las configuraciones sin intervención humana ni playbooks"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v4_2",
        pregunta: "¿En qué formato de texto estructurado basado en indentación se escriben los Playbooks de Ansible?",
        opciones: [
          "YAML (.yml / .yaml)",
          "C++",
          "HTML",
          "SQL"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v4_3",
        pregunta: "¿Qué librería de Python es ampliamente utilizada para conectarse por SSH a dispositivos multi-fabricante (Cisco, Juniper, Arista) y ejecutar comandos CLI de forma estructurada?",
        opciones: [
          "Netmiko",
          "Matplotlib",
          "PyGame",
          "Flask"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v4_4",
        pregunta: "¿Cuál es la función del archivo de Inventario (Inventory) en Ansible?",
        opciones: [
          "Listar los dispositivos administrados (IPs o nombres DNS), agruparlos por roles o sedes y definir variables de conexión",
          "Guardar las capturas de paquetes de Wireshark",
          "Almacenar las imágenes del sistema operativo IOS",
          "Registrar los errores de hardware de los ventiladores"
        ],
        correcta: 0
      },
      {
        id: "exp_m5v4_5",
        pregunta: "¿Qué beneficio aporta integrar Git en un flujo de trabajo NetDevOps con Ansible y Python?",
        opciones: [
          "Control de versiones, historial de cambios auditable y capacidad de revertir configuraciones de red ante errores humanos",
          "Aumentar la velocidad de conmutación ASIC de los switches",
          "Asignar direcciones IPv6 dinámicamente",
          "Sustituir los protocolos OSPF y BGP"
        ],
        correcta: 0
      }
    ]
  }
};