export const locales = { es: "Español", ca: "Català", en: "English" };
export type Locale = keyof typeof locales;
export const home = (lang: Locale) => (lang === "es" ? "/" : "/" + lang + "/");
export const copy = {
  es: {
    expand: "Ampliar",
    talk: "Hablemos",
    direct: "Otras formas de contacto",
    language: "Idioma",
    role: "Consultoría tecnológica",
    pitch:
      "Soy Victor Carpio. Desarrollo aplicaciones web y móviles. Trabajo contigo para decidir qué construir primero, ponerlo en marcha y mejorarlo con quienes lo usan.",
    start: "Cuéntame tu idea",
    see: "Explorar proyectos",
    clients: "He trabajado con",
    services: "¿En qué punto estás?",
    offers: [
      [
        "Tengo una idea",
        "Elegimos una tarea que hoy cuesta tiempo a tus usuarios. Desarrollo una primera versión que la resuelva de principio a fin y la probamos con ellos antes de ampliar el alcance.",
        "¿Quién lo usaría y qué necesita hacer hoy?",
        "Una primera versión funcional",
        "Nombre del proyecto",
        "Me gustaría que…",
      ],
      [
        "Quiero mejorar algo que ya existe",
        "Partimos de un problema que puedas reproducir. Si una pantalla tarda en cargar, medimos cuánto se va en red, servidor y navegador. Con esos datos elegimos el primer cambio y comprobamos su efecto.",
        "¿Dónde se atasca el proceso? Si puedes, incluye un enlace.",
        "Una mejora que se pueda medir",
        "Enlace a la aplicación",
        "El problema aparece cuando…",
      ],
      [
        "Necesito migrar una plataforma",
        "Identifico qué comparten las webs y qué necesita cada marca. Probamos la migración con una sección real y acordamos cómo volver atrás antes de tocar el resto.",
        "¿Qué queréis cambiar y qué debe seguir funcionando durante la migración?",
        "Una migración por etapas",
        "Plataforma actual",
        "Necesitamos conservar…",
      ],
      [
        "Busco apoyo para mi equipo",
        "Acordamos qué parte del proyecto puedo asumir. Trabajo en vuestro repositorio, reviso los cambios con el equipo y dejo documentadas las decisiones para el siguiente relevo.",
        "¿Qué parte del trabajo quieres delegar y durante cuánto tiempo?",
        "Una parte del proyecto a mi cargo",
        "Tecnologías del equipo",
        "Me vendría bien ayuda con…",
      ],
    ],
    projects: "Proyectos seleccionados",
    cases: [
      "Desarrollé la aplicación web y móvil para proteger la embarcación y a quienes iban a bordo. Permitía ajustar la frecuencia de seguimiento, delimitar la zona de fondeo y recibir avisos si el barco salía de ella o había indicios de inundación. En una emergencia, se podía consultar la última posición registrada.",
      "Desarrollé el panel de Shellock para consultar en tiempo real la ubicación y el estado de cada activo, desde cualquier lugar y a cualquier hora. También implementé la API para integrar esos datos en los sistemas de cada cliente.",
    ],
    career: "Trayectoria",
    now: "Actualidad",
    hub: "Ayudo a los equipos a priorizar mejoras a partir de lo que necesitan sus usuarios. Me encargo del desarrollo, desde la interfaz hasta los servicios que la alimentan.",
    rand: "En Ingersoll Rand trabajé en una plataforma concebida para que cada marca del grupo pudiera construir y gestionar su web sobre una misma base. La estructura de las páginas, el sistema de diseño y las funcionalidades se comparten. Los editores de cada marca adaptan los contenidos y la identidad visual. Así, una mejora desarrollada una sola vez puede llegar a todas las marcas.",
    freelance:
      "Desarrollé webs para profesionales y empresas, mejoré plataformas existentes y participé en migraciones. Trabajé en el desarrollo de un sistema IoT que sincronizaba la grabación de las cámaras con cada recogida de pedidos. En una fábrica de coches, colaboré en un sistema para localizar cada vehículo por estación de trabajo y registrar incidencias.",
    lead: "Empecé como desarrollador frontend y ascendí a responsable técnico del equipo. En páginas que visitaban miles de personas, impulsé buenas prácticas para reducir los tiempos de carga y adaptar la interfaz a distintos tamaños de pantalla.",
    cto: "Entré en Shellock como desarrollador fullstack y más adelante asumí el rol de CTO. Trabajé codo con codo con el CEO para consolidar el MVP. Los pilotos y las conversaciones con clientes nos ayudaban a definir las prioridades de la hoja de ruta. Yo me encargaba de implementar las mejoras acordadas.",
    contact: "¿Por dónde empezamos?",
    name: "Nombre",
    email: "Correo electrónico",
    msg: "Tu mensaje",
    date: "Proponer una fecha para hablar",
    hint: "Confirmaré la fecha y la hora por correo.",
    send: "Enviar mensaje",
    ok: "¡Gracias! He recibido tu mensaje.",
    fail: "No se ha podido enviar. Inténtalo de nuevo o escríbeme a hello@vcarpio.dev.",
    caseTitle: "Una plataforma web para todas las marcas del grupo",
    brandsLink: "Ver las marcas de Ingersoll Rand",
    randRole:
      "Primero participé en la migración de la plataforma web del grupo. Después desarrollé e implementé en Next.js los componentes y las funcionalidades que comparten las webs de las distintas marcas.",
    views: ["Empresa", "Colaborador", "IA"],
    visitor: "Soy",
    sections: [
      "Inicio",
      "Cómo trabajo",
      "Proyectos",
      "Trayectoria",
      "Contacto",
    ],
    current: "Consultor tecnológico independiente",
    partnerTitle: ["Hola, soy", "Victor."],
    partnerCTA: "Hablemos",
    partnerWork: "¿Qué hacemos juntos?",
    partnerContact: "Hagamos equipo.",
    partnerOptions: [
      [
        "Tengo un diseño",
        "Tú aportas el diseño. Yo implemento los componentes, los conecto con la API y me ocupo de los estados de carga y error. Revisamos juntos que el resultado funcione con datos reales.",
        "¿Qué pantallas tienes diseñadas y qué queda por resolver?",
        "Del diseño a la interfaz",
        "Enlace al diseño",
        "El diseño está en…",
      ],
      [
        "Me falta capacidad técnica",
        "Podemos dividir el trabajo por funcionalidades. Antes de empezar acordamos el contrato de la API, quién revisa cada cambio y cómo integramos las entregas.",
        "¿Con qué tecnologías trabajas y qué parte puedo asumir?",
        "Un acuerdo entre equipos",
        "Tu especialidad",
        "Podríamos repartirnos…",
      ],
      [
        "Preparamos una propuesta",
        "Revisamos el encargo y separamos lo que sabemos de lo que hay que preguntar al cliente. Te ayudo a estimar la parte técnica y a explicar las alternativas.",
        "¿Qué ha pedido el cliente y cuándo se presenta la propuesta?",
        "Una estimación con contexto",
        "Plazo de la propuesta",
        "La propuesta consiste en…",
      ],
      [
        "¿Qué aprendiste como CTO?",
        "Además de desarrollar la plataforma de Shellock, atendía a clientes. Escuchar cómo explicaban una incidencia me ayudaba a entender qué información les faltaba en pantalla.",
        "¿Qué duda tienes sobre trabajar en producto?",
        "Las pistas del soporte técnico",
        "",
        "Me gustaría saber…",
      ],
    ],
    swipe: "← → Perfiles · ↑ ↓ Secciones",
    questionsByMode: {
      business: "¿Qué quieres conseguir y en qué punto estás?",
      partner: "¿En qué podemos colaborar o qué te gustaría preguntarme?",
    },
    partnerLead:
      "Empecé programando interfaces y servicios. Hoy sigo escribiendo código y trabajo con clientes y equipos para decidir qué problemas resolver primero.",
    methodLabel: "Método",
    stackLabel: "Tecnologías",
    methodTitle: "Cómo trabajo",
    methodLead:
      "Mi primera pregunta suele ser la misma. ¿Qué tiene que poder hacer el usuario después de esta entrega?",
    stackTitle: "Mis herramientas",
    steps: [
      [
        "Acordamos qué entra",
        "Partimos de un caso concreto. Si un cliente necesita exportar pedidos, primero aclaramos qué datos usa y para qué. El resto puede esperar.",
      ],
      [
        "Lo implemento de principio a fin",
        "Preparo la consulta, la API y la descarga en la aplicación. Probamos el archivo con pedidos reales y comprobamos si sirve para el trabajo del cliente.",
      ],
      [
        "Dejo el relevo preparado",
        "Divido los cambios para que puedas revisarlos por separado. Dejo por escrito cómo probarlos, qué decidimos y qué queda pendiente.",
      ],
    ],
    tools: [
      [
        "Interfaz",
        "Convierto los diseños del equipo en componentes de React o Vue y los conecto con la API.",
      ],
      [
        "Web y contenidos",
        "Separo el código de las páginas del contenido que necesita editar el equipo.",
      ],
      [
        "Móvil",
        "Reutilizo la interfaz web y conecto las funciones que necesitan acceso al dispositivo.",
      ],
      [
        "API y pruebas",
        "Defino qué datos intercambian la aplicación y el servidor y pruebo qué ocurre si la respuesta cambia.",
      ],
      [
        "Datos y nube",
        "Elijo cómo almacenar y consultar los datos según las necesidades del producto y despliego los servicios en la nube.",
      ],
    ],
    applied: {
      business: {
        label: "+IA",
        title: "Del problema al resultado",
        intro:
          "Tú conoces el negocio y yo aporto el criterio técnico. Con el apoyo de la IA, exploramos más opciones y ponemos a prueba las ideas antes de decidir juntos qué hacer.",
        items: [
          [
            "Planificación",
            "Partimos de lo que quieres conseguir. Comparo distintas formas de llegar al objetivo y valoramos cuál encaja mejor con tus prioridades, plazos y presupuesto.",
          ],
          [
            "Validación",
            "Para saber pronto si vamos por buen camino, preparo un prototipo que puedas probar. Tus comentarios nos ayudan a ajustar la propuesta antes de desarrollarla.",
          ],
          [
            "Desarrollo",
            "Durante el desarrollo, la revisión asistida del código me permite detectar fallos a tiempo y simplificar la estructura sin frenar el ritmo de entrega.",
          ],
          [
            "Implementación",
            "Preparo el despliegue y automatizo las comprobaciones. Una vez en producción, medimos juntos el resultado y lo comparamos con el objetivo inicial.",
          ],
        ],
      },
      partner: {
        label: "+IA",
        title: "¿Hacemos equipo?",
        intro:
          "Si necesitas apoyo en un proyecto, acordamos qué parte asume cada uno y tomamos las decisiones técnicas juntos. Con la IA contrastamos ideas y revisamos el código que escribimos.",
        items: [
          [
            "Planificación",
            "Antes de repartir el trabajo, definimos el alcance de cada entrega, lo dividimos en tareas y revisamos qué dependencias condicionan el calendario.",
          ],
          [
            "Desarrollo",
            "Una segunda lectura del código complementa la experiencia de cada uno. Contrastamos soluciones, detectamos errores y simplificamos lo que cuesta mantener.",
          ],
          [
            "Automatización",
            "Identificamos pasos manuales que se repiten y los incorporamos al flujo de integración continua, desde la ejecución de pruebas hasta las comprobaciones previas al despliegue.",
          ],
          [
            "Pruebas",
            "A partir de los criterios acordados, preparamos pruebas para validar la implementación y comprobamos con el cliente si se ha cumplido el objetivo.",
          ],
        ],
      },
    },
    aiTitle: "Mapa del sitio",
    aiLead:
      "Elige una ruta según lo que quieras consultar. Cada enlace abre una sección concreta. Para cambiar de idioma, conserva el fragmento que empieza por #.",
    routes: "Rutas",
    localeLabel: "Idioma",
    back: "Anterior",
    forward: "Siguiente",
    more: "Ver cómo trabajo",
    collabLabel: "Colaborar",
  },
  ca: {
    expand: "Amplia",
    talk: "Parlem",
    direct: "Altres formes de contacte",
    language: "Idioma",
    role: "Consultoria tecnològica",
    pitch:
      "Soc en Victor Carpio. Desenvolupo aplicacions web i mòbils. Treballo amb tu per decidir què cal construir primer, posar-ho en marxa i millorar-ho amb qui ho fa servir.",
    start: "Explica’m la teva idea",
    see: "Veure projectes",
    clients: "He treballat amb",
    services: "En quin punt ets?",
    offers: [
      [
        "Tinc una idea",
        "Triem una tasca que avui fa perdre temps als usuaris. Desenvolupo una primera versió que la resolgui de principi a fi i la provem amb ells abans d’ampliar-ne l’abast.",
        "Qui ho faria servir i què necessita fer avui?",
        "Una primera versió funcional",
        "Nom del projecte",
        "M’agradaria que…",
      ],
      [
        "Vull millorar un producte",
        "Partim d’un problema reproduïble. Si una pantalla triga a carregar, mesurem el temps de xarxa, servidor i navegador. Triem el primer canvi i en comprovem l’efecte.",
        "On s’encalla el procés? Si pots, afegeix un enllaç.",
        "Una millora que es pugui mesurar",
        "Enllaç a l’aplicació",
        "El problema apareix quan…",
      ],
      [
        "He de migrar una plataforma",
        "Identifico què comparteixen els webs i què necessita cada marca. Provem la migració amb una secció real i acordem com tornar enrere abans de tocar la resta.",
        "Què voleu canviar i què ha de continuar funcionant?",
        "Una migració per etapes",
        "Plataforma actual",
        "Necessitem conservar…",
      ],
      [
        "Busco suport per al meu equip",
        "Acordem quina part del projecte puc assumir. Treballo al vostre repositori, reviso els canvis amb l’equip i documento les decisions per al relleu.",
        "Quina part vols delegar i durant quant de temps?",
        "Una part del projecte al meu càrrec",
        "Tecnologies de l’equip",
        "Em cal ajuda amb…",
      ],
    ],
    projects: "Projectes en acció",
    cases: [
      "Vaig desenvolupar l’aplicació web i mòbil per protegir l’embarcació i les persones a bord. Permetia ajustar la freqüència de seguiment, delimitar la zona de fondeig i rebre avisos si el vaixell en sortia o hi havia indicis d’inundació. En cas d’emergència, es podia consultar l’última posició registrada.",
      "Vaig desenvolupar el tauler de Shellock per consultar en temps real la ubicació i l’estat de cada actiu, des de qualsevol lloc i a qualsevol hora. També vaig implementar l’API per integrar aquestes dades als sistemes de cada client.",
    ],
    career: "Trajectòria",
    now: "Actualitat",
    hub: "Ajudo els equips a prioritzar millores a partir del que necessiten els usuaris. M’encarrego del desenvolupament, des de la interfície fins als serveis que l’alimenten.",
    rand: "A Ingersoll Rand vaig treballar en una plataforma concebuda perquè cada marca del grup pogués construir i gestionar el seu web sobre una mateixa base. Les marques comparteixen l’estructura de les pàgines, el sistema de disseny i les funcionalitats. Els editors de cada marca adapten els continguts i la identitat visual. Així, una millora desenvolupada una sola vegada pot arribar a totes les marques.",
    freelance:
      "Vaig desenvolupar webs per a professionals i empreses, millorar plataformes existents i participar en migracions. Vaig contribuir al desenvolupament d’un sistema IoT que sincronitzava la gravació de les càmeres amb cada recollida de comandes. En una fàbrica de cotxes, vaig col·laborar en un sistema per localitzar cada vehicle per estació de treball i registrar incidències.",
    lead: "Vaig començar com a desenvolupador frontend i em van promocionar a responsable tècnic de l’equip. En pàgines que visitaven milers de persones, vaig impulsar bones pràctiques per reduir els temps de càrrega i adaptar la interfície a diferents mides de pantalla.",
    cto: "Vaig entrar a Shellock com a desenvolupador fullstack i més endavant vaig assumir el càrrec de CTO. Vaig treballar colze a colze amb el CEO per consolidar l’MVP. Les proves pilot i les converses amb clients ens ajudaven a definir les prioritats del full de ruta. Jo m’encarregava d’implementar les millores acordades.",
    contact: "Per on comencem?",
    name: "Nom",
    email: "Correu electrònic",
    msg: "El teu missatge",
    date: "Proposar una data per parlar",
    hint: "Et confirmaré la data i l’hora per correu.",
    send: "Enviar missatge",
    ok: "Gràcies! He rebut el teu missatge.",
    fail: "No s’ha pogut enviar. Torneu-ho a provar o escriviu-me a hello@vcarpio.dev.",
    caseTitle: "Una plataforma web per a totes les marques del grup",
    brandsLink: "Veure les marques d’Ingersoll Rand",
    randRole:
      "Primer vaig participar en la migració de la plataforma web del grup. Després vaig desenvolupar i implementar amb Next.js els components i les funcionalitats que comparteixen els webs de les diferents marques.",
    views: ["Empresa", "Col·laborador", "IA"],
    visitor: "Soc",
    sections: ["Inici", "Com treballo", "Projectes", "Trajectòria", "Contacte"],
    current: "Consultor tecnològic independent",
    partnerTitle: ["Hola, soc", "en Victor."],
    partnerCTA: "Parlem-ne",
    partnerWork: "Què fem plegats?",
    partnerContact: "Fem equip.",
    partnerOptions: [
      [
        "Tinc un disseny",
        "Tu aportes el disseny. Jo implemento els components, els connecto amb l’API i m’ocupo dels estats de càrrega i error. Revisem plegats el resultat amb dades reals.",
        "Quines pantalles tens dissenyades i què falta resoldre?",
        "Del disseny a la interfície",
        "Enllaç al disseny",
        "El disseny és a…",
      ],
      [
        "Em falta capacitat tècnica",
        "Dividim la feina per funcionalitats. Acordem el contracte de l’API, qui revisa els canvis i com integrem els lliuraments.",
        "Amb quines tecnologies treballes i què puc assumir?",
        "Un acord entre equips",
        "La teva especialitat",
        "Ens podríem repartir…",
      ],
      [
        "Preparem una proposta",
        "Revisem l’encàrrec i separem el que sabem del que cal preguntar. T’ajudo a estimar la part tècnica i explicar les alternatives.",
        "Què ha demanat el client i quan cal presentar la proposta?",
        "Una estimació amb context",
        "Termini de la proposta",
        "La proposta consisteix en…",
      ],
      [
        "Què vas aprendre com a CTO?",
        "A Shellock també atenia clients. Escoltar com explicaven una incidència m’ajudava a entendre quina informació els faltava a la pantalla.",
        "Què vols saber sobre treballar en producte?",
        "Les pistes del suport tècnic",
        "",
        "M’agradaria saber…",
      ],
    ],
    swipe: "← → Perfils · ↑ ↓ Seccions",
    questionsByMode: {
      business: "Què vols aconseguir i en quin punt et trobes?",
      partner: "En què podem col·laborar o què em vols preguntar?",
    },
    partnerLead:
      "Vaig començar programant interfícies i serveis. Avui continuo escrivint codi i treballo amb clients i equips per decidir quins problemes cal resoldre primer.",
    methodLabel: "Mètode",
    stackLabel: "Tecnologies",
    methodTitle: "Com treballo",
    methodLead:
      "La primera pregunta que faig sol ser la mateixa. Què ha de poder fer l’usuari després d’aquesta entrega?",
    stackTitle: "Les meves eines",
    steps: [
      [
        "Acordem què hi entra",
        "Partim d’un cas concret. Si un client necessita exportar comandes, primer aclarim quines dades utilitza i per a què. La resta pot esperar.",
      ],
      [
        "Ho implemento de principi a fi",
        "Preparo la consulta, l’API i la descàrrega a l’aplicació. Provem el fitxer amb comandes reals i comprovem si serveix per a la feina del client.",
      ],
      [
        "Preparo el relleu",
        "Divideixo els canvis perquè els puguis revisar per separat. Deixo per escrit com provar-los, què hem decidit i què queda pendent.",
      ],
    ],
    tools: [
      [
        "Interfície",
        "Converteixo els dissenys de l’equip en components de React o Vue i els connecto amb l’API.",
      ],
      [
        "Web i continguts",
        "Separo el codi de les pàgines del contingut que necessita editar l’equip.",
      ],
      [
        "Mòbil",
        "Reutilitzo la interfície web i connecto les funcions que necessiten accés al dispositiu.",
      ],
      [
        "API i proves",
        "Defineixo quines dades intercanvien l’aplicació i el servidor i provo què passa si la resposta canvia.",
      ],
      [
        "Dades i núvol",
        "Trio com desar i consultar les dades segons les necessitats del producte i desplego els serveis al núvol.",
      ],
    ],
    applied: {
      business: {
        label: "+IA",
        title: "Del problema al resultat",
        intro:
          "Tu coneixes el negoci i jo hi aporto el criteri tècnic. Amb el suport de la IA, explorem més opcions i posem a prova les idees abans de decidir plegats què fem.",
        items: [
          [
            "Planificació",
            "Partim del que vols aconseguir. Comparo diferents maneres d’arribar a l’objectiu i valorem quina encaixa millor amb les teves prioritats, els terminis i el pressupost.",
          ],
          [
            "Validació",
            "Per saber aviat si anem pel bon camí, preparo un prototip que puguis provar. Els teus comentaris ens ajuden a ajustar la proposta abans de desenvolupar-la.",
          ],
          [
            "Desenvolupament",
            "Durant el desenvolupament, la revisió assistida del codi em permet detectar errors a temps i simplificar l’estructura sense frenar el ritme de lliurament.",
          ],
          [
            "Implementació",
            "Preparo el desplegament i automatitzo les comprovacions. Un cop en producció, mesurem plegats el resultat i el comparem amb l’objectiu inicial.",
          ],
        ],
      },
      partner: {
        label: "+IA",
        title: "Fem equip?",
        intro:
          "Si necessites suport en un projecte, acordem de quina part s’encarrega cadascú i prenem les decisions tècniques plegats. Amb la IA contrastem idees i revisem el codi que escrivim.",
        items: [
          [
            "Planificació",
            "Abans de repartir la feina, definim l’abast de cada lliurament, el dividim en tasques i revisem quines dependències condicionen el calendari.",
          ],
          [
            "Desenvolupament",
            "Una segona lectura del codi complementa l’experiència de cadascú. Comparem solucions, detectem errors i simplifiquem allò que costa mantenir.",
          ],
          [
            "Automatització",
            "Identifiquem els passos manuals que es repeteixen i els incorporem al flux d’integració contínua, des de l’execució de proves fins a les comprovacions prèvies al desplegament.",
          ],
          [
            "Proves",
            "A partir dels criteris acordats, preparem proves per validar la implementació i comprovem amb el client si hem assolit l’objectiu.",
          ],
        ],
      },
    },
    aiTitle: "Mapa del lloc",
    aiLead:
      "Tria una ruta segons el que vulguis consultar. Cada enllaç obre una secció concreta. Per canviar d’idioma, conserva el fragment que comença per #.",
    routes: "Rutes",
    localeLabel: "Idioma",
    back: "Anterior",
    forward: "Següent",
    more: "Com treballo",
    collabLabel: "Col·laborar",
  },
  en: {
    expand: "Enlarge",
    talk: "Let’s talk",
    direct: "Other ways to get in touch",
    language: "Language",
    role: "Technology consulting",
    pitch:
      "I’m Victor Carpio. I build web and mobile applications. I work with you to decide what to ship first, put it into production and improve it with the people who use it.",
    start: "Tell me your idea",
    see: "Explore projects",
    clients: "I have worked with",
    services: "Where are you starting from?",
    offers: [
      [
        "I have an idea",
        "We pick a task that costs your users time. I build a first version that handles it end to end and we test it with them before expanding the scope.",
        "Who would use it and what do they need to do today?",
        "A working first release",
        "Project name",
        "I’d like to…",
      ],
      [
        "I want to improve a product",
        "We start with a problem you can reproduce. For a slow page, we measure time spent on the network, server and browser. Then we choose one change and check its impact.",
        "Where does the process stall? Share a link if you can.",
        "A measurable improvement",
        "Application URL",
        "The problem appears when…",
      ],
      [
        "I need to migrate a platform",
        "I identify what the sites share and what each brand needs. We migrate a real section and agree on a rollback plan before touching the rest.",
        "What needs to change and what must keep running?",
        "A phased migration",
        "Current platform",
        "We need to keep…",
      ],
      [
        "My team needs support",
        "We agree on an area I can own. I work in your repository, review changes with the team and document decisions for handover.",
        "What would you like to delegate and for how long?",
        "Owning a piece of the project",
        "Team technologies",
        "We need help with…",
      ],
    ],
    projects: "Project showcase",
    cases: [
      "I built the web and mobile app to help protect boats and the people on board. Owners could set tracking intervals, draw a geofence around an anchorage and get alerts if the boat crossed the boundary or showed signs of flooding. In an emergency, they could check the last recorded position.",
      "I built Shellock’s dashboard so clients could check the location and status of each asset in real time, anywhere, anytime. I also developed the API that let them bring that data into their own systems.",
    ],
    career: "Career journey",
    now: "Present",
    hub: "I help teams prioritise improvements based on user needs and build them across the interface and backend services.",
    rand: "At Ingersoll Rand, I helped build a platform that lets each brand in the group create and manage its own website on a common foundation. Brands share page structure, a design system and features. Editors can tailor content and visual identity to their brand. A feature built once can then roll out across the entire portfolio.",
    freelance:
      "I built websites for independent professionals and businesses, improved existing platforms and helped with migrations. I contributed to an IoT system that synced camera recordings with order pickups. At a car factory, I helped develop a system to track which workstation each vehicle was at and log incidents.",
    lead: "I joined as a frontend developer and was promoted to Frontend Tech Lead. On pages visited by thousands of people, I championed coding practices that kept load times low and layouts responsive across screen sizes.",
    cto: "I joined Shellock as a fullstack developer and later became CTO. I worked closely with the CEO to strengthen our MVP. We used feedback from pilots and customer conversations to decide what belonged on the roadmap, and I built those features.",
    contact: "Where shall we start?",
    name: "Name",
    email: "Email",
    msg: "Your message",
    date: "Suggest a date for a call",
    hint: "I’ll confirm the date and time by email.",
    send: "Send message",
    ok: "Thanks! I’ve received your message.",
    fail: "Unable to send. Please retry or email hello@vcarpio.dev.",
    caseTitle: "One web platform for every brand in the group",
    brandsLink: "Explore Ingersoll Rand’s brands",
    randRole:
      "I first worked on migrating the group’s web platform. I then developed and implemented the shared Next.js components and features used across the group’s brand websites.",
    views: ["Business", "Collaborator", "AI"],
    visitor: "I’m here as",
    sections: ["Home", "How I work", "Projects", "Career journey", "Contact"],
    current: "Independent technology consultant",
    partnerTitle: ["Hello, I’m", "Victor."],
    partnerCTA: "Let’s talk",
    partnerWork: "What can we build together?",
    partnerContact: "Let’s team up.",
    partnerOptions: [
      [
        "I have a design",
        "You provide the design. I implement the components, connect them to the API and handle loading and error states. We review the result together using real data.",
        "What’s designed and what still needs work?",
        "From design to interface",
        "Design URL",
        "The design is at…",
      ],
      [
        "I need engineering support",
        "We divide work by feature. We agree on the API contract, who reviews changes and how we integrate releases.",
        "Which technologies are you using and what can I take on?",
        "An agreement between teams",
        "Your speciality",
        "We could split…",
      ],
      [
        "We’re writing a proposal",
        "We separate what we know from what we need to ask the client. I help estimate technical work and explain the options.",
        "What did the client request and when is the proposal due?",
        "An estimate with context",
        "Proposal deadline",
        "The proposal covers…",
      ],
      [
        "What did you learn as CTO?",
        "I also worked directly with customers at Shellock. Hearing them describe an issue helped me see what information was missing on screen.",
        "What would you like to know about product work?",
        "Clues from customer support",
        "",
        "I’d like to know…",
      ],
    ],
    swipe: "← → Profiles · ↑ ↓ Sections",
    questionsByMode: {
      business: "What do you want to achieve and where are you now?",
      partner: "What could we work on together, or what would you like to ask?",
    },
    partnerLead:
      "I started out building interfaces and backend services. Working directly with customers drew me into deciding which problems our team should tackle first. I still write code.",
    methodLabel: "Process",
    stackLabel: "Tools",
    methodTitle: "How I work",
    methodLead:
      "I usually start with one question. What should a user be able to do after this release?",
    stackTitle: "My toolkit",
    steps: [
      [
        "We agree on scope",
        "Take a customer who needs to export orders. We start by finding out which fields they use and why. Everything else can wait.",
      ],
      [
        "I build it end to end",
        "I write the query, implement the API and add the download to the app. We test the file with real orders and check whether it works for the customer.",
      ],
      [
        "I prepare the handover",
        "I split changes into small pieces you can review separately. I write down how to test them, what we decided and what’s left.",
      ],
    ],
    tools: [
      [
        "Interface",
        "I turn the team’s designs into React or Vue components and connect them to the API.",
      ],
      [
        "Web and content",
        "I separate page code from the content the team needs to edit.",
      ],
      [
        "Mobile",
        "I reuse the web interface and connect features that need access to the device.",
      ],
      [
        "APIs and testing",
        "I define what the app and server exchange and test what happens if a response changes.",
      ],
      [
        "Data and cloud",
        "I choose how to store and query data based on the product’s needs and deploy services in the cloud.",
      ],
    ],
    applied: {
      business: {
        label: "+AI",
        title: "From problem to outcome",
        intro:
          "You know your business, and I bring the technical perspective. With AI support, we explore more options and test our ideas before deciding together how to proceed.",
        items: [
          [
            "Planning",
            "We start with what you want to achieve. I compare different approaches, and we weigh them against your priorities, timeline and budget.",
          ],
          [
            "Validation",
            "To check early on that we’re heading in the right direction, I build a prototype you can try. Your feedback helps us refine the proposal before development begins.",
          ],
          [
            "Development",
            "During development, assisted code reviews help me catch bugs early and simplify the structure while keeping delivery on track.",
          ],
          [
            "Implementation",
            "I plan the rollout and automate the checks. Once the solution is live, we measure the results together against our original goal.",
          ],
        ],
      },
      partner: {
        label: "+AI",
        title: "Shall we team up?",
        intro:
          "If you need a hand with a project, we agree on who takes on each part and make technical decisions together. We use AI to challenge our ideas and review the code we write.",
        items: [
          [
            "Planning",
            "Before we divide up the work, we define the scope of each release, break it down into tasks and check which dependencies affect the schedule.",
          ],
          [
            "Development",
            "A second look at the code complements each developer’s expertise. We compare approaches, catch errors and simplify code that’s hard to maintain.",
          ],
          [
            "Automation",
            "We identify repetitive manual steps and automate them in our continuous integration pipeline, from running tests to checking that a release is ready to deploy.",
          ],
          [
            "Testing",
            "We build tests around the agreed acceptance criteria to verify the implementation, then check with the client whether we’ve met the original goal.",
          ],
        ],
      },
    },
    aiTitle: "Site map",
    aiLead:
      "Choose a route based on what you want to explore. Each link opens a specific section. Keep the fragment starting with # when switching languages.",
    routes: "Routes",
    localeLabel: "Language",
    back: "Previous",
    forward: "Next",
    more: "How I work",
    collabLabel: "Collaborate",
  },
};
