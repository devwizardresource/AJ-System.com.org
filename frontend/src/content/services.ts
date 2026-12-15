/**
 * Service portfolio. Every service gets its own page at /servicios/<slug>/
 * with: problem, detailed description, scope, methodology, benefits,
 * deliverables, target sectors and a quote CTA.
 *
 * Content rules: describe capabilities and process only. Do NOT add figures,
 * client names, certifications, brand names or "distribuidor autorizado"
 * claims unless they are verified by the company.
 *
 * PENDIENTE: validar con cada área líder el alcance real de su servicio
 * (cobertura geográfica, tiempos de respuesta de los ANS, herramientas
 * utilizadas) antes de publicar compromisos concretos.
 *
 * PENDIENTE: confirmar con la empresa si "Control de flotas y rutas",
 * "Gestión contractual y cumplimiento" y "Gestión contable y reportes
 * financieros" se venden a terceros como servicios independientes o solo como
 * respaldo dentro de los proyectos de tecnología. Si alguno se retira, los
 * conteos del sitio se ajustan solos (se derivan de SERVICES.length).
 *
 * Copy rule: describe what WE do for the client ("coordinamos", "validamos");
 * the internal areas are shown once per detail page ("Áreas que intervienen"),
 * so do not repeat area names inside the descriptions.
 */
import type { AreaId, PillarId } from "./areas";

export type MethodStep = { title: string; description: string };

export type Service = {
  slug: string;
  title: string;
  /** One-line summary for cards (≤ 140 chars) */
  short: string;
  pillar: PillarId;
  /** Lead area + supporting areas */
  areaId: AreaId;
  supportAreas: AreaId[];
  /** Real photo slug from content/media.ts */
  photo: string;
  /** 2–4 additional real photo slugs shown in the detail page gallery */
  gallery: string[];
  /** Optional real video slugs (content/media.ts VIDEOS) shown in "En la práctica" */
  videos?: string[];
  /** Need / problem it solves */
  problem: string;
  /** Detailed description (1–3 paragraphs) */
  description: string[];
  /** Scope & activities */
  scope: string[];
  methodology: MethodStep[];
  benefits: string[];
  deliverables: string[];
  /**
   * Target market ("Dirigido a"), NOT a track record.
   * PENDIENTE: confirmar con la empresa los sectores efectivamente atendidos.
   */
  sectors: string[];
  /** SEO keywords for the detail page */
  keywords: string[];
};

export const SERVICES: Service[] = [
  /* ------------------------------------------------------------------ */
  /* 1. Venta y suministro de equipos                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: "venta-equipos-tecnologicos",
    title: "Venta y suministro de equipos tecnológicos",
    short:
      "Computadores, portátiles, todo en uno, impresoras y periféricos para empresas y entidades, con entrega coordinada y trazable.",
    pillar: "equipos",
    areaId: "logistica",
    supportAreas: ["gerencia", "ingenieria", "juridica", "contabilidad"],
    photo: "lote-equipos-hp",
    gallery: ["torre-cajas-hp", "lote-perifericos", "bodega-inventario", "lote-equipos-oficina"],
    videos: ["verificacion-entrega", "inventario-bodega"],
    problem:
      "Renovar o ampliar el parque tecnológico suele implicar cotizar con varios proveedores, comparar especificaciones que no siempre son equivalentes, coordinar entregas parciales y, al final, conciliar seriales, facturas y garantías por separado. El resultado son retrasos, equipos que no se ajustan al uso real y poca trazabilidad sobre qué se entregó, dónde y a quién.",
    description: [
      "Suministramos computadores de escritorio, portátiles, equipos todo en uno, impresoras, periféricos y accesorios para empresas y entidades. Partimos del uso real de cada perfil de trabajo (administrativo, operativo, diseño, atención al público) para recomendar configuraciones adecuadas, sin sobredimensionar ni quedarnos cortos.",
      "Coordinamos el abastecimiento, la recepción en bodega, el control de inventario por serial y el despacho hasta las sedes que nos indiques. En el camino validamos las especificaciones técnicas, revisamos contigo las condiciones contractuales y emitimos una facturación clara, conciliada con lo entregado.",
      "Cada entrega se documenta con acta y relación de seriales, de modo que tu equipo de TI y tu área administrativa reciben información lista para incorporar al inventario de activos y para gestionar garantías cuando se necesiten.",
    ],
    scope: [
      "Levantamiento de necesidades por perfil de usuario, sede y tipo de uso.",
      "Recomendación de especificaciones técnicas y alternativas de configuración.",
      "Elaboración de propuesta económica con condiciones de entrega y garantía.",
      "Abastecimiento de computadores, portátiles, todo en uno, impresoras y periféricos.",
      "Recepción, verificación y almacenamiento en bodega con control por serial.",
      "Rotulado y organización de lotes por sede, área o usuario final.",
      "Transporte y entrega en las sedes del cliente, con descargue coordinado.",
      "Acta de entrega con relación de seriales y soporte para trámites de garantía.",
    ],
    methodology: [
      {
        title: "Diagnóstico de necesidades",
        description:
          "Revisamos contigo los perfiles de usuario, las cantidades, las sedes y los plazos para entender qué equipos necesitas y para qué.",
      },
      {
        title: "Propuesta técnica y comercial",
        description:
          "Presentamos configuraciones recomendadas, alternativas y condiciones de entrega y garantía, con un único documento fácil de comparar.",
      },
      {
        title: "Abastecimiento y recepción",
        description:
          "Gestionamos la compra, recibimos los equipos en bodega, verificamos cantidades y registramos cada serial en el inventario.",
      },
      {
        title: "Alistamiento de lotes",
        description:
          "Organizamos y rotulamos los equipos por sede o área de destino para que la distribución sea ordenada y verificable.",
      },
      {
        title: "Entrega y cierre",
        description:
          "Transportamos, descargamos y entregamos en sitio; firmamos el acta con seriales y cerramos el proceso con la facturación conciliada.",
      },
    ],
    benefits: [
      "Un solo proveedor responsable desde la cotización hasta la entrega.",
      "Equipos acordes con el uso real de cada perfil de trabajo.",
      "Trazabilidad por serial desde la bodega hasta el puesto de destino.",
      "Información lista para actualizar tu inventario de activos.",
      "Menos carga operativa para tus equipos de TI, compras y administración.",
      "Facturación y documentación conciliadas con lo efectivamente entregado.",
    ],
    deliverables: [
      "Propuesta técnica y económica con especificaciones por perfil.",
      "Cronograma de entregas por sede.",
      "Relación de equipos con seriales y ubicación de destino.",
      "Acta de entrega firmada por sede o lote.",
      "Factura y soportes conciliados con el acta de entrega.",
      "Información de garantía de cada equipo suministrado.",
    ],
    sectors: [
      "Empresas privadas medianas y grandes",
      "Entidades públicas",
      "Instituciones educativas",
      "Instituciones de salud",
      "Empresas de servicios y centros de contacto",
      "Organizaciones con varias sedes",
    ],
    keywords: [
      "venta de computadores para empresas",
      "suministro de equipos de cómputo",
      "portátiles corporativos",
      "computadores todo en uno",
      "impresoras para empresas",
      "periféricos y accesorios",
      "proveedor de tecnología Colombia",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 2. Alistamiento y despliegue de puestos                             */
  /* ------------------------------------------------------------------ */
  {
    slug: "alistamiento-despliegue-puestos",
    title: "Alistamiento y despliegue de puestos de trabajo",
    short:
      "Recibimos, configuramos, entregamos e instalamos los equipos puesto a puesto, listos para que tu equipo empiece a trabajar.",
    pillar: "servicios",
    areaId: "soporte",
    supportAreas: ["logistica", "ingenieria"],
    photo: "puestos-alistamiento-02",
    gallery: ["alistamiento-puestos", "puestos-alistamiento-01", "entrega-carro-plataforma", "puesto-todo-en-uno-01"],
    videos: ["lote-portatiles"],
    problem:
      "Cuando llegan decenas o cientos de equipos nuevos, el reto no termina con la compra: hay que desempacar, configurar, instalar, conectar periféricos, retirar el empaque y dejar cada puesto funcionando sin interrumpir la operación. Hacerlo con personal interno distrae a TI de sus tareas y suele generar puestos incompletos, configuraciones distintas y poca evidencia de lo instalado.",
    description: [
      "Nos encargamos de todo el recorrido del equipo hasta que queda operativo en el puesto de trabajo. Recibimos los equipos, los alistamos con la configuración que defina tu área de TI, los distribuimos dentro de tus instalaciones y los instalamos puesto a puesto con sus periféricos.",
      "Preparamos y validamos la configuración base (sistema operativo, aplicaciones, unión a dominio o las políticas que nos indiques), coordinamos la recepción y la distribución interna, hacemos la instalación y la puesta en marcha, y retiramos el material de empaque.",
      "Planificamos el despliegue por pisos, áreas o turnos para minimizar el impacto en la operación, y documentamos cada puesto instalado para que tengas certeza de qué equipo quedó en qué lugar y con qué usuario.",
    ],
    scope: [
      "Planeación del despliegue por sede, piso, área o turno de trabajo.",
      "Recepción y verificación de equipos y periféricos contra la orden de compra.",
      "Preparación de la configuración base definida por el cliente.",
      "Instalación de aplicaciones, unión a dominio y aplicación de políticas indicadas.",
      "Distribución interna de equipos hasta cada puesto de trabajo.",
      "Instalación física, conexión de periféricos y organización de cableado.",
      "Pruebas de encendido, red, impresión y acceso del usuario.",
      "Retiro y disposición ordenada del material de empaque.",
      "Retiro de equipos anteriores cuando se requiera, con relación por serial.",
    ],
    methodology: [
      {
        title: "Planeación del despliegue",
        description:
          "Definimos contigo el inventario de puestos, la configuración base, el orden de intervención y las ventanas de trabajo permitidas.",
      },
      {
        title: "Piloto y validación",
        description:
          "Configuramos e instalamos un grupo inicial de puestos para que tu equipo valide la configuración antes de replicarla.",
      },
      {
        title: "Alistamiento en serie",
        description:
          "Replicamos la configuración aprobada, rotulamos cada equipo con su destino y preparamos los lotes por área.",
      },
      {
        title: "Instalación puesto a puesto",
        description:
          "Distribuimos, instalamos y probamos cada puesto, retirando el empaque y dejando el espacio ordenado.",
      },
      {
        title: "Cierre y documentación",
        description:
          "Entregamos el acta por puesto o por área con seriales, usuario y ubicación, junto con el registro de novedades atendidas.",
      },
    ],
    benefits: [
      "Puestos listos para operar desde el primer día.",
      "Configuración homogénea en todos los equipos.",
      "Menor interrupción de la operación gracias a la planeación por áreas o turnos.",
      "Tu equipo de TI se enfoca en tareas estratégicas, no en desempacar equipos.",
      "Evidencia documental de cada puesto instalado.",
      "Instalaciones limpias y ordenadas al finalizar.",
    ],
    deliverables: [
      "Plan de despliegue con cronograma por área o sede.",
      "Configuración base documentada y validada en el piloto.",
      "Inventario de puestos instalados: serial, usuario y ubicación.",
      "Acta de entrega e instalación firmada por área.",
      "Registro de pruebas y novedades atendidas durante el despliegue.",
      "Relación de equipos retirados, cuando aplique.",
    ],
    sectors: [
      "Empresas en renovación tecnológica",
      "Entidades públicas",
      "Instituciones educativas y salas de cómputo",
      "Centros de contacto y operaciones con muchos puestos",
      "Instituciones de salud",
      "Organizaciones que abren o trasladan sedes",
    ],
    keywords: [
      "alistamiento de equipos",
      "despliegue de puestos de trabajo",
      "instalación de computadores empresas",
      "configuración de equipos corporativos",
      "renovación tecnológica",
      "puesta en marcha de equipos",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 3. Soporte técnico y mantenimiento                                  */
  /* ------------------------------------------------------------------ */
  {
    slug: "soporte-tecnico-mantenimiento",
    title: "Soporte técnico y mantenimiento",
    short:
      "Mesa de ayuda, atención remota y en sitio, y mantenimiento preventivo y correctivo con niveles de servicio acordados.",
    pillar: "servicios",
    areaId: "soporte",
    supportAreas: ["ingenieria", "logistica"],
    photo: "puesto-todo-en-uno-01",
    gallery: ["oficina-impresora-02", "equipos-en-sitio", "entrega-carro-plataforma"],
    // PENDIENTE: confirmar horarios de mesa de ayuda, cobertura geográfica y tiempos de respuesta por prioridad antes de publicarlos.
    problem:
      "Un equipo que no enciende, una impresora fuera de servicio o un usuario sin acceso detienen el trabajo. Sin un canal claro para reportar fallas, sin prioridades definidas y sin mantenimiento preventivo, los incidentes se repiten, los tiempos de solución son impredecibles y nadie tiene una visión real del estado del parque tecnológico.",
    description: [
      "Acompañamos la operación tecnológica de tu organización con un servicio de soporte estructurado: un canal único para reportar incidentes y solicitudes, atención remota para resolver rápido lo que no requiere desplazamiento y atención en sitio cuando el caso lo exige.",
      "Complementamos la atención de incidentes con planes de mantenimiento preventivo —limpieza, revisión de componentes, actualizaciones y verificación de funcionamiento— y con mantenimiento correctivo y gestión de garantías cuando un equipo falla. Los casos de mayor complejidad pasan a un segundo nivel técnico, y coordinamos el traslado de equipos y repuestos cuando es necesario.",
      "Los niveles de servicio (tiempos de respuesta y de solución por prioridad) se acuerdan contigo desde el inicio, y cada caso queda registrado para que puedas consultar su estado y analizar tendencias.",
    ],
    scope: [
      "Mesa de ayuda para el registro, clasificación y seguimiento de casos.",
      "Atención remota de incidentes y solicitudes de usuario.",
      "Atención en sitio para fallas que requieren intervención física.",
      "Mantenimiento preventivo programado de equipos de cómputo e impresión.",
      "Mantenimiento correctivo y diagnóstico de fallas de hardware y software.",
      "Gestión de garantías ante el fabricante o mayorista correspondiente.",
      "Instalación, traslado y reconfiguración de equipos y periféricos.",
      "Actualización de la hoja de vida de cada equipo intervenido.",
      "Informes periódicos de casos atendidos y recomendaciones.",
    ],
    methodology: [
      {
        title: "Levantamiento del parque tecnológico",
        description:
          "Identificamos los equipos, sedes, usuarios y servicios críticos para dimensionar el soporte que realmente necesitas.",
      },
      {
        title: "Acuerdo de niveles de servicio",
        description:
          "Definimos contigo canales de atención, horarios, prioridades y tiempos de respuesta y de solución para cada tipo de caso.",
      },
      {
        title: "Puesta en marcha",
        description:
          "Habilitamos el canal de reporte, socializamos el procedimiento con tus usuarios y programamos el plan de mantenimiento preventivo.",
      },
      {
        title: "Operación y seguimiento",
        description:
          "Atendemos casos de forma remota o en sitio, ejecutamos los mantenimientos y registramos cada intervención.",
      },
      {
        title: "Revisión y mejora continua",
        description:
          "Presentamos informes periódicos, analizamos fallas recurrentes y proponemos acciones para reducirlas.",
      },
    ],
    benefits: [
      "Un canal único y claro para reportar cualquier falla.",
      "Tiempos de atención predecibles, definidos en un acuerdo de servicio.",
      "Menos interrupciones gracias al mantenimiento preventivo.",
      "Mayor vida útil de los equipos.",
      "Visibilidad del estado del parque tecnológico y de los casos atendidos.",
      "Gestión de garantías sin que tu equipo tenga que hacer el seguimiento.",
    ],
    deliverables: [
      "Acuerdo de niveles de servicio (ANS) firmado.",
      "Procedimiento de reporte y atención de casos para usuarios.",
      "Cronograma de mantenimiento preventivo.",
      "Hoja de vida actualizada de cada equipo intervenido.",
      "Reportes técnicos de mantenimiento preventivo y correctivo.",
      "Informe periódico de casos, tiempos de atención y recomendaciones.",
    ],
    sectors: [
      "Empresas privadas sin área de TI propia o con equipo reducido",
      "Entidades públicas",
      "Instituciones educativas",
      "Instituciones de salud",
      "Oficinas con varias sedes",
      "Centros de contacto y operaciones administrativas",
    ],
    keywords: [
      "soporte técnico empresarial",
      "mesa de ayuda",
      "mantenimiento preventivo de computadores",
      "mantenimiento correctivo",
      "soporte en sitio",
      "acuerdo de niveles de servicio",
      "outsourcing de soporte TI",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 4. Software, licenciamiento y desarrollo                            */
  /* ------------------------------------------------------------------ */
  {
    slug: "software-licenciamiento-desarrollo",
    title: "Software empresarial, licenciamiento y desarrollo",
    short:
      "Licenciamiento de software original, desarrollo a la medida y automatización de procesos para tu operación.",
    pillar: "software",
    areaId: "ingenieria",
    supportAreas: ["soporte", "juridica"],
    photo: "alistamiento-puestos",
    gallery: ["puesto-todo-en-uno-02", "lote-portatiles-mesa", "equipos-portatiles-entrega"],
    problem:
      "Muchas organizaciones trabajan con licencias vencidas o mal asignadas, pagan por software que no usan o resuelven procesos críticos con hojas de cálculo y tareas manuales. Esto genera riesgos legales y de seguridad, costos innecesarios y reprocesos que consumen el tiempo de las personas.",
    description: [
      "Te ayudamos a que el software trabaje a favor de tu operación. En licenciamiento, revisamos qué licencias tienes, cuáles necesitas y cuáles sobran, y gestionamos la adquisición y renovación de software original con la modalidad que mejor se ajuste a tu organización.",
      "Cuando no existe una herramienta que resuelva tu proceso, diseñamos y desarrollamos soluciones a la medida: aplicaciones web, formularios, flujos de aprobación y automatizaciones que eliminan tareas repetitivas. Trabajamos por entregas incrementales para que veas avances reales desde las primeras semanas.",
      "También revisamos contigo los aspectos de propiedad intelectual, términos de licencia y tratamiento de datos, y nos encargamos de la instalación, la capacitación de usuarios y el acompañamiento posterior a la puesta en producción.",
    ],
    scope: [
      "Inventario y diagnóstico de licencias instaladas y en uso.",
      "Recomendación de modalidades de licenciamiento acordes con tu operación.",
      "Gestión de compra, renovación y asignación de licencias de software original.",
      "Levantamiento y documentación de procesos a automatizar.",
      "Diseño funcional y técnico de soluciones a la medida.",
      "Desarrollo de aplicaciones web, formularios y flujos de trabajo.",
      "Automatización de tareas repetitivas y generación de reportes.",
      "Pruebas, puesta en producción y capacitación de usuarios.",
      "Soporte y mantenimiento evolutivo de las soluciones desarrolladas.",
    ],
    methodology: [
      {
        title: "Descubrimiento",
        description:
          "Entendemos el proceso, los usuarios, los sistemas existentes y el resultado esperado; en licenciamiento, levantamos el inventario actual.",
      },
      {
        title: "Diseño de la solución",
        description:
          "Definimos alcance, prioridades, arquitectura y criterios de aceptación, y los validamos contigo antes de construir.",
      },
      {
        title: "Construcción por entregas",
        description:
          "Desarrollamos en ciclos cortos con demostraciones periódicas para ajustar a tiempo y evitar sorpresas al final.",
      },
      {
        title: "Pruebas y puesta en producción",
        description:
          "Probamos con usuarios reales, corregimos hallazgos y desplegamos la solución de forma controlada.",
      },
      {
        title: "Capacitación y acompañamiento",
        description:
          "Formamos a los usuarios, entregamos la documentación y acompañamos la operación inicial con soporte.",
      },
    ],
    benefits: [
      "Software original y correctamente licenciado, con menor riesgo legal.",
      "Pago solo por las licencias que realmente se usan.",
      "Procesos automatizados que reducen tareas manuales y errores.",
      "Soluciones diseñadas para tu forma de trabajar, no al revés.",
      "Avances visibles desde las primeras entregas.",
      "Documentación y transferencia de conocimiento a tu equipo.",
    ],
    deliverables: [
      "Inventario de licencias con recomendaciones de optimización.",
      "Licencias adquiridas o renovadas con sus soportes.",
      "Documento de requerimientos y diseño funcional.",
      "Solución de software desplegada en el ambiente acordado.",
      "Manual de usuario y documentación técnica.",
      "Acta de capacitación y de puesta en producción.",
    ],
    sectors: [
      "Empresas privadas en proceso de transformación digital",
      "Entidades públicas",
      "Instituciones educativas",
      "Empresas de servicios profesionales",
      "Organizaciones con procesos administrativos manuales",
    ],
    keywords: [
      "licenciamiento de software empresas",
      "software original",
      "desarrollo de software a la medida",
      "automatización de procesos",
      "aplicaciones web empresariales",
      "transformación digital Colombia",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 5. Integración de plataformas                                       */
  /* ------------------------------------------------------------------ */
  {
    slug: "integracion-plataformas",
    title: "Integración de plataformas",
    short:
      "Conectamos ERP, sistemas propios y aplicaciones de terceros para que la información fluya sin reprocesos.",
    pillar: "software",
    areaId: "ingenieria",
    supportAreas: ["gerencia", "soporte"],
    photo: "puesto-todo-en-uno-02",
    gallery: ["alistamiento-puestos", "equipos-portatiles-entrega", "lote-portatiles-mesa"],
    problem:
      "Cuando los sistemas de una organización no se comunican entre sí, las personas terminan copiando datos de una plataforma a otra. Eso genera errores de digitación, información desactualizada, cifras que no cuadran entre áreas y decisiones tomadas con datos incompletos.",
    description: [
      "Diseñamos e implementamos integraciones entre los sistemas que ya usas —ERP, software contable, plataformas de ventas, sistemas propios y aplicaciones de terceros— para que los datos viajen de forma automática, segura y verificable.",
      "Analizamos las fuentes de información, definimos la arquitectura de integración (servicios web, API, intercambio de archivos programado o sincronización de bases de datos) y construimos los conectores con validaciones y registro de errores. Definimos contigo los datos críticos para el negocio y acompañamos la operación una vez en producción.",
      "Priorizamos las integraciones que más reprocesos eliminan y las documentamos para que tu organización conserve el control y el conocimiento de cómo fluye su información.",
    ],
    scope: [
      "Mapeo de sistemas, fuentes de datos y flujos de información actuales.",
      "Identificación de reprocesos y datos críticos para cada área.",
      "Diseño de la arquitectura de integración y del modelo de datos.",
      "Desarrollo de conectores mediante API, servicios web o intercambio de archivos.",
      "Reglas de validación, transformación y homologación de datos.",
      "Registro de eventos, alertas y manejo de errores de sincronización.",
      "Pruebas integrales con datos reales en ambiente controlado.",
      "Puesta en producción, monitoreo inicial y documentación técnica.",
    ],
    methodology: [
      {
        title: "Mapa de sistemas",
        description:
          "Levantamos qué plataformas existen, qué información manejan y dónde se producen los reprocesos.",
      },
      {
        title: "Priorización",
        description:
          "Definimos contigo qué integraciones generan mayor impacto y en qué orden abordarlas.",
      },
      {
        title: "Diseño técnico",
        description:
          "Especificamos los mecanismos de integración, las reglas de datos, la seguridad y el manejo de errores.",
      },
      {
        title: "Construcción y pruebas",
        description:
          "Desarrollamos los conectores y los probamos de extremo a extremo con datos representativos.",
      },
      {
        title: "Producción y monitoreo",
        description:
          "Activamos la integración de forma gradual, monitoreamos su comportamiento y ajustamos lo necesario.",
      },
    ],
    benefits: [
      "Información consistente entre áreas y sistemas.",
      "Menos digitación manual y menos errores.",
      "Datos disponibles a tiempo para operar y decidir.",
      "Aprovechamiento de las plataformas que ya tienes.",
      "Alertas tempranas cuando una sincronización falla.",
      "Documentación que deja el conocimiento en tu organización.",
    ],
    deliverables: [
      "Mapa de sistemas y flujos de información.",
      "Documento de arquitectura de integración.",
      "Conectores desplegados y configurados en producción.",
      "Reglas de validación y homologación documentadas.",
      "Bitácora de eventos y procedimiento de manejo de errores.",
      "Manual técnico y acta de puesta en producción.",
    ],
    sectors: [
      "Empresas con ERP y sistemas complementarios",
      "Comercializadoras y distribuidoras",
      "Empresas de logística y transporte",
      "Entidades públicas con varios sistemas de información",
      "Instituciones educativas y de salud",
      "Empresas de servicios con operación en varias sedes",
    ],
    keywords: [
      "integración de sistemas",
      "integración ERP",
      "integración de plataformas empresariales",
      "API empresariales",
      "sincronización de datos",
      "interoperabilidad de sistemas",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 6. Control de flotas y rutas                                        */
  /* ------------------------------------------------------------------ */
  {
    slug: "control-flotas-rutas",
    title: "Control de flotas y rutas",
    short:
      "Visibilidad sobre vehículos, rutas y entregas para reducir tiempos y costos de tu operación logística.",
    pillar: "servicios",
    areaId: "logistica",
    supportAreas: ["ingenieria", "gerencia"],
    photo: "entrega-vehiculo",
    gallery: ["cargue-vehiculo-entrega", "descargue-montacargas", "equipo-descargue-camion", "bodega-montacargas"],
    problem:
      "Sin información confiable sobre dónde están los vehículos, qué rutas siguen y cuándo se completa cada entrega, la operación logística depende de llamadas y reportes manuales. Esto dificulta planear, responder a los clientes y controlar costos de combustible, tiempos muertos y entregas fallidas.",
    description: [
      "Aplicamos a tu operación la misma disciplina logística con la que gestionamos nuestras propias entregas de equipos. Te ayudamos a organizar la planeación de rutas, el seguimiento de vehículos y la confirmación de entregas con herramientas tecnológicas y procedimientos claros.",
      "Diagnosticamos la operación y definimos contigo los procesos y los indicadores que se revisarán en los tableros de control; luego implementamos e integramos con tus sistemas las herramientas de seguimiento y de confirmación de entrega.",
      "El objetivo es que tengas visibilidad diaria de tu flota y de tus entregas, y que puedas tomar decisiones de planeación basadas en datos y no en suposiciones.",
    ],
    scope: [
      "Diagnóstico de la operación de transporte, rutas y entregas actual.",
      "Definición de procesos de planeación, despacho y confirmación de entrega.",
      "Selección y configuración de herramientas de seguimiento de vehículos.",
      "Registro digital de entregas con evidencia (firma, foto o novedad).",
      "Integración de la información de rutas y entregas con tus sistemas.",
      "Definición de indicadores logísticos y tableros de seguimiento.",
      "Capacitación de conductores, despachadores y coordinadores.",
      "Acompañamiento en la estabilización y ajustes de la operación.",
    ],
    methodology: [
      {
        title: "Diagnóstico operativo",
        description:
          "Analizamos tu flota, tus rutas habituales, tus puntos de entrega y la forma en que hoy se registra la operación.",
      },
      {
        title: "Diseño de procesos e indicadores",
        description:
          "Definimos cómo se planea, despacha y confirma cada entrega, y qué indicadores se medirán.",
      },
      {
        title: "Implementación tecnológica",
        description:
          "Configuramos las herramientas de seguimiento y confirmación de entrega y las integramos con tus sistemas.",
      },
      {
        title: "Capacitación y arranque",
        description:
          "Formamos a conductores y coordinadores, y acompañamos los primeros ciclos de operación.",
      },
      {
        title: "Seguimiento y optimización",
        description:
          "Revisamos los indicadores contigo y proponemos ajustes de rutas, horarios y procesos.",
      },
    ],
    benefits: [
      "Visibilidad sobre vehículos, rutas y estado de las entregas.",
      "Evidencia digital de cada entrega realizada o novedad presentada.",
      "Mejor capacidad de respuesta ante tus clientes.",
      "Base de datos para planear rutas y recursos con criterio.",
      "Control de tiempos muertos y desviaciones de ruta.",
      "Indicadores logísticos disponibles para la dirección.",
    ],
    deliverables: [
      "Diagnóstico de la operación logística con oportunidades de mejora.",
      "Procedimientos de planeación, despacho y confirmación de entrega.",
      "Herramientas de seguimiento configuradas e integradas.",
      "Tablero de indicadores logísticos.",
      "Material y registro de capacitación del personal.",
      "Informe de estabilización con recomendaciones.",
    ],
    sectors: [
      "Empresas de distribución y comercialización",
      "Operadores logísticos y de transporte",
      "Empresas con flota propia de reparto",
      "Empresas de servicios técnicos en campo",
      "Entidades con operación de mensajería o despacho",
    ],
    keywords: [
      "control de flotas",
      "gestión de rutas",
      "seguimiento de vehículos",
      "confirmación de entregas",
      "indicadores logísticos",
      "tecnología para logística",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 7. Gestión contractual y cumplimiento                               */
  /* ------------------------------------------------------------------ */
  {
    slug: "gestion-contractual",
    title: "Gestión contractual y cumplimiento",
    short:
      "Acompañamiento en contratos de tecnología, documentación de ofertas, cumplimiento normativo y protección de datos personales.",
    pillar: "servicios",
    areaId: "juridica",
    supportAreas: ["gerencia", "contabilidad"],
    photo: "oficina-impresora-01",
    gallery: ["recepcion-estibas-equipo", "descargue-camion-supervision", "cajas-hp-detalle"],
    problem:
      "Adquirir tecnología o contratar servicios implica contratos, garantías, pólizas, acuerdos de nivel de servicio y obligaciones de protección de datos que muchas veces no se revisan a fondo. Un contrato ambiguo o un requisito omitido en un proceso de contratación puede traducirse en sobrecostos, incumplimientos y riesgos legales.",
    description: [
      "Acompañamos los aspectos legales de la relación comercial en proyectos de tecnología: estructuración y revisión de contratos, condiciones de garantía, acuerdos de nivel de servicio, cláusulas de confidencialidad y obligaciones de tratamiento de datos personales.",
      "Si participas como proveedor o aliado en procesos de contratación, te apoyamos en la documentación de la oferta y en el seguimiento de las obligaciones durante la ejecución, coordinando los aspectos técnicos, comerciales y financieros en un mismo equipo.",
      "Trabajamos con un enfoque preventivo: identificar riesgos antes de firmar y mantener la documentación en orden durante toda la ejecución, para que cada parte tenga claridad sobre lo pactado.",
    ],
    scope: [
      "Revisión y estructuración de contratos de suministro y servicios tecnológicos.",
      "Definición de cláusulas de garantía, niveles de servicio y confidencialidad.",
      "Apoyo en la documentación de tu oferta cuando participas como proveedor o aliado en procesos de contratación.",
      "Revisión de los requisitos jurídicos, financieros y técnicos que debe cumplir tu oferta.",
      "Seguimiento de obligaciones contractuales, pólizas y plazos.",
      "Orientación en el cumplimiento del régimen de protección de datos personales.",
      "Elaboración de acuerdos de confidencialidad y de tratamiento de datos.",
      "Gestión documental de actas, modificaciones y liquidaciones.",
    ],
    methodology: [
      {
        title: "Revisión inicial",
        description:
          "Analizamos el alcance del negocio, los documentos existentes y los requisitos que aplican a tu contrato u oferta.",
      },
      {
        title: "Identificación de riesgos",
        description:
          "Señalamos vacíos, ambigüedades y obligaciones críticas, y proponemos alternativas de redacción o de mitigación.",
      },
      {
        title: "Estructuración documental",
        description:
          "Preparamos o ajustamos contratos, anexos, acuerdos y la documentación que debes presentar.",
      },
      {
        title: "Seguimiento a la ejecución",
        description:
          "Controlamos plazos, entregables, pólizas y modificaciones durante la vigencia del contrato.",
      },
      {
        title: "Cierre y liquidación",
        description:
          "Consolidamos actas y soportes para un cierre ordenado de la relación contractual.",
      },
    ],
    benefits: [
      "Contratos claros que protegen a ambas partes.",
      "Menor riesgo de incumplimientos y sobrecostos.",
      "Ofertas presentadas con la documentación completa y en orden.",
      "Control de plazos, pólizas y obligaciones durante la ejecución.",
      "Mayor tranquilidad frente al régimen de protección de datos personales.",
      "Coordinación jurídica, financiera y técnica en un mismo equipo.",
    ],
    deliverables: [
      "Concepto de revisión contractual con riesgos y recomendaciones.",
      "Minutas de contrato, anexos y acuerdos ajustados.",
      "Lista de verificación de requisitos para tu oferta.",
      "Matriz de seguimiento de obligaciones, plazos y pólizas.",
      "Acuerdos de confidencialidad y de tratamiento de datos personales.",
      "Expediente documental del contrato con actas y soportes.",
    ],
    sectors: [
      "Empresas que contratan o renuevan tecnología",
      "Proveedores que participan en procesos de contratación",
      "Instituciones educativas",
      "Instituciones de salud",
      "Empresas que tratan datos personales de clientes o usuarios",
    ],
    keywords: [
      "gestión contractual",
      "contratos de tecnología",
      "documentación de ofertas",
      "protección de datos personales",
      "cumplimiento normativo",
      "acuerdos de nivel de servicio",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 8. Gestión contable y reportes financieros                          */
  /* ------------------------------------------------------------------ */
  {
    slug: "reportes-financieros",
    title: "Gestión contable y reportes financieros",
    short:
      "Cierres contables, conciliaciones y reportes financieros confiables para que decidas con información al día.",
    pillar: "servicios",
    areaId: "contabilidad",
    supportAreas: ["gerencia", "ingenieria"],
    photo: "cajas-hp-detalle",
    gallery: ["oficina-impresora-02", "lote-equipos-oficina", "bodega-inventario"],
    problem:
      "Cierres contables que se retrasan, conciliaciones pendientes y reportes que llegan tarde o no cuadran entre áreas impiden saber con certeza cómo va el negocio. Además, cuando la información no está ordenada a tiempo, cumplir el calendario de obligaciones se vuelve una carrera contra el reloj.",
    description: [
      "Apoyamos a tu organización en la gestión contable y financiera: registro y control de operaciones, conciliaciones, cierres periódicos y preparación de reportes que reflejen la realidad del negocio.",
      "Preparamos y organizamos la información soporte que tu contador o revisor fiscal necesita para el calendario de obligaciones, y ordenamos la información de activos tecnológicos —equipos, licencias y contratos de servicio— para que su registro contable sea coherente con el inventario físico.",
      "Cuando es posible, automatizamos la consolidación de la información y definimos contigo los reportes que la dirección necesita para tomar decisiones a tiempo.",
    ],
    scope: [
      "Registro y control de operaciones contables.",
      "Conciliaciones bancarias, de cartera y de proveedores.",
      "Cierres contables mensuales y anuales.",
      "Preparación de reportes financieros y de gestión para la dirección.",
      "Organización de la información soporte para el calendario de obligaciones.",
      "Apoyo en la gestión de facturación electrónica.",
      "Control contable de activos fijos y activos tecnológicos.",
      "Automatización de la consolidación de información financiera.",
    ],
    methodology: [
      {
        title: "Diagnóstico contable",
        description:
          "Revisamos el estado actual de la contabilidad, los procesos, los sistemas utilizados y las obligaciones vigentes.",
      },
      {
        title: "Plan de trabajo y calendario",
        description:
          "Definimos responsabilidades, fechas de cierre, el calendario de entrega de información y los reportes que recibirás.",
      },
      {
        title: "Normalización",
        description:
          "Ponemos al día conciliaciones y registros pendientes y estandarizamos los procedimientos.",
      },
      {
        title: "Operación periódica",
        description:
          "Ejecutamos los cierres y las conciliaciones, y entregamos la información soporte según el calendario acordado.",
      },
      {
        title: "Reporte y análisis",
        description:
          "Entregamos los reportes financieros con sus principales variaciones y recomendaciones para la dirección.",
      },
    ],
    benefits: [
      "Información financiera confiable y al día.",
      "Cierres contables en las fechas acordadas.",
      "Un calendario visible de cierres y entregas de información.",
      "Coherencia entre el inventario de activos y su registro contable.",
      "Reportes pensados para la toma de decisiones de la dirección.",
      "Menos tareas manuales gracias a la automatización.",
    ],
    deliverables: [
      "Diagnóstico contable con plan de normalización.",
      "Calendario de cierres y de entrega de información.",
      "Conciliaciones bancarias, de cartera y de proveedores.",
      "Reportes financieros periódicos.",
      "Informe de gestión financiera para la dirección.",
      "Registro de activos fijos y tecnológicos conciliado.",
    ],
    sectors: [
      "Pequeñas y medianas empresas",
      "Empresas de servicios",
      "Comercializadoras",
      "Empresas en crecimiento que necesitan ordenar su información",
      "Organizaciones con alto volumen de activos tecnológicos",
    ],
    keywords: [
      "gestión contable empresas",
      "reportes financieros",
      "cierre contable",
      "conciliaciones bancarias",
      "control de activos tecnológicos",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 9. Tableros ejecutivos                                              */
  /* ------------------------------------------------------------------ */
  {
    slug: "tableros-ejecutivos",
    title: "Tableros ejecutivos e inteligencia de negocio",
    short:
      "Los indicadores clave de cada área en un solo tablero, con alertas tempranas para la dirección.",
    pillar: "software",
    areaId: "gerencia",
    supportAreas: ["ingenieria", "contabilidad"],
    photo: "recepcion-estibas-equipo",
    gallery: ["puesto-todo-en-uno-02", "bodega-inventario", "estibas-oficina"],
    problem:
      "La información para dirigir la organización suele estar dispersa en hojas de cálculo, sistemas y correos de distintas áreas. Consolidarla toma días, cada área presenta cifras con criterios diferentes y, cuando el informe llega a la dirección, muchas decisiones ya se tomaron sin datos.",
    description: [
      "Diseñamos tableros ejecutivos que reúnen en una sola vista los indicadores clave de tu organización: comerciales, operativos, logísticos, financieros y de servicio. Cada indicador tiene una definición clara, una fuente identificada y un responsable.",
      "Partimos de tus objetivos estratégicos para definir qué medir y para qué; después conectamos las fuentes de datos, automatizamos su actualización, construimos las visualizaciones y validamos la coherencia de la información financiera.",
      "Los tableros incluyen alertas para las variables que se salen de los rangos definidos, de modo que la dirección pueda actuar a tiempo y no solo revisar resultados al cierre del periodo.",
    ],
    scope: [
      "Definición de objetivos estratégicos y preguntas de negocio a responder.",
      "Diseño del catálogo de indicadores con fórmula, fuente y responsable.",
      "Identificación y conexión de las fuentes de datos.",
      "Limpieza, transformación y modelado de la información.",
      "Diseño y construcción de tableros por nivel: dirección, áreas y operación.",
      "Configuración de alertas tempranas y umbrales.",
      "Automatización de la actualización de los datos.",
      "Capacitación de usuarios y acompañamiento en el uso de los tableros.",
    ],
    methodology: [
      {
        title: "Preguntas de negocio",
        description:
          "Trabajamos con la dirección para definir qué decisiones debe apoyar el tablero y qué preguntas debe responder.",
      },
      {
        title: "Catálogo de indicadores",
        description:
          "Definimos cada indicador con su fórmula, fuente, frecuencia, meta y responsable.",
      },
      {
        title: "Integración de datos",
        description:
          "Conectamos las fuentes, depuramos la información y construimos un modelo de datos confiable.",
      },
      {
        title: "Diseño y validación",
        description:
          "Construimos los tableros, los validamos con los usuarios y ajustamos visualizaciones y alertas.",
      },
      {
        title: "Adopción",
        description:
          "Capacitamos a los usuarios e incorporamos el tablero a las reuniones de seguimiento de la organización.",
      },
    ],
    benefits: [
      "Una sola versión de las cifras para toda la organización.",
      "Información actualizada sin consolidaciones manuales.",
      "Alertas tempranas para actuar antes del cierre del periodo.",
      "Indicadores con definición, fuente y responsable claros.",
      "Reuniones de seguimiento más cortas y enfocadas en decisiones.",
      "Visión transversal del desempeño de todas las áreas.",
    ],
    deliverables: [
      "Catálogo de indicadores documentado.",
      "Modelo de datos y conexiones a las fuentes configuradas.",
      "Tablero ejecutivo para la dirección.",
      "Tableros de seguimiento por área.",
      "Configuración de alertas y umbrales.",
      "Manual de uso y registro de capacitación.",
    ],
    sectors: [
      "Gerencias y juntas directivas de empresas privadas",
      "Entidades públicas con seguimiento a metas e indicadores",
      "Empresas con operación en varias sedes o regiones",
      "Empresas de logística y distribución",
      "Instituciones educativas y de salud",
    ],
    keywords: [
      "tableros ejecutivos",
      "inteligencia de negocio",
      "business intelligence Colombia",
      "indicadores de gestión",
      "KPI empresariales",
      "tablero de control gerencial",
    ],
  },
];

export function service(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function servicesByPillar(pillar: PillarId) {
  return SERVICES.filter((s) => s.pillar === pillar);
}

/** Related services: same business line first, then the rest (portfolio order). */
export function relatedServices(slug: string, limit = 3): Service[] {
  const current = service(slug);
  if (!current) return SERVICES.slice(0, limit);
  const others = SERVICES.filter((s) => s.slug !== slug);
  const same = others.filter((s) => s.pillar === current.pillar);
  const rest = others.filter((s) => s.pillar !== current.pillar);
  return [...same, ...rest].slice(0, limit);
}

/** All areas involved in a service (lead first). */
export function serviceAreas(s: Service): AreaId[] {
  return [s.areaId, ...s.supportAreas.filter((a) => a !== s.areaId)];
}
