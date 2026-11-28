module.exports = {
  "experto-m4-v1": {
    titulo: "Experto - M4 Video 1: Arquitectura AAA y TACACS+ vs RADIUS",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M4V1-618",
    preguntas: [
      {
        id: "exp_m4v1_1",
        pregunta: "¿Qué diferencia fundamental existe entre TACACS+ y RADIUS respecto al cifrado y transporte?",
        opciones: [
          "TACACS+ usa TCP puerto 49 y cifra todo el cuerpo del paquete; RADIUS usa UDP puertos 1812/1813 y solo cifra la contraseña",
          "RADIUS usa TCP puerto 49 y TACACS+ usa UDP puerto 53",
          "TACACS+ solo sirve para acceso inalámbrico y RADIUS solo para consolas seriales",
          "Ninguno de los dos soporta servidores externos como Cisco ISE"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v1_2",
        pregunta: "¿Por qué se prefiere TACACS+ sobre RADIUS para la administración de dispositivos de red (routers y switches)?",
        opciones: [
          "Porque separa los procesos de Autenticación, Autorización y Accounting, permitiendo autorizar cada comando CLI ejecutado por el administrador",
          "Porque no requiere configurar claves compartidas con el servidor",
          "Porque funciona sin conectividad IP entre el switch y el servidor",
          "Porque almacena las contraseñas en texto plano en la NVRAM"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v1_3",
        pregunta: "¿Qué función cumple la 'A' de Accounting (Contabilidad/Auditoría) en la arquitectura AAA?",
        opciones: [
          "Registrar quién inició sesión, cuándo lo hizo, qué comandos ejecutó y cuándo se desconectó para auditoría forense",
          "Calcular el costo mensual del consumo de ancho de banda",
          "Bloquear direcciones MAC desconocidas en puertos troncales",
          "Asignar privilegios de nivel 15 automáticamente"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v1_4",
        pregunta: "¿Para qué sirve configurar un método de respaldo ('local') al final de una lista de autenticación AAA en Cisco IOS?",
        opciones: [
          "Para permitir el acceso con un usuario local de emergencia en caso de que el servidor TACACS+ o RADIUS esté inalcanzable",
          "Para duplicar la velocidad de inicio de sesión SSH",
          "Para sincronizar automáticamente los usuarios con Active Directory",
          "Para desactivar la solicitud de contraseña en el puerto de consola"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v1_5",
        pregunta: "¿Qué protocolo AAA es el estándar recomendado para autenticar usuarios finales en redes Wi-Fi empresariales y puertos 802.1X?",
        opciones: [
          "RADIUS",
          "TACACS+",
          "Telnet",
          "SNMPv1"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m4-v2": {
    titulo: "Experto - M4 Video 2: Control de Acceso IEEE 802.1X y MAB",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M4V2-304",
    preguntas: [
      {
        id: "exp_m4v2_1",
        pregunta: "¿Cuáles son los tres roles principales que intervienen en una autenticación IEEE 802.1X?",
        opciones: [
          "Suplicante (cliente), Autenticador (switch/WLC) y Servidor de Autenticación (RADIUS/ISE)",
          "Root Bridge, Designated Port y Blocking Port",
          "Hub, Spoke y Next-Hop Server",
          "Client, Relay Agent y DHCP Server"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v2_2",
        pregunta: "¿Qué protocolo se utiliza entre el Suplicante y el Autenticador (switch) para transportar credenciales antes de que el puerto tenga dirección IP?",
        opciones: [
          "EAPoL (Extensible Authentication Protocol over LAN)",
          "HTTPs",
          "OSPF",
          "BGP"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v2_3",
        pregunta: "¿Para qué se utiliza MAB (MAC Authentication Bypass) en puertos configurados con 802.1X?",
        opciones: [
          "Para autenticar dispositivos que no soportan un cliente suplicante 802.1X (como impresoras IP, cámaras o sensores IoT) usando su dirección MAC",
          "Para saltar la seguridad en todos los puertos de usuario",
          "Para clonar direcciones MAC de administradores",
          "Para cifrar el tráfico Ethernet de Capa 2 con MACsec"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v2_4",
        pregunta: "¿Qué es dACL (Downloadable ACL) en un entorno 802.1X con Cisco ISE?",
        opciones: [
          "Una lista de control de acceso almacenada centralmente en el servidor RADIUS que se descarga dinámicamente al puerto del switch según el perfil del usuario autenticado",
          "Una ACL estática guardada en la memoria flash del switch",
          "Un filtro de paquetes exclusivo para tráfico multicast",
          "Una lista de direcciones IP bloqueadas por el ISP"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v2_5",
        pregunta: "¿Qué estado tiene un puerto configurado con 802.1X antes de que el dispositivo conectado complete exitosamente su autenticación?",
        opciones: [
          "No autorizado (Unauthorized): bloquea todo el tráfico excepto tramas EAPoL, CDP y LLDP",
          "Totalmente abierto con acceso a todas las VLANs",
          "Apagado administrativamente (administratively down)",
          "En modo troncal 802.1Q"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m4-v3": {
    titulo: "Experto - M4 Video 3: Seguridad del Plano de Control (CoPP) y uRPF",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M4V3-879",
    preguntas: [
      {
        id: "exp_m4v3_1",
        pregunta: "¿Cuál es el objetivo principal de Control Plane Policing (CoPP) en un router empresarial o de borde?",
        opciones: [
          "Proteger la CPU del router limitando la tasa de paquetes dirigidos al plano de control (BGP, OSPF, SSH, ICMP) frente a ataques DoS",
          "Acelerar el reenvío de paquetes de datos en el plano de datos (CEF)",
          "Bloquear páginas web no autorizadas a los usuarios",
          "Cifrar las copias de seguridad de la configuración"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v3_2",
        pregunta: "¿Qué problema ocurre si se configura una política CoPP demasiado restrictiva sin clasificar adecuadamente los protocolos de enrutamiento?",
        opciones: [
          "Se pueden descartar paquetes Hello o Keepalive legítimos, provocando la caída de adyacencias OSPF o sesiones BGP",
          "Las interfaces físicas cambian a velocidad Half-Duplex",
          "Se borra la tabla de direcciones MAC",
          "El router reinicia su sistema operativo"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v3_3",
        pregunta: "¿Cómo funciona uRPF (Unicast Reverse Path Forwarding) en modo Estricto (Strict Mode) para mitigar ataques de IP Spoofing?",
        opciones: [
          "Verifica que la IP de origen del paquete exista en la tabla FIB y sea alcanzable exactamente por la misma interfaz por donde ingresó el paquete",
          "Bloquea todo el tráfico saliente hacia Internet",
          "Traduce todas las direcciones IP de origen mediante PAT",
          "Exige autenticación SSH antes de enrutar cualquier paquete"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v3_4",
        pregunta: "¿En qué escenario se debe usar uRPF en modo Loose (Flexible) en lugar de modo Strict?",
        opciones: [
          "En redes con enrutamiento asimétrico (como conexiones multihomed a dos ISP) donde el tráfico entra por un enlace y sale por otro",
          "En switches de Capa 2 sin enrutamiento IP",
          "En enlaces punto a punto aislados sin rutas dinámicas",
          "Cuando se desactiva Cisco Express Forwarding (CEF)"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v3_5",
        pregunta: "¿Qué tecnología de cifrado de Capa 2 (IEEE 802.1AE) protege el tráfico punto a punto entre switches o entre switch y host contra escuchas físicas?",
        opciones: [
          "MACsec",
          "IPsec",
          "SSL/TLS",
          "WEP"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m4-v4": {
    titulo: "Experto - M4 Video 4: Firewalls de Próxima Generación (NGFW) y ZBF",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M4V4-192",
    preguntas: [
      {
        id: "exp_m4v4_1",
        pregunta: "¿Qué diferencia a un Next-Generation Firewall (NGFW) de un firewall tradicional basado únicamente en puertos y estados (Stateful)?",
        opciones: [
          "Inspección profunda de paquetes (DPI) con visibilidad de aplicaciones (Capa 7), IPS integrado e inteligencia de amenazas",
          "Solo filtra direcciones MAC de origen y destino",
          "No soporta traducción de direcciones NAT",
          "Reemplaza por completo a los switches de acceso"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v4_2",
        pregunta: "¿Cómo opera Zone-Based Policy Firewall (ZBF) en routers Cisco IOS?",
        opciones: [
          "Agrupa interfaces en zonas de seguridad y aplica políticas de inspección sobre pares de zonas (Zone-Pairs) en una dirección específica",
          "Bloquea el tráfico dentro de la misma zona por defecto",
          "Usa únicamente ACLs estándar numeradas del 1 al 99",
          "Desactiva el enrutamiento dinámico entre subredes"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v4_3",
        pregunta: "¿Qué acción de ZBF permite el tráfico saliente de una zona interna hacia Internet y crea dinámicamente una entrada de estado para permitir el tráfico de retorno?",
        opciones: [
          "inspect",
          "pass",
          "drop",
          "log"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v4_4",
        pregunta: "¿Qué ocurre en Zone-Based Firewall si una interfaz pertenece a una zona de seguridad y otra interfaz NO pertenece a ninguna zona?",
        opciones: [
          "Todo el tráfico entre ambas interfaces queda bloqueado por defecto",
          "El tráfico fluye libremente sin restricciones",
          "Se aplica automáticamente NAT dinámico",
          "La interfaz sin zona pasa a modo promiscuo"
        ],
        correcta: 0
      },
      {
        id: "exp_m4v4_5",
        pregunta: "¿Qué es la zona 'self' en Cisco Zone-Based Firewall?",
        opciones: [
          "Una zona reservada del sistema que representa al propio router (tráfico generado por el router o destinado a sus propias interfaces)",
          "La zona asignada automáticamente a la VLAN nativa",
          "Una zona exclusiva para servidores DNS",
          "El túnel de respaldo hacia la nube"
        ],
        correcta: 0
      }
    ]
  }
};
