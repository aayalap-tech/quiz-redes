export default {
  "basico-m4-v1": {
    titulo: "Básico | Módulo 4 - Video 1: Servidor DHCP en Router Cisco",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M4V1-294",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es el orden correcto de los 4 mensajes del proceso de asignación DHCP?",
        opciones: ["Offer, Discover, Request, Ack", "Discover, Offer, Request, Ack", "Request, Ack, Discover, Offer", "Discover, Request, Offer, Ack"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué comando se usa para evitar que el router asigne las primeras direcciones IP (como la puerta de enlace) a los clientes?",
        opciones: ["ip dhcp block", "ip dhcp excluded-address", "no ip dhcp range", "ip dhcp reserve"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando define la puerta de enlace predeterminada dentro de un pool DHCP en Cisco IOS?",
        opciones: ["network", "default-router", "dns-server", "ip default-gateway"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿En qué modo de configuración se ejecuta el comando 'ip dhcp excluded-address'?",
        opciones: ["Modo de configuración de pool DHCP", "Modo de configuración global (config)#", "Modo de interfaz", "Modo usuario"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando permite ver las direcciones IP que el router ha entregado actualmente a los clientes?",
        opciones: ["show ip dhcp pool", "show ip dhcp binding", "show ip arp", "show dhcp leases"],
        correcta: 1
      }
    ]
  },

  "basico-m4-v2": {
    titulo: "Básico | Módulo 4 - Video 2: Agente de Retransmisión DHCP (Relay)",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M4V2-673",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Por qué un cliente DHCP no puede alcanzar por sí solo a un servidor DHCP ubicado en otra subred?",
        opciones: ["Porque el mensaje DHCP Discover es un broadcast y los routers no reenvían broadcasts por defecto", "Porque DHCP solo funciona en redes Wi-Fi", "Porque los switches bloquean los paquetes UDP", "Porque el servidor DHCP rechaza subredes distintas"],
        correcta: 0
      },
      {
        id: 2,
        pregunta: "¿Qué comando convierte un mensaje broadcast DHCP en unicast hacia un servidor remoto?",
        opciones: ["ip dhcp relay", "ip helper-address [ip-del-servidor]", "ip forward-protocol dhcp", "dhcp server-address"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿En qué interfaz del router se debe configurar el comando 'ip helper-address'?",
        opciones: ["En la interfaz conectada al servidor DHCP", "En la interfaz que recibe las peticiones de los clientes (la puerta de enlace de la LAN)", "En la interfaz serial hacia el ISP", "En la interfaz Loopback0"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué puertos UDP utiliza el protocolo DHCP?",
        opciones: ["53 y 80", "67 y 68", "20 y 21", "161 y 162"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "Si usas Router-on-a-Stick con 3 VLANs y un servidor DHCP centralizado, ¿dónde configuras 'ip helper-address'?",
        opciones: ["En el switch de acceso", "En cada una de las subinterfaces de las VLANs de clientes", "Solo en la subinterfaz del servidor", "En el modo de configuración global"],
        correcta: 1
      }
    ]
  },

  "basico-m4-v3": {
    titulo: "Básico | Módulo 4 - Video 3: NAT Estático y NAT Dinámico",
    tiempoSegundos: 50,
    codigoDesbloqueo: "BAS-M4V3-815",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la función principal de NAT (Network Address Translation)?",
        opciones: ["Cifrar el tráfico entre dos routers", "Traducir direcciones IPv4 privadas internas en direcciones IPv4 públicas enrutables en Internet", "Asignar nombres de dominio a servidores", "Dividir una red en VLANs"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué tipo de mapeo realiza el NAT Estático?",
        opciones: ["Muchas IP privadas a una sola IP pública", "Una dirección IP privada específica a una dirección IP pública específica (1 a 1)", "Un pool dinámico de puertos", "Solo tráfico ICMP"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando se configura en la interfaz LAN del router que conecta hacia los usuarios internos en NAT?",
        opciones: ["ip nat outside", "ip nat inside", "ip nat enable", "nat internal"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando se configura en la interfaz WAN del router que conecta hacia el proveedor de Internet (ISP)?",
        opciones: ["ip nat inside", "ip nat outside", "ip nat external", "nat wan"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Para qué caso de uso se recomienda configurar NAT Estático?",
        opciones: ["Para dar salida a Internet a 500 empleados", "Para publicar un servidor web o de correo interno hacia Internet con una IP pública fija", "Para configurar un servidor DHCP", "Para conectar dos switches"],
        correcta: 1
      }
    ]
  },

  "basico-m4-v4": {
    titulo: "Básico | Módulo 4 - Video 4: PAT (NAT Overload) y Verificación",
    tiempoSegundos: 45,
    codigoDesbloqueo: "BAS-M4V4-480",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cómo logra PAT (Port Address Translation) que miles de dispositivos internos salgan a Internet usando una única IP pública?",
        opciones: ["Turnándose cada 5 segundos", "Asignando un número de puerto de origen único a cada sesión", "Cambiando la dirección MAC de los paquetes", "Comprimiendo los paquetes IP"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué palabra clave al final del comando 'ip nat inside source' activa PAT en Cisco IOS?",
        opciones: ["static", "overload", "multiplex", "dynamic"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué elemento se utiliza en PAT para definir qué direcciones IP privadas tienen permiso para ser traducidas?",
        opciones: ["Una VLAN nativa", "Una Lista de Control de Acceso (ACL) estándar", "Una ruta flotante", "Un pool DHCP"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando permite ver en tiempo real las traducciones activas de IP privadas, IP públicas y puertos en el router?",
        opciones: ["show ip route", "show ip nat translations", "show ip nat statistics", "show access-lists"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué comando borra todas las traducciones dinámicas activas de la tabla NAT?",
        opciones: ["no ip nat", "clear ip nat translation *", "reset nat", "reload nat"],
        correcta: 1
      }
    ]
  }
};