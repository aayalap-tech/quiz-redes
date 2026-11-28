export default {
  "basico-m5-v1": {
    titulo: "Básico | Módulo 5 - Video 1: ACLs Estándar Numeradas y Nombradas",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M5V1-902",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué único criterio evalúa una Lista de Control de Acceso (ACL) estándar?",
        opciones: ["La dirección IP de destino", "La dirección IP de origen", "El puerto TCP o UDP", "La dirección MAC"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué rango numérico identifica a las ACLs estándar en Cisco IOS?",
        opciones: ["1 al 99 (y 1300 al 1999)", "100 al 199", "200 al 299", "1000 al 1099"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Dónde se recomienda aplicar una ACL estándar para evitar bloquear tráfico legítimo hacia otros destinos?",
        opciones: ["Lo más cerca posible del origen", "Lo más cerca posible del destino", "En todos los switches de la red", "Únicamente en la interfaz Loopback"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué instrucción invisible existe siempre al final de cualquier ACL en Cisco IOS?",
        opciones: ["permit ip any any", "deny any (denegación implícita)", "log all", "forward traffic"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando aplica la ACL número 10 al tráfico que entra por la interfaz GigabitEthernet0/0?",
        opciones: ["access-list 10 in", "ip access-group 10 in", "ip access-class 10 in", "apply acl 10 in"],
        correcta: 1
      }
    ]
  },

  "basico-m5-v2": {
    titulo: "Básico | Módulo 5 - Video 2: ACLs Extendidas y Filtrado de Servicios",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M5V2-336",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué rango numérico corresponde a las ACLs extendidas en Cisco IOS?",
        opciones: ["1 al 99", "100 al 199 (y 2000 al 2699)", "300 al 399", "500 al 599"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Dónde se recomienda aplicar una ACL extendida para ahorrar ancho de banda en la red?",
        opciones: ["Lo más cerca posible del origen del tráfico", "Lo más cerca posible del destino", "Solo en enlaces seriales", "En el servidor DNS"],
        correcta: 0
      },
      {
        id: 3,
        pregunta: "¿Qué parámetros permite filtrar una ACL extendida además de la IP de origen?",
        opciones: ["Solo la dirección MAC", "IP de destino, protocolo (TCP/UDP/ICMP) y números de puerto", "Únicamente el tamaño del paquete", "El nombre de usuario de Windows"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué palabra clave en una ACL extendida equivale al puerto TCP 80 (HTTP)?",
        opciones: ["eq ftp", "eq www", "eq telnet", "eq domain"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿En qué orden procesa un router las líneas de una ACL?",
        opciones: ["De abajo hacia arriba", "De arriba hacia abajo, deteniéndose en la primera coincidencia", "De forma aleatoria", "Primero las reglas 'permit' y luego las 'deny'"],
        correcta: 1
      }
    ]
  },

  "basico-m5-v3": {
    titulo: "Básico | Módulo 5 - Video 3: Acceso Remoto Seguro con SSH",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M5V3-764",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Por qué se prefiere SSH sobre Telnet para administrar routers y switches?",
        opciones: ["Porque SSH es más rápido", "Porque SSH cifra toda la comunicación, mientras que Telnet envía contraseñas en texto plano", "Porque Telnet no funciona en routers Cisco", "Porque SSH no requiere contraseña"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué dos parámetros son obligatorios configurar en el router antes de generar las llaves RSA para SSH?",
        opciones: ["Una VLAN nativa y una ruta estática", "Un nombre de host (hostname) diferente al predeterminado y un nombre de dominio (ip domain-name)", "Un servidor DHCP y NAT", "Una ACL extendida y OSPF"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando genera las llaves criptográficas necesarias para habilitar SSH?",
        opciones: ["ssh key generate", "crypto key generate rsa", "ip ssh create-key", "enable secret rsa"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando dentro de 'line vty 0 4' bloquea Telnet y permite únicamente conexiones SSH?",
        opciones: ["login local", "transport input ssh", "protocol ssh only", "no telnet"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué tamaño mínimo de módulo RSA (en bits) se recomienda para habilitar SSH versión 2?",
        opciones: ["256 bits", "512 bits", "1024 bits", "64 bits"],
        correcta: 2
      }
    ]
  },

  "basico-m5-v4": {
    titulo: "Básico | Módulo 5 - Video 4: Respaldo y Administración con TFTP",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M5V4-512",
    variaciones: [
      {
        id: 1,
        pregunta: "¿En qué memoria se almacena el archivo 'startup-config' para que no se borre al reiniciar el router?",
        opciones: ["RAM", "NVRAM", "ROM", "Caché"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué comando guarda la configuración activa en la memoria permanente del dispositivo?",
        opciones: ["copy startup-config running-config", "copy running-config startup-config", "save config", "write erase"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando envía una copia de seguridad de la configuración activa hacia un servidor TFTP en la red?",
        opciones: ["copy tftp running-config", "copy running-config tftp", "backup tftp", "send config tftp"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué protocolo de transporte y puerto utiliza TFTP para transferir archivos?",
        opciones: ["TCP puerto 21", "UDP puerto 69", "TCP puerto 22", "UDP puerto 53"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿En qué memoria se guarda la imagen del sistema operativo Cisco IOS (.bin)?",
        opciones: ["RAM", "NVRAM", "Flash", "ROM"],
        correcta: 2
      }
    ]
  }
};