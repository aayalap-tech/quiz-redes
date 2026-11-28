export default {
  "avanzado-m5-v1": {
    titulo: "Avanzado | Módulo 5 - Video 1: Redes Definidas por Software (SDN) y Cisco DNA Center",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M5V1-647",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es el cambio arquitectónico fundamental que introduce SDN (Software-Defined Networking)?",
        opciones: ["Eliminar los cables de fibra óptica", "Desacoplar el Plano de Control del Plano de Datos, centralizando la inteligencia de red en un controlador", "Reemplazar IPv4 por MAC", "Aumentar el tamaño de los paquetes Ethernet"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cómo se denominan las interfaces de programación que comunican al controlador SDN con las aplicaciones de negocio superiores?",
        opciones: ["Southbound APIs", "Northbound APIs (como REST APIs)", "Eastbound APIs", "Serial APIs"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Cómo se denominan los protocolos e interfaces que comunican al controlador SDN con los switches y routers físicos o virtuales?",
        opciones: ["Northbound APIs", "Southbound APIs (como OpenFlow, NETCONF o OpFlex)", "Webhooks", "JSON"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué plataforma de Cisco actúa como controlador centralizado y sistema de gestión basado en la intención (Intent-Based Networking) para redes empresariales?",
        opciones: ["Cisco Packet Tracer", "Cisco DNA Center (Catalyst Center)", "Cisco AnyConnect", "Cisco Jabber"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué plano permanece distribuido en los switches y routers individuales dentro de una arquitectura SDN para reenviar paquetes a velocidad de hardware?",
        opciones: ["El Plano de Control", "El Plano de Datos (Data Plane)", "El Plano de Gestión", "El Plano de Aplicaciones"],
        correcta: 1
      }
    ]
  },

  "avanzado-m5-v2": {
    titulo: "Avanzado | Módulo 5 - Video 2: REST APIs, HTTP y Formatos JSON/YAML",
    tiempoSegundos: 50,
    codigoDesbloqueo: "AVA-M5V2-318",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué método HTTP se utiliza en una REST API para consultar y obtener información de un dispositivo o controlador sin modificarlo?",
        opciones: ["POST", "GET", "DELETE", "PUT"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué método HTTP se utiliza habitualmente para crear un nuevo recurso (por ejemplo, crear una nueva VLAN o política) mediante una REST API?",
        opciones: ["GET", "POST", "HEAD", "OPTIONS"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué código de estado HTTP indica que una petición a la API fue procesada con éxito?",
        opciones: ["404 Not Found", "200 OK (o 201 Created)", "401 Unauthorized", "500 Internal Server Error"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cuál es la característica principal de una API RESTful respecto al estado de las sesiones?",
        opciones: ["Mantiene sesiones TCP abiertas permanentemente", "Es sin estado (Stateless): cada petición contiene toda la información necesaria (como el token de autenticación) para ser procesada", "Solo funciona con archivos XML", "Requiere conexión por puerto consola"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué dos estructuras de datos fundamentales utiliza el formato JSON para representar información?",
        opciones: ["Tablas y columnas SQL", "Pares clave-valor (objetos entre llaves {}) y listas ordenadas (arrays entre corchetes [])", "Etiquetas de apertura y cierre tipo HTML", "Archivos binarios compilados"],
        correcta: 1
      }
    ]
  },

  "avanzado-m5-v3": {
    titulo: "Avanzado | Módulo 5 - Video 3: Gestión de Configuración con Ansible, Puppet y Chef",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M5V3-792",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la principal ventaja de Ansible frente a Puppet y Chef al automatizar routers y switches Cisco?",
        opciones: ["Ansible es mucho más caro", "Ansible no requiere instalar ningún agente (agentless) en los dispositivos de red, operando directamente mediante SSH o APIs", "Ansible solo funciona en Windows", "Puppet y Chef no soportan Linux"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿En qué formato legible por humanos se escriben los Playbooks de Ansible?",
        opciones: ["XML", "YAML", "C++", "Binary"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué significa el concepto de 'Idempotencia' en herramientas de automatización como Ansible?",
        opciones: ["Que el script se ejecuta en menos de 1 segundo", "Que ejecutar un mismo playbook múltiples veces produce exactamente el mismo estado final sin duplicar configuraciones ni causar errores", "Que borra toda la configuración antes de aplicar la nueva", "Que solo funciona en modo simulado"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cómo se denomina el archivo de Ansible donde se listan las direcciones IP y grupos de los routers y switches que se van a administrar?",
        opciones: ["Playbook", "Inventory (Inventario)", "Manifest", "Cookbook"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué modelo de operación utilizan Puppet y Chef por defecto para mantener la configuración de los nodos?",
        opciones: ["Modelo Push sin agentes", "Modelo Pull basado en agentes instalados en los dispositivos gestionados", "Modelo Broadcast", "Modelo manual por Telnet"],
        correcta: 1
      }
    ]
  },

  "avanzado-m5-v4": {
    titulo: "Avanzado | Módulo 5 - Video 4: Modelado de Datos con YANG, NETCONF y RESTCONF",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M5V4-509",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué papel cumple YANG en la automatización moderna de redes?",
        opciones: ["Es un protocolo de enrutamiento dinámico", "Es un lenguaje de modelado de datos que define la estructura jerárquica de la configuración y estado operativo de un dispositivo", "Es un servidor web en Python", "Es un cifrado para VPN"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué formato de codificación de datos utiliza el protocolo NETCONF y sobre qué protocolo de transporte seguro opera por defecto?",
        opciones: ["JSON sobre HTTP", "XML sobre SSH (puerto TCP 830)", "YAML sobre Telnet", "Texto plano sobre UDP"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿En qué se diferencia RESTCONF de NETCONF?",
        opciones: ["RESTCONF utiliza métodos HTTP/HTTPS (GET, POST, PUT, DELETE) y soporta tanto JSON como XML para manipular modelos de datos YANG", "RESTCONF no usa modelos YANG", "NETCONF es más antiguo que SNMP", "RESTCONF solo sirve para monitoreo"],
        correcta: 0
      },
      {
        id: 4,
        pregunta: "¿Cuál es una ventaja crítica de NETCONF frente al scraping tradicional de comandos CLI por SSH?",
        opciones: ["Es más fácil de leer para un humano", "Soporta transacciones atómicas, validación previa de sintaxis y rollback automático si ocurre un error", "No requiere contraseña", "Funciona sin dirección IP"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué librería popular de Python se utiliza ampliamente para conectarse por SSH a dispositivos Cisco y automatizar comandos CLI?",
        opciones: ["NumPy", "Netmiko (basada en Paramiko)", "Pandas", "Matplotlib"],
        correcta: 1
      }
    ]
  }
};