/**
 * Content for the "Nosotros" page (/nosotros/).
 *
 * ⚠️ Honesty rule: this file never states numbers, dates, clients,
 * certifications or awards that have not been verified. Fields marked
 * `// PENDIENTE:` must be filled with the company's real data; the page only
 * renders them once they have a value (conditional rendering).
 *
 * Mission, vision, objectives and values are PROPOSALS written for the company
 * to review and adjust before publishing.
 */
import type { AreaId } from "./areas";
import {
  BarcodeIcon,
  BriefcaseIcon,
  ClientCareIcon,
  CompassIcon,
  ConfigIcon,
  DocumentCheckIcon,
  EducationIcon,
  GrowthIcon,
  HandshakeIcon,
  HealthIcon,
  HorizonIcon,
  InnovationIcon,
  InstitutionIcon,
  IntegrityIcon,
  LifecycleIcon,
  MultiSiteIcon,
  NodesIcon,
  OfficeIcon,
  QualityIcon,
  ResponsibilityIcon,
  ScaleIcon,
  ServiceIcon,
  SingleContactIcon,
  TalentIcon,
  TruckIcon,
  type AboutIcon,
} from "@/components/about/AboutIcons";

/* ------------------------------------------------------------------ */
/* Verified company facts (rendered ONLY when filled)                  */
/* ------------------------------------------------------------------ */
export type CompanyFact = {
  id: string;
  label: string;
  /** Leave `null` until verified. Rendered as-is (e.g. "2015", "+300"). */
  value: string | null;
};

export const COMPANY_FACTS: CompanyFact[] = [
  { id: "fundacion", label: "Año de fundación", value: null }, // PENDIENTE: año de fundación (ej. "2016")
  { id: "proyectos", label: "Proyectos ejecutados", value: null }, // PENDIENTE: número verificable de proyectos
  { id: "equipos", label: "Equipos entregados e instalados", value: null }, // PENDIENTE: cifra verificable de equipos entregados
  { id: "cobertura", label: "Ciudades o departamentos atendidos", value: null }, // PENDIENTE: cobertura geográfica real
  { id: "colaboradores", label: "Colaboradores", value: null }, // PENDIENTE: tamaño del equipo
];

/** Founding year as a number for JSON-LD (null until verified). */
export const FOUNDING_YEAR: number | null = null; // PENDIENTE: año de fundación (número)

/**
 * Milestones of the company's history. PENDIENTE: add real, dated milestones
 * (fundación, primeros contratos, nuevas áreas, sedes…). The timeline is
 * rendered only when this list has entries.
 */
export const MILESTONES: { year: string; title: string; description: string }[] = [];

/* ------------------------------------------------------------------ */
/* Quiénes somos                                                       */
/* ------------------------------------------------------------------ */
export const WHO_WE_ARE = {
  title: "Una empresa de tecnología que responde por",
  titleHighlight: "todo el ciclo",
  lead:
    "AJ System es una empresa colombiana de servicios tecnológicos, venta de equipos y software para empresas y entidades. Integramos seis áreas especializadas para que cada proyecto tenga un solo responsable, de la propuesta a la operación.",
  // PENDIENTE: reemplazar o complementar con la historia real (año, fundadores, hitos).
  paragraphs: [
    "Nuestra trayectoria se ha construido en campo: recibiendo lotes de equipos, organizándolos en bodega, alistándolos, transportándolos e instalándolos puesto a puesto en las sedes de nuestros clientes. Esa experiencia operativa es la base de cómo trabajamos hoy.",
    "Con el tiempo organizamos la compañía en seis áreas que trabajan como un solo equipo —Gerencia, Ingeniería, Logística, Soporte Técnico, Jurídica y Contabilidad— para que la parte técnica, la operativa y la administrativa avancen al mismo ritmo y con la misma información.",
  ],
  activityTitle: "Nuestra actividad principal",
  activities: [
    "Suministro de computadores, portátiles, equipos todo en uno, impresoras y periféricos.",
    "Recepción, almacenamiento y alistamiento de equipos con trazabilidad por serial.",
    "Transporte, entrega e instalación de puestos de trabajo en sitio.",
    "Soporte técnico, mesa de ayuda y mantenimiento preventivo y correctivo.",
    "Software empresarial: licenciamiento, desarrollo, integración y tableros de información.",
    "Gestión contractual, administrativa y financiera de cada proyecto.",
  ],
  /** Real photos for the collage (first one is the large tile) */
  collage: ["recepcion-estibas-equipo", "lote-portatiles-mesa", "puesto-todo-en-uno-01", "descargue-montacargas", "estibas-oficina"],
};

/* ------------------------------------------------------------------ */
/* Misión y visión (propuestas ajustables)                             */
/* ------------------------------------------------------------------ */
export type Statement = { id: "mision" | "vision"; label: string; title: string; text: string; Icon: AboutIcon };

export const STATEMENTS: Statement[] = [
  {
    id: "mision",
    label: "Misión",
    title: "Lo que hacemos cada día",
    text:
      "Proveer a empresas y entidades soluciones tecnológicas integrales —equipos, servicios y software— con un modelo de trabajo que une la gestión, la ingeniería, la logística, el soporte, el respaldo jurídico y el control financiero, para entregar a tiempo, con calidad y con total transparencia.",
    Icon: CompassIcon,
  },
  {
    id: "vision",
    label: "Visión",
    title: "Hacia dónde vamos",
    text:
      "Ser reconocidos en Colombia como un aliado tecnológico integral de referencia para empresas y entidades, por la confiabilidad de nuestras entregas, la cercanía de nuestro servicio y la capacidad de acompañar a nuestros clientes en cada etapa de su transformación tecnológica.",
    Icon: HorizonIcon,
  },
];

/* ------------------------------------------------------------------ */
/* Objetivos estratégicos (cualitativos — sin metas inventadas)        */
/* ------------------------------------------------------------------ */
export type Item = { id: string; title: string; description: string; Icon: AboutIcon };

export const OBJECTIVES: Item[] = [
  {
    id: "satisfaccion",
    title: "Satisfacción del cliente",
    description: "Construir relaciones de largo plazo escuchando cada necesidad y respondiendo con soluciones que funcionan desde el primer día.",
    Icon: ClientCareIcon,
  },
  {
    id: "cumplimiento",
    title: "Cumplimiento en las entregas",
    description: "Planear, alistar y entregar cada proyecto en los tiempos y condiciones acordados, con trazabilidad de principio a fin.",
    Icon: TruckIcon,
  },
  {
    id: "crecimiento",
    title: "Crecimiento sostenible",
    description: "Crecer de forma ordenada y rentable, fortaleciendo la capacidad operativa y financiera de la compañía.",
    Icon: GrowthIcon,
  },
  {
    id: "innovacion",
    title: "Innovación tecnológica",
    description: "Incorporar nuevas tecnologías, herramientas y procesos que aporten valor real a la operación de nuestros clientes.",
    Icon: InnovationIcon,
  },
  {
    id: "talento",
    title: "Desarrollo del talento",
    description: "Formar equipos competentes, comprometidos y en mejora continua, que trabajen de forma coordinada entre áreas.",
    Icon: TalentIcon,
  },
  {
    id: "normativo",
    title: "Cumplimiento normativo",
    description: "Operar con apego a la ley, a los contratos y a la protección de datos personales en cada relación comercial.",
    Icon: ScaleIcon,
  },
];

/* ------------------------------------------------------------------ */
/* Valores corporativos                                                */
/* ------------------------------------------------------------------ */
export const VALUES: Item[] = [
  {
    id: "integridad",
    title: "Integridad",
    description: "Actuamos con honestidad y transparencia: decimos lo que hacemos y hacemos lo que decimos.",
    Icon: IntegrityIcon,
  },
  {
    id: "compromiso",
    title: "Compromiso",
    description: "Asumimos cada proyecto como propio y respondemos por él hasta que el último equipo está operando.",
    Icon: HandshakeIcon,
  },
  {
    id: "calidad",
    title: "Calidad",
    description: "Cuidamos los detalles: verificación, configuración y entrega documentada en cada etapa.",
    Icon: QualityIcon,
  },
  {
    id: "integracion",
    title: "Trabajo integrado",
    description: "Seis áreas, un solo equipo. Compartimos información y objetivos para avanzar sin reprocesos.",
    Icon: NodesIcon,
  },
  {
    id: "responsabilidad",
    title: "Responsabilidad",
    description: "Con nuestros clientes, colaboradores y entorno: cumplimos la norma y cuidamos los recursos que nos confían.",
    Icon: ResponsibilityIcon,
  },
  {
    id: "servicio",
    title: "Vocación de servicio",
    description: "Estamos cerca, respondemos rápido y acompañamos antes, durante y después de cada entrega.",
    Icon: ServiceIcon,
  },
];

/* ------------------------------------------------------------------ */
/* Integración de las seis áreas — ciclo de una solicitud              */
/* ------------------------------------------------------------------ */
export const AREA_FLOW: { areaId: AreaId; step: string }[] = [
  { areaId: "gerencia", step: "Recibe la necesidad, define el alcance y presenta la propuesta." },
  { areaId: "ingenieria", step: "Diseña la solución y define la configuración de equipos y software." },
  { areaId: "logistica", step: "Abastece, recibe, alista y entrega con trazabilidad por serial." },
  { areaId: "soporte", step: "Instala, pone en marcha y acompaña la operación." },
  { areaId: "juridica", step: "Respalda el contrato, las garantías y el cumplimiento normativo." },
  { areaId: "contabilidad", step: "Factura, concilia y cierra con información financiera clara." },
];

/* ------------------------------------------------------------------ */
/* Nuestro trabajo                                                     */
/* ------------------------------------------------------------------ */
/**
 * Types of organizations served. PENDIENTE: validar con la empresa que esta
 * lista corresponde a los sectores efectivamente atendidos (sin nombres de
 * clientes salvo autorización expresa).
 */
export const SECTORS: Item[] = [
  { id: "publico", title: "Entidades públicas", description: "Dotación y renovación tecnológica de sedes y dependencias.", Icon: InstitutionIcon },
  { id: "empresas", title: "Empresas privadas", description: "Puestos de trabajo, impresión y soporte para equipos corporativos.", Icon: OfficeIcon },
  { id: "educacion", title: "Instituciones educativas", description: "Equipos para salas, áreas administrativas y docentes.", Icon: EducationIcon },
  { id: "salud", title: "Sector salud", description: "Puestos administrativos y de atención listos para operar.", Icon: HealthIcon },
  { id: "multisede", title: "Organizaciones con varias sedes", description: "Entregas coordinadas por sede, por lote y por puesto.", Icon: MultiSiteIcon },
  { id: "pymes", title: "Pymes en crecimiento", description: "Tecnología a la medida de su etapa, con soporte cercano.", Icon: BriefcaseIcon },
];

export type WorkStep = {
  id: string;
  title: string;
  description: string;
  areas: AreaId[];
  /** Two real photos (first is the main one) */
  photos: [string, string];
};

/** What we do, told through the real photos of the operation. */
export const WORK_STEPS: WorkStep[] = [
  {
    id: "recepcion",
    title: "Recepción y descargue",
    description:
      "Recibimos los lotes de equipos directamente del transporte de carga. Coordinamos el descargue con montacargas o de forma manual y verificamos cantidades y estado del embalaje frente a la orden.",
    areas: ["logistica", "gerencia"],
    photos: ["descargue-montacargas", "equipo-descargue-camion"],
  },
  {
    id: "bodega",
    title: "Bodega e inventario",
    description:
      "Organizamos las estibas en bodega, registramos cada equipo por serial y mantenemos el inventario controlado hasta el momento del despacho.",
    areas: ["logistica", "contabilidad"],
    photos: ["bodega-inventario", "cajas-hp-detalle"],
  },
  {
    id: "alistamiento",
    title: "Alistamiento y configuración",
    description:
      "Preparamos los equipos según el requerimiento del cliente: rotulado, agrupación por sede o por usuario y, cuando aplica, configuración previa para que lleguen listos para usar.",
    areas: ["ingenieria", "logistica"],
    photos: ["lote-portatiles-mesa", "bodega-alistamiento"],
  },
  {
    id: "transporte",
    title: "Transporte y última milla",
    description:
      "Cargamos y transportamos los equipos hasta cada sede, cuidando el embalaje y la secuencia de entrega acordada con el cliente.",
    areas: ["logistica"],
    photos: ["cargue-vehiculo-entrega", "entrega-vehiculo"],
  },
  {
    id: "entrega",
    title: "Entrega en empresas y entidades",
    description:
      "Llevamos los equipos hasta el lugar de uso —puesto a puesto si es necesario— y verificamos la entrega junto al responsable designado por el cliente.",
    areas: ["logistica", "juridica"],
    photos: ["entrega-carro-plataforma", "estibas-oficina"],
  },
  {
    id: "instalacion",
    title: "Instalación de puestos de trabajo",
    description:
      "Instalamos y ponemos en marcha computadores, equipos todo en uno, impresoras y periféricos, y dejamos cada puesto operativo, con el soporte disponible después de la entrega.",
    areas: ["soporte", "ingenieria"],
    photos: ["puesto-todo-en-uno-01", "puestos-alistamiento-02"],
  },
];

/* ------------------------------------------------------------------ */
/* Diferenciadores (capacidades, no cifras)                            */
/* ------------------------------------------------------------------ */
export const DIFFERENTIATORS: Item[] = [
  {
    id: "integral",
    title: "Un solo responsable de punta a punta",
    description: "Seis áreas integradas atienden tu proyecto completo: propuesta, contrato, suministro, instalación, soporte y facturación.",
    Icon: NodesIcon,
  },
  {
    id: "trazabilidad",
    title: "Trazabilidad por serial",
    description: "Cada equipo se identifica y se sigue desde la recepción en bodega hasta el puesto de trabajo donde queda instalado.",
    Icon: BarcodeIcon,
  },
  {
    id: "alistamiento",
    title: "Equipos listos para operar",
    description: "Alistamos y, cuando aplica, configuramos antes de entregar, para reducir los tiempos de puesta en marcha en tu sede.",
    Icon: ConfigIcon,
  },
  {
    id: "logistica",
    title: "Capacidad logística para lotes grandes",
    description: "Descargue, almacenamiento, transporte y entrega coordinados, incluso para varias sedes y entregas puesto a puesto.",
    Icon: TruckIcon,
  },
  {
    id: "respaldo",
    title: "Respaldo jurídico y contable propio",
    description: "Acompañamos los procesos de contratación, la documentación y la facturación con áreas especializadas dentro de la compañía.",
    Icon: DocumentCheckIcon,
  },
  {
    id: "contacto",
    title: "Un punto de contacto claro",
    description: "Sabes a quién llamar en cada etapa. Comunicación directa con quienes toman las decisiones del proyecto.",
    Icon: SingleContactIcon,
  },
  {
    id: "ciclo",
    title: "Acompañamiento después de la entrega",
    description: "Soporte técnico, mesa de ayuda y mantenimiento para que la tecnología siga funcionando cuando el proyecto termina.",
    Icon: LifecycleIcon,
  },
];

/* ------------------------------------------------------------------ */
/* In-page navigation                                                  */
/* ------------------------------------------------------------------ */
export const ABOUT_SECTIONS = [
  { id: "quienes-somos", label: "Quiénes somos" },
  { id: "mision-vision", label: "Misión y visión" },
  { id: "objetivos", label: "Objetivos" },
  { id: "valores", label: "Valores" },
  { id: "areas", label: "Seis áreas" },
  { id: "trabajo", label: "Nuestro trabajo" },
  { id: "diferenciadores", label: "Diferenciadores" },
  { id: "liderazgo", label: "Liderazgo" },
] as const;
