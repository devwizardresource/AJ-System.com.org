/**
 * NOVEDADES — guías prácticas y contenidos útiles para clientes.
 *
 * Reglas editoriales: artículos de valor (guías, listas de verificación,
 * buenas prácticas). No publicar estadísticas, clientes, cifras ni logros que
 * no estén verificados. Cada artículo usa una foto real (slug de content/media.ts).
 *
 * Para agregar un artículo: añade un objeto a NEWS y usa un slug único en
 * minúsculas y con guiones. Se ordena por fecha (más reciente primero); con la
 * misma fecha se respeta el orden de este arreglo (el primero es el destacado).
 *
 * Fechas: usa la fecha REAL de publicación. Las cuatro guías iniciales se
 * publican con el lanzamiento del sitio (2026-12-14). En pantalla solo se
 * muestra mes y año («Publicado: diciembre de 2026»).
 *
 * Categoría «Noticias de AJ System»: agrégala solo cuando exista un anuncio real
 * de la empresa; no crear noticias de relleno.
 */

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "ul"; items: (string | { term: string; text: string })[] };

export type NewsCategory = "planeacion" | "logistica" | "puestos" | "soporte";

export const NEWS_CATEGORIES: Record<NewsCategory, { label: string; color: string }> = {
  planeacion: { label: "Planeación", color: "#1ccaed" },
  logistica: { label: "Logística", color: "#2f7bff" },
  puestos: { label: "Puestos de trabajo", color: "#7a3cf0" },
  soporte: { label: "Soporte técnico", color: "#c824e4" },
};

export type NewsArticle = {
  slug: string;
  title: string;
  /** Resumen para tarjetas y meta description (≤ 200 caracteres) */
  excerpt: string;
  /** Fecha real de publicación ISO (AAAA-MM-DD); en pantalla se muestra mes y año */
  date: string;
  category: NewsCategory;
  /** Foto real (slug de content/media.ts) */
  photo: string;
  readingMinutes: number;
  /** Servicios relacionados (slugs de content/services.ts) */
  services?: string[];
  body: NewsBlock[];
};

export const NEWS_AUTHOR = "Equipo AJ System";

export const NEWS: NewsArticle[] = [
  {
    slug: "renovacion-equipos-computo-empresa",
    title: "Cómo planear la renovación de equipos de cómputo en tu empresa",
    excerpt:
      "Una renovación ordenada evita compras apresuradas, puestos detenidos y equipos sin garantía. Te proponemos un método en cinco pasos para planearla con tiempo, presupuesto y trazabilidad.",
    date: "2026-12-14",
    category: "planeacion",
    photo: "lote-portatiles-mesa",
    readingMinutes: 4,
    services: ["venta-equipos-tecnologicos", "alistamiento-despliegue-puestos"],
    body: [
      {
        type: "p",
        text: "Renovar los equipos de cómputo no es solo comprar máquinas nuevas. Es un proyecto que toca el presupuesto, la operación diaria, la seguridad de la información y la experiencia de cada colaborador. Cuando se planea con anticipación, el cambio pasa casi desapercibido; cuando se improvisa, aparecen puestos detenidos, compras de última hora y equipos que nadie sabe a quién se asignaron.",
      },
      { type: "h2", text: "1. Empieza por un inventario confiable", id: "inventario" },
      {
        type: "p",
        text: "Antes de definir cuántos equipos comprar, necesitas saber qué tienes. Un inventario útil no se limita a contar computadores: registra la información que te permitirá tomar decisiones.",
      },
      {
        type: "ul",
        items: [
          "Serial, marca y modelo de cada equipo.",
          "Usuario, área y sede asignados.",
          "Fecha de compra y estado de la garantía.",
          "Características principales: procesador, memoria, almacenamiento y sistema operativo.",
          "Estado físico y fallas reportadas en los últimos meses.",
        ],
      },
      {
        type: "p",
        text: "Si la información está dispersa en hojas de cálculo de distintas áreas, este es el momento de consolidarla en una sola fuente que puedan consultar tecnología, compras y contabilidad.",
      },
      { type: "h2", text: "2. Define criterios de renovación, no solo fechas", id: "criterios" },
      {
        type: "p",
        text: "La antigüedad es un criterio, pero no el único. Un equipo puede tener pocos años y no responder a las aplicaciones que usa el área; otro, más antiguo, puede seguir cumpliendo para tareas administrativas. Te sugerimos combinar varios criterios:",
      },
      {
        type: "ul",
        items: [
          { term: "Desempeño", text: "¿el equipo responde a las aplicaciones y cargas de trabajo actuales del usuario?" },
          { term: "Soporte y garantía", text: "¿el fabricante sigue ofreciendo actualizaciones y repuestos? ¿La garantía está vigente?" },
          { term: "Seguridad", text: "¿el sistema operativo todavía recibe parches de seguridad?" },
          { term: "Costo de mantenerlo", text: "¿las reparaciones y el tiempo perdido ya no se justifican frente a reemplazarlo?" },
        ],
      },
      { type: "h2", text: "3. Agrupa por perfiles de usuario", id: "perfiles" },
      {
        type: "p",
        text: "No todos los colaboradores necesitan el mismo equipo. Definir perfiles —por ejemplo, administrativo, operativo, diseño o ingeniería, directivo y movilidad— simplifica la compra, facilita el soporte y evita sobredimensionar o quedarse corto. Para cada perfil define el tipo de equipo (portátil, escritorio o todo en uno), las especificaciones mínimas, los periféricos y el software requerido.",
      },
      { type: "h2", text: "4. Planea por fases y alinéalas con el presupuesto", id: "fases" },
      {
        type: "p",
        text: "Renovar todo el parque al mismo tiempo rara vez es necesario. Una planeación por fases permite priorizar los puestos críticos, distribuir la inversión en varios periodos y aprender de cada entrega para mejorar la siguiente.",
      },
      {
        type: "ul",
        items: [
          "Prioriza los equipos que ya afectan la operación o que no reciben actualizaciones de seguridad.",
          "Programa las entregas en fechas y horarios que no interrumpan procesos clave, como cierres contables o atención al público.",
          "Reserva un margen de equipos para reemplazos imprevistos y nuevos ingresos de personal.",
        ],
      },
      { type: "h2", text: "5. Planea también la salida de los equipos antiguos", id: "salida" },
      {
        type: "p",
        text: "La renovación termina cuando los equipos anteriores salen de la operación de forma ordenada. Antes de reasignarlos, donarlos o darlos de baja, respalda la información, borra los datos de forma segura y actualiza el inventario y los registros contables del activo. Los residuos de aparatos eléctricos y electrónicos tienen reglas de gestión ambiental en Colombia: consulta con un gestor autorizado cómo disponerlos correctamente.",
      },
      { type: "h2", text: "Qué pedirle a tu proveedor", id: "proveedor" },
      {
        type: "ul",
        items: [
          "Ficha técnica clara por perfil y opciones equivalentes si cambia la disponibilidad de alguna referencia.",
          "Cronograma de entrega por fases y por sede.",
          "Relación de seriales y actas de entrega por lote.",
          "Condiciones de garantía y canal de soporte definidos desde el inicio.",
          "Alistamiento previo: configuración, software base y rotulado, si lo necesitas.",
        ],
      },
      {
        type: "p",
        text: "En AJ System acompañamos este proceso de punta a punta: desde la definición de perfiles y la cotización hasta la entrega, la instalación puesto a puesto y el soporte posterior. Si estás planeando una renovación, cuéntanos tu caso y te ayudamos a estructurarla.",
      },
    ],
  },
  {
    slug: "checklist-recepcion-lote-equipos",
    title: "Checklist para recibir un lote de equipos: seriales, actas y garantías",
    excerpt:
      "La recepción es el momento de validar lo que compraste. Esta lista de verificación te ayuda a recibir un lote de equipos sin dejar cabos sueltos: antes, durante y después de la entrega.",
    date: "2026-12-14",
    category: "logistica",
    photo: "cajas-hp-detalle",
    readingMinutes: 4,
    services: ["venta-equipos-tecnologicos", "gestion-contractual"],
    body: [
      {
        type: "p",
        text: "Cuando llega un lote de computadores, portátiles o impresoras, la tentación es firmar rápido y empezar a repartir. Sin embargo, la recepción es el único momento en que puedes confirmar, con el proveedor presente, que lo entregado coincide con lo contratado. Una diferencia que no se registra ese día suele convertirse en semanas de correos y reclamaciones.",
      },
      { type: "h2", text: "Antes de la entrega", id: "antes" },
      {
        type: "ul",
        items: [
          { term: "Ten a mano la orden de compra o el contrato", text: "con las cantidades, referencias y especificaciones acordadas." },
          { term: "Define quién recibe", text: "una persona con autorización para firmar y, si es posible, alguien de tecnología que valide lo técnico." },
          { term: "Prepara el espacio", text: "un área segura, con acceso para estibas o carros, donde los equipos no queden expuestos mientras se verifican." },
          { term: "Acuerda la hora y el acceso", text: "parqueadero, montacargas o ascensor de carga y permisos de ingreso para el personal y el vehículo." },
        ],
      },
      { type: "h2", text: "Durante la entrega", id: "durante" },
      {
        type: "p",
        text: "Verifica primero el estado externo y luego el contenido. Si el lote es grande, trabaja por estibas o por grupos y deja registro de cada uno.",
      },
      {
        type: "ul",
        items: [
          { term: "Estado del embalaje", text: "cajas sin golpes, humedad, cintas rotas o señales de apertura. Si encuentras novedades, fotografíalas y anótalas en el acta antes de firmar." },
          { term: "Cantidades", text: "cuenta las cajas por referencia y compáralas con la remisión." },
          { term: "Seriales", text: "verifica que los seriales de las etiquetas coincidan con la relación entregada por el proveedor. Es la base de la trazabilidad y de cualquier garantía futura." },
          { term: "Referencias y especificaciones", text: "confirma modelo, procesador, memoria, almacenamiento y accesorios incluidos frente a lo contratado." },
          { term: "Prueba de encendido por muestreo", text: "si el acuerdo lo permite, enciende algunos equipos para descartar daños de transporte." },
        ],
      },
      { type: "h2", text: "El acta de entrega", id: "acta" },
      {
        type: "p",
        text: "El acta es el documento que respalda lo recibido. Debe ser específica: un acta genérica que solo dice «se recibe a satisfacción» no te protege si después aparece una diferencia.",
      },
      {
        type: "ul",
        items: [
          "Fecha, lugar y nombres de quienes entregan y reciben.",
          "Número de la orden de compra, el contrato o la factura asociada.",
          "Relación de equipos por referencia, cantidad y serial (puede ir como anexo).",
          "Novedades encontradas, con fotos de soporte si las hay.",
          "Si la recepción es total o parcial, y qué queda pendiente.",
        ],
      },
      { type: "h2", text: "Garantías: lo que debes dejar claro", id: "garantias" },
      {
        type: "p",
        text: "Las condiciones de garantía dependen del fabricante, del tipo de equipo y de lo pactado en el contrato. Para que la garantía funcione el día que la necesites:",
      },
      {
        type: "ul",
        items: [
          "Conoce el término de garantía de cada tipo de equipo y desde qué fecha se cuenta.",
          "Identifica el canal para reportar fallas: proveedor, fabricante o ambos.",
          "Guarda facturas, actas y la relación de seriales en un repositorio compartido.",
          "Registra la fecha de entrega en tu inventario para saber cuándo vence cada garantía.",
        ],
      },
      { type: "h2", text: "Después de la entrega", id: "despues" },
      {
        type: "ul",
        items: [
          { term: "Actualiza el inventario", text: "asigna cada serial a un usuario, un área y una sede." },
          { term: "Etiqueta los activos", text: "con el código interno de tu empresa, si lo manejas." },
          { term: "Coordina el alistamiento", text: "configuración, software base y despliegue en los puestos de trabajo." },
          { term: "Cierra los pendientes", text: "si la entrega fue parcial, deja por escrito la fecha de la siguiente." },
        ],
      },
      {
        type: "p",
        text: "En nuestras entregas trabajamos con relación de seriales, actas por lote y verificación conjunta con el cliente. Si quieres que revisemos contigo el proceso de recepción de tu próxima compra, escríbenos.",
      },
    ],
  },
  {
    slug: "alistamiento-puestos-de-trabajo",
    title: "Puestos de trabajo listos para operar: qué incluye un buen alistamiento",
    excerpt:
      "Un equipo nuevo en su caja todavía no es un puesto de trabajo. Te contamos qué actividades componen un alistamiento completo para que tus colaboradores trabajen desde el primer día.",
    date: "2026-12-14",
    category: "puestos",
    photo: "puesto-todo-en-uno-01",
    readingMinutes: 3,
    services: ["alistamiento-despliegue-puestos", "soporte-tecnico-mantenimiento"],
    body: [
      {
        type: "p",
        text: "Entre la llegada de un equipo y el momento en que un colaborador lo usa sin contratiempos hay una serie de tareas que, si nadie las planea, terminan resolviéndose sobre la marcha: instalar programas, configurar el correo, conectar la impresora, buscar el cable que faltaba. A ese conjunto de actividades lo llamamos alistamiento.",
      },
      { type: "h2", text: "1. Imagen base y configuración", id: "configuracion" },
      {
        type: "p",
        text: "El punto de partida es definir cómo debe quedar cada equipo según el perfil de usuario.",
      },
      {
        type: "ul",
        items: [
          "Sistema operativo actualizado y con los parches de seguridad al día.",
          "Software base: ofimática, navegador, herramientas de colaboración y la protección de seguridad que defina tu empresa.",
          "Aplicaciones propias del área o del cargo.",
          "Unión al dominio o al servicio de gestión de dispositivos que use tu organización.",
          "Políticas de seguridad: cifrado, bloqueo de pantalla, cuentas de usuario y permisos.",
        ],
      },
      { type: "h2", text: "2. Licenciamiento en orden", id: "licenciamiento" },
      {
        type: "p",
        text: "Cada programa instalado debe estar respaldado por una licencia válida y asignada. Revisarlo durante el alistamiento evita riesgos legales y facilita las auditorías internas.",
      },
      { type: "h2", text: "3. Rotulado e inventario", id: "rotulado" },
      {
        type: "p",
        text: "Antes de salir hacia el puesto, cada equipo debe quedar identificado: serial registrado, código de activo, usuario y ubicación. Así, cuando llegue una solicitud de soporte, sabrás exactamente de qué equipo se trata.",
      },
      { type: "h2", text: "4. Entrega e instalación en el puesto", id: "instalacion" },
      {
        type: "p",
        text: "La instalación es mucho más que conectar el equipo a la corriente.",
      },
      {
        type: "ul",
        items: [
          "Ubicación del equipo, el monitor y los periféricos de forma ordenada y ergonómica.",
          "Conexión a la red cableada o inalámbrica y pruebas de navegación.",
          "Configuración de impresoras y recursos compartidos.",
          "Migración de la información del equipo anterior, si aplica.",
          "Retiro del embalaje y de los equipos reemplazados.",
        ],
      },
      { type: "h2", text: "5. Pruebas y acta por puesto", id: "pruebas" },
      {
        type: "p",
        text: "El cierre de cada puesto incluye una verificación con el usuario: inicia sesión, abre sus aplicaciones, imprime y confirma que tiene acceso a su información. Ese momento queda registrado en un acta individual o en un consolidado firmado por el responsable del área.",
      },
      { type: "h2", text: "Cómo saber si un puesto está realmente listo", id: "listo" },
      {
        type: "ul",
        items: [
          "El usuario inicia sesión con sus credenciales.",
          "Sus aplicaciones abren y funcionan sin errores.",
          "Imprime y accede a las carpetas compartidas.",
          "El equipo está registrado en el inventario con su serial y su usuario.",
          "El usuario sabe cómo y a quién reportar una falla.",
        ],
      },
      {
        type: "p",
        text: "En AJ System realizamos el alistamiento en bodega o en sitio, entregamos e instalamos puesto a puesto y dejamos registro de cada equipo. Si tienes un despliegue en puerta, cuéntanos cuántos puestos y sedes son, y lo planeamos contigo.",
      },
    ],
  },
  {
    slug: "soporte-preventivo-vs-correctivo",
    title: "Soporte preventivo vs. correctivo: cómo reducir tiempos de inactividad",
    excerpt:
      "Esperar a que algo falle sale caro en tiempo y productividad. Te explicamos la diferencia entre soporte preventivo y correctivo, y cómo combinarlos para que tu operación se detenga lo menos posible.",
    date: "2026-12-14",
    category: "soporte",
    photo: "oficina-impresora-01",
    readingMinutes: 3,
    services: ["soporte-tecnico-mantenimiento"],
    body: [
      {
        type: "p",
        text: "Todos los equipos fallan en algún momento. La pregunta es si la falla te toma por sorpresa en medio de un cierre de mes o si la anticipaste con una revisión programada. Ahí está la diferencia entre un modelo de soporte reactivo y uno que combina prevención y corrección.",
      },
      { type: "h2", text: "Qué es el soporte correctivo", id: "correctivo" },
      {
        type: "p",
        text: "Es la atención que se presta cuando ya hay un problema: un equipo que no enciende, una impresora que no imprime, un programa que dejó de abrir. Siempre será necesario, porque ninguna estrategia elimina por completo las fallas. Su debilidad es que llega tarde: cuando se activa, el usuario ya está detenido.",
      },
      { type: "h2", text: "Qué es el soporte preventivo", id: "preventivo" },
      {
        type: "p",
        text: "Son actividades programadas para reducir la probabilidad de fallas y detectar problemas antes de que afecten la operación.",
      },
      {
        type: "ul",
        items: [
          { term: "Mantenimiento físico", text: "limpieza interna y externa, revisión de ventiladores, conectores y cableado." },
          { term: "Mantenimiento lógico", text: "actualizaciones del sistema operativo y de las aplicaciones, revisión del espacio en disco y del estado del almacenamiento." },
          { term: "Seguridad", text: "verificación de la protección antimalware, los parches y las copias de seguridad." },
          { term: "Impresoras y periféricos", text: "revisión de consumibles, rodillos y conexiones." },
          { term: "Inventario", text: "actualización del estado de cada equipo y de sus garantías." },
        ],
      },
      { type: "h2", text: "Cómo combinarlos", id: "combinar" },
      {
        type: "p",
        text: "El objetivo no es elegir uno u otro, sino equilibrarlos. Estas prácticas ayudan:",
      },
      {
        type: "ul",
        items: [
          "Define un calendario de mantenimiento preventivo por tipo de equipo y por sede.",
          "Prográmalo en horarios de baja demanda para no interrumpir a los usuarios.",
          "Habilita un canal único para reportar fallas y registra cada caso.",
          "Acuerda tiempos de respuesta y de solución según la criticidad de cada puesto.",
          "Revisa periódicamente los casos correctivos para detectar fallas repetitivas.",
        ],
      },
      { type: "h2", text: "Las fallas repetitivas son información", id: "fallas-repetitivas" },
      {
        type: "p",
        text: "Cada caso correctivo deja una pista. Si el mismo modelo de equipo presenta la misma falla una y otra vez, o si un área concentra la mayoría de los reportes, hay una causa que se puede atacar: una configuración, un periférico defectuoso, una red inestable o equipos que ya cumplieron su ciclo. Analizar el historial de casos es la forma más directa de pasar de apagar incendios a prevenirlos.",
      },
      { type: "h2", text: "Qué incluir en un acuerdo de soporte", id: "acuerdo" },
      {
        type: "ul",
        items: [
          { term: "Alcance", text: "qué equipos, sedes y tipos de solicitud cubre." },
          { term: "Niveles de atención", text: "remoto, en sitio y escalamiento al fabricante." },
          { term: "Tiempos de respuesta", text: "acordados por prioridad." },
          { term: "Mantenimiento preventivo", text: "frecuencia y actividades incluidas." },
          { term: "Informes periódicos", text: "casos atendidos, hallazgos y recomendaciones." },
        ],
      },
      {
        type: "p",
        text: "Nuestro equipo de soporte técnico combina mantenimiento preventivo programado con atención correctiva y deja trazabilidad de cada caso. Si quieres revisar cómo está funcionando el soporte en tu empresa, conversemos.",
      },
    ],
  },
];

/** Artículos del más reciente al más antiguo (sort estable: misma fecha → orden de NEWS) */
export function newsSorted(): NewsArticle[] {
  return [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
}

export function latestNews(count = 3): NewsArticle[] {
  return newsSorted().slice(0, count);
}

export function newsBySlug(slug: string): NewsArticle | undefined {
  return NEWS.find((n) => n.slug === slug);
}

/** Otros artículos, priorizando la misma categoría */
export function relatedNews(slug: string, count = 3): NewsArticle[] {
  const current = newsBySlug(slug);
  return newsSorted()
    .filter((n) => n.slug !== slug)
    .sort((a, b) => Number(b.category === current?.category) - Number(a.category === current?.category))
    .slice(0, count);
}

const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
] as const;

/**
 * "diciembre de 2026" — publication month and year only. Parsed from the ISO
 * string (no Intl/time zone), so server and client output are always identical.
 */
export function formatNewsDate(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  return `${MONTHS[(month || 1) - 1]} de ${year}`;
}

/** Anchor id for an h2 block */
export function blockId(block: Extract<NewsBlock, { type: "h2" }>): string {
  return (
    block.id ??
    block.text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
}
