export default {
  "avanzado-m1-v1": {
    titulo: "Avanzado | Módulo 1 - Video 1: Arquitecturas WAN y Enlaces Dedicados",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M1V1-741",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué protocolo de Capa 2 es el encapsulamiento serial predeterminado en routers Cisco, aunque es propietario y no compatible con otros fabricantes?",
        opciones: ["PPP", "Cisco HDLC", "Frame Relay", "MPLS"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué subprotocolo de PPP se encarga de negociar la autenticación, compresión y detección de errores al establecer el enlace?",
        opciones: ["NCP (Network Control Protocol)", "LCP (Link Control Protocol)", "CHAP", "PAP"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Por qué CHAP es mucho más seguro que PAP en enlaces seriales PPP?",
        opciones: ["Porque PAP no usa contraseñas", "Porque CHAP realiza un intercambio de 3 vías (Three-Way Handshake) usando hashes MD5 sin enviar la contraseña en texto plano", "Porque CHAP cifra todos los datos de usuario con AES", "Porque PAP solo funciona en IPv6"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué tecnología WAN utiliza etiquetas (labels) de 32 bits entre el encabezado de Capa 2 y Capa 3 para conmutar paquetes a alta velocidad?",
        opciones: ["Metro Ethernet", "MPLS (Multiprotocol Label Switching)", "PPPoE", "ISDN"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Cómo se denomina en una red MPLS al router del proveedor que se conecta directamente con el router del cliente (CE)?",
        opciones: ["Router P (Provider)", "Router PE (Provider Edge)", "Router ABR", "Router ASBR"],
        correcta: 1
      }
    ]
  },

  "avanzado-m1-v2": {
    titulo: "Avanzado | Módulo 1 - Video 2: Túneles GRE (Generic Routing Encapsulation)",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M1V2-389",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Cuál es la principal ventaja de un túnel GRE frente a una VPN IPsec pura?",
        opciones: ["GRE cifra los datos con AES-256", "GRE encapsula tráfico multicast y broadcast, permitiendo ejecutar protocolos de enrutamiento dinámico como OSPF o EIGRP a través de Internet", "GRE no añade encabezados adicionales al paquete", "GRE bloquea ataques DDoS"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es la mayor debilidad de seguridad de un túnel GRE estándar sin IPsec?",
        opciones: ["Solo soporta IPv4", "Transmite todo el tráfico encapsulado en texto plano sin cifrado ni autenticación", "Requiere direcciones IP estáticas en los clientes", "Consume el 90% de la CPU del router"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando dentro de 'interface Tunnel 0' define la dirección IP pública de salida del router local?",
        opciones: ["tunnel destination", "tunnel source", "ip address", "tunnel mode gre ip"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Cuántos bytes adicionales de sobrecarga (overhead) agrega el encapsulamiento GRE estándar (IP + GRE) a un paquete IPv4?",
        opciones: ["8 bytes", "24 bytes (20 bytes de nuevo encabezado IP + 4 bytes de encabezado GRE)", "64 bytes", "4 bytes"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Por qué ocurre un fallo de 'Recursive Routing' en un túnel GRE?",
        opciones: ["Porque el túnel no tiene dirección IP", "Porque la ruta hacia la dirección 'tunnel destination' se aprende a través de la propia interfaz Tunnel0", "Porque OSPF está apagado", "Porque el MTU es muy alto"],
        correcta: 1
      }
    ]
  },

  "avanzado-m1-v3": {
    titulo: "Avanzado | Módulo 1 - Video 3: Arquitectura de VPN IPsec Site-to-Site",
    tiempoSegundos: 60,
    codigoDesbloqueo: "AVA-M1V3-912",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué protocolo dentro de la suite IPsec proporciona confidencialidad (cifrado), integridad y autenticación del origen de los datos?",
        opciones: ["AH (Authentication Header)", "ESP (Encapsulating Security Payload)", "GRE", "L2TP"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Cuál es el propósito de la Fase 1 de IKE (ISAKMP) en una VPN IPsec?",
        opciones: ["Transferir los archivos de los usuarios", "Negociar las políticas de seguridad y establecer un canal seguro y autenticado para proteger la negociación de la Fase 2", "Asignar direcciones IP por DHCP", "Comprimir los paquetes TCP"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué algoritmo permite a dos routers acordar una clave secreta compartida a través de un canal público inseguro como Internet?",
        opciones: ["AES", "Diffie-Hellman (DH)", "SHA-256", "RSA"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué función cumple una ACL de 'tráfico interesante' (Crypto ACL) en una configuración VPN IPsec clásica?",
        opciones: ["Bloquear todo el tráfico hacia Internet", "Identificar qué paquetes entre subredes deben ser cifrados y enviados por el túnel VPN", "Permitir el acceso por SSH al router", "Filtrar paquetes ARP"],
        correcta: 1
      },
      {
        id: 5,
        pregunta: "¿Qué puerto UDP utiliza el protocolo IKE para negociar los túneles IPsec (y qué puerto usa cuando hay NAT-Traversal)?",
        opciones: ["UDP 500 (y UDP 4500 con NAT-T)", "TCP 443", "UDP 1194", "TCP 1723"],
        correcta: 0
      }
    ]
  },

  "avanzado-m1-v4": {
    titulo: "Avanzado | Módulo 1 - Video 4: GRE over IPsec y Verificación de Túneles",
    tiempoSegundos: 55,
    codigoDesbloqueo: "AVA-M1V4-508",
    variaciones: [
      {
        id: 1,
        pregunta: "¿Qué ventaja se obtiene al combinar GRE sobre IPsec (GRE over IPsec)?",
        opciones: ["Reduce la latencia a cero", "Permite enviar tráfico multicast (enrutamiento dinámico) a través de un túnel completamente cifrado y autenticado por IPsec", "Elimina la necesidad de usar routers", "Aumenta el MTU a 9000 bytes"],
        correcta: 1
      },
      {
        id: 2,
        pregunta: "¿Qué comando permite verificar el estado de la Fase 1 de IKE (como el estado QM_IDLE) en un router Cisco?",
        opciones: ["show crypto ipsec sa", "show crypto isakmp sa", "show ip interface brief", "show tunnel status"],
        correcta: 1
      },
      {
        id: 3,
        pregunta: "¿Qué comando muestra la cantidad de paquetes cifrados (encaps) y descifrados (decaps) en la Fase 2 de IPsec?",
        opciones: ["show crypto isakmp policy", "show crypto ipsec sa", "show ip nat translations", "show access-lists"],
        correcta: 1
      },
      {
        id: 4,
        pregunta: "¿Qué comando se configura en la interfaz del túnel para evitar la fragmentación excesiva de paquetes TCP al sumar los encabezados GRE + IPsec?",
        opciones: ["ip mtu 1400 y ip tcp adjust-mss 1360", "bandwidth 100000", "no ip redirects", "keepalive 10"],
        correcta: 0
      },
      {
        id: 5,
        pregunta: "¿Qué modo de operación de IPsec cifra tanto el encabezado IP original como los datos, añadiendo un nuevo encabezado IP externo para comunicación entre gateways?",
        opciones: ["Modo Transporte", "Modo Túnel", "Modo Transparente", "Modo Pasivo"],
        correcta: 1
      }
    ]
  }
};