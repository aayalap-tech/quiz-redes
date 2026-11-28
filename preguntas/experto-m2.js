module.exports = {
  "experto-m2-v1": {
    titulo: "Experto - M2 Video 1: Arquitectura MPLS y Etiquetado",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M2V1-514",
    preguntas: [
      {
        id: "exp_m2v1_1",
        pregunta: "¿En qué capa del modelo OSI opera conceptualmente MPLS al insertar su cabecera de 32 bits?",
        opciones: [
          "Entre Capa 2 (Enlace de Datos) y Capa 3 (Red), conocida como Capa 2.5",
          "Exclusivamente en Capa 7 (Aplicación)",
          "En Capa 1 (Física) mediante modulación óptica",
          "Por encima de TCP en Capa 4 (Transporte)"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v1_2",
        pregunta: "¿Qué nombre recibe el router de borde en una red MPLS encargado de imponer (Push) o retirar (Pop) la etiqueta inicial?",
        opciones: [
          "LER (Label Edge Router) o router PE (Provider Edge)",
          "LSR interno (P Router)",
          "Route Reflector",
          "Root Bridge"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v1_3",
        pregunta: "¿Qué protocolo distribuye dinámicamente las etiquetas MPLS entre los routers del proveedor?",
        opciones: [
          "LDP (Label Distribution Protocol)",
          "LLDP (Link Layer Discovery Protocol)",
          "LACP (Link Aggregation Control Protocol)",
          "LDAP"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v1_4",
        pregunta: "¿Qué operación realiza un router P (núcleo MPLS) cuando recibe un paquete etiquetado hacia otro router P?",
        opciones: [
          "Swap (intercambia la etiqueta entrante por una nueva etiqueta saliente sin inspeccionar la cabecera IP)",
          "Push (agrega tres etiquetas nuevas)",
          "Desencapsula el paquete hasta Capa 4",
          "Convierte la etiqueta en una dirección MAC broadcast"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v1_5",
        pregunta: "¿Qué es el Penultimate Hop Popping (PHP) en MPLS?",
        opciones: [
          "La eliminación de la etiqueta externa en el penúltimo router para ahorrarle una doble búsqueda al router PE de salida",
          "Un ataque de denegación de servicio contra tablas FIB",
          "El cifrado automático de paquetes MPLS con AES-256",
          "La fragmentación de paquetes mayores a 1500 bytes"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m2-v2": {
    titulo: "Experto - M2 Video 2: MPLS Layer 3 VPN (MP-BGP)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M2V2-829",
    preguntas: [
      {
        id: "exp_m2v2_1",
        pregunta: "¿Qué función cumple el Route Distinguisher (RD) en una red MPLS L3 VPN?",
        opciones: [
          "Anteponer un identificador de 64 bits a la ruta IPv4 del cliente para convertirla en una dirección VPNv4 única",
          "Cifrar el tráfico del cliente entre sucursales",
          "Definir el ancho de banda máximo garantizado por contrato",
          "Seleccionar el puerto físico hacia el router CE"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v2_2",
        pregunta: "¿Qué atributo se utiliza para controlar qué rutas VPNv4 se importan o exportan entre distintas VRFs en MPLS?",
        opciones: [
          "Route Target (RT)",
          "Route Distinguisher (RD)",
          "Router ID",
          "Local Preference"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v2_3",
        pregunta: "¿Qué extensión de BGP permite transportar prefijos VPNv4 entre los routers PE del proveedor?",
        opciones: [
          "MP-BGP (Multiprotocol BGP)",
          "RIPng",
          "OSPFv3",
          "EIGRP Named Mode"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v2_4",
        pregunta: "¿Cuántas etiquetas MPLS lleva habitualmente un paquete de cliente mientras viaja por el núcleo del proveedor en MPLS L3 VPN?",
        opciones: [
          "Dos etiquetas: la externa de transporte (LDP) y la interna de VPN (asignada por MP-BGP)",
          "Ninguna etiqueta, viaja en IP plano",
          "Una sola etiqueta estática compartida por todos los clientes",
          "Cuatro etiquetas VLAN Q-in-Q"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v2_5",
        pregunta: "¿Cómo se denomina el router ubicado en las instalaciones del cliente que se conecta directamente al Provider Edge (PE)?",
        opciones: [
          "CE (Customer Edge)",
          "P (Provider Core)",
          "ASBR",
          "ABR"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m2-v3": {
    titulo: "Experto - M2 Video 3: DMVPN (Dynamic Multipoint VPN)",
    tiempoSegundos: 60,
    codigoDesbloqueo: "EXP-M2V3-163",
    preguntas: [
      {
        id: "exp_m2v3_1",
        pregunta: "¿Qué combinación de tecnologías utiliza DMVPN para crear túneles dinámicos entre sucursales (Spokes)?",
        opciones: [
          "mGRE (Multipoint GRE), NHRP (Next Hop Resolution Protocol) e IPsec",
          "PPPoE, VLAN y Spanning Tree",
          "LACP, VTP y Telnet",
          "BGP, HSRP y NAT64"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v3_2",
        pregunta: "¿Cuál es la principal diferencia operativa entre DMVPN Fase 2 y DMVPN Fase 3?",
        opciones: [
          "Fase 3 usa mensajes NHRP Redirect y Shortcut, permitiendo sumarización de rutas en el Hub sin perder túneles directos Spoke-to-Spoke",
          "Fase 2 no soporta cifrado IPsec y Fase 3 sí",
          "Fase 3 obliga a que todo el tráfico pase siempre por el router central Hub",
          "Fase 2 solo funciona sobre redes IPv6 puras"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v3_3",
        pregunta: "¿Qué papel cumple el protocolo NHRP dentro de una topología DMVPN?",
        opciones: [
          "Resolver la dirección IP privada del túnel (overlay) hacia la dirección IP pública real (underlay) del destino",
          "Asignar direcciones IPv4 por DHCP a los usuarios finales",
          "Detectar caídas de enlaces de fibra óptica en menos de 10 ms",
          "Bloquear ataques de fuerza bruta SSH"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v3_4",
        pregunta: "¿Por qué se utiliza mGRE en lugar de túneles GRE punto a punto tradicionales en redes con cientos de sucursales?",
        opciones: [
          "Porque permite manejar múltiples destinos remotos desde una única interfaz Tunnel en el Hub, simplificando drásticamente la configuración",
          "Porque mGRE cifra el tráfico sin necesitar IPsec",
          "Porque aumenta la MTU física a 9000 bytes automáticamente",
          "Porque elimina la necesidad de tener salida a Internet"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v3_5",
        pregunta: "¿Qué beneficio brinda DMVPN cuando una sucursal (Spoke) tiene una dirección IP pública dinámica asignada por su ISP?",
        opciones: [
          "El Spoke se registra dinámicamente en el Hub (NHS) al conectarse, sin requerir cambios de configuración en el Hub",
          "El Hub le asigna una IP pública estática por BGP",
          "El túnel se mantiene activo sin paquetes Keepalive",
          "No requiere configurar claves precompartidas ni certificados"
        ],
        correcta: 0
      }
    ]
  },

  "experto-m2-v4": {
    titulo: "Experto - M2 Video 4: IPsec Avanzado, IKEv2 y MTU/MSS",
    tiempoSegundos: 55,
    codigoDesbloqueo: "EXP-M2V4-647",
    preguntas: [
      {
        id: "exp_m2v4_1",
        pregunta: "¿Qué ventaja clave ofrece IKEv2 frente a IKEv1 en túneles VPN sitio a sitio?",
        opciones: [
          "Menor cantidad de mensajes para establecer el túnel, soporte nativo de MOBIKE y autenticación asimétrica más flexible",
          "Elimina la necesidad de cifrar los datos del usuario",
          "Usa únicamente puertos TCP para atravesar firewalls",
          "No requiere negociación de algoritmos Diffie-Hellman"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v4_2",
        pregunta: "¿Por qué es necesario ajustar el comando 'ip tcp adjust-mss 1360' en interfaces de túnel GRE sobre IPsec?",
        opciones: [
          "Para evitar la fragmentación IP provocada por las cabeceras adicionales de GRE e IPsec sobre el límite MTU estándar de 1500 bytes",
          "Para duplicar la velocidad de descarga de archivos grandes",
          "Para habilitar la compresión de cabeceras UDP",
          "Para permitir el paso de tráfico multicast OSPF"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v4_3",
        pregunta: "¿Qué protocolo de la suite IPsec proporciona confidencialidad (cifrado), integridad y autenticación del paquete?",
        opciones: [
          "ESP (Encapsulating Security Payload - Protocolo IP 50)",
          "AH (Authentication Header - Protocolo IP 51)",
          "GRE (Protocolo IP 47)",
          "ICMP (Protocolo IP 1)"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v4_4",
        pregunta: "¿Para qué sirve el mecanismo NAT-Traversal (NAT-T) en conexiones IPsec?",
        opciones: [
          "Encapsular los paquetes ESP dentro de UDP puerto 4500 para que puedan atravesar dispositivos que realizan traducción NAT",
          "Traducir direcciones IPv6 a IPv4 dentro del túnel",
          "Acelerar el cálculo matemático de claves RSA",
          "Bloquear conexiones VPN desde países no autorizados"
        ],
        correcta: 0
      },
      {
        id: "exp_m2v4_5",
        pregunta: "¿Qué diferencia existe entre el modo Transporte y el modo Túnel en IPsec?",
        opciones: [
          "El modo Túnel cifra todo el paquete IP original y le añade una nueva cabecera IP externa; el modo Transporte solo cifra la carga útil manteniendo la cabecera IP original",
          "El modo Transporte es más seguro y se usa exclusivamente entre firewalls",
          "El modo Túnel solo funciona en redes locales sin enrutamiento",
          "No existe diferencia en el tamaño de las cabeceras generadas"
        ],
        correcta: 0
      }
    ]
  }
};