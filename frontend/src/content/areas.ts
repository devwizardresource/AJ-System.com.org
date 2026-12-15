import {
  ContabilidadIcon,
  EquiposIcon,
  GerenciaIcon,
  IngenieriaIcon,
  JuridicaIcon,
  LogisticaIcon,
  ServiciosIcon,
  SoftwareIcon,
  SoporteIcon,
  type IconProps,
} from "@/components/icons/BrandIcons";

export type AreaId =
  | "gerencia"
  | "ingenieria"
  | "logistica"
  | "soporte"
  | "juridica"
  | "contabilidad";

export type Area = {
  id: AreaId;
  name: string;
  /** Short label for chips / diagram nodes */
  short: string;
  tagline: string;
  description: string;
  /** Accent along the logo spectrum (cyan → magenta) */
  color: string;
  Icon: (p: IconProps) => React.ReactElement;
  capabilities: string[];
  /** Representative real photo (see content/media.ts). Never a `thirdParty` photo; adjacent areas must not share near-identical shots. */
  photo: string;
};

export const AREAS: Area[] = [
  {
    id: "gerencia",
    name: "Gerencia",
    short: "Gerencia",
    tagline: "Visión, dirección y gobierno corporativo.",
    description:
      "Define la estrategia, alinea los objetivos de cada área y hace seguimiento a su gestión para que cada proyecto avance con un solo rumbo.",
    color: "#1ccaed",
    Icon: GerenciaIcon,
    capabilities: ["Planeación estratégica", "Gestión comercial", "Tableros ejecutivos", "Relación con clientes"],
    photo: "recepcion-estibas-equipo",
  },
  {
    id: "ingenieria",
    name: "Ingeniería",
    short: "Ingeniería",
    tagline: "Plataformas, software e integración.",
    description:
      "Diseña, configura y mantiene la tecnología que sostiene la operación: arquitectura de soluciones, desarrollo e integración de software y automatización de procesos.",
    color: "#2f7bff",
    Icon: IngenieriaIcon,
    capabilities: ["Arquitectura de soluciones", "Desarrollo e integración", "Configuración de equipos", "Automatización"],
    photo: "equipos-portatiles-entrega",
  },
  {
    id: "logistica",
    name: "Logística",
    short: "Logística",
    tagline: "Suministro, alistamiento y entrega.",
    description:
      "Coordina compras, inventario, alistamiento, transporte y entrega de equipos, con trazabilidad por serial desde la bodega hasta el puesto de trabajo.",
    color: "#3845c4",
    Icon: LogisticaIcon,
    capabilities: ["Abastecimiento", "Inventario y bodega", "Transporte y última milla", "Trazabilidad por serial"],
    photo: "bodega-inventario",
  },
  {
    id: "soporte",
    name: "Soporte Técnico",
    short: "Soporte",
    tagline: "Instalación, mesa de ayuda y mantenimiento.",
    description:
      "Instala, pone en marcha y acompaña la operación tecnológica: mesa de ayuda, atención remota y en sitio, y mantenimiento preventivo y correctivo.",
    color: "#7a3cf0",
    Icon: SoporteIcon,
    capabilities: ["Instalación y puesta en marcha", "Mesa de ayuda", "Mantenimiento preventivo", "Atención en sitio"],
    photo: "puesto-todo-en-uno-01",
  },
  {
    id: "juridica",
    name: "Jurídica",
    short: "Jurídica",
    tagline: "Contratos, cumplimiento y protección.",
    description:
      "Acompaña cada relación comercial con un marco legal sólido: contratos, procesos de contratación, cumplimiento normativo y protección de datos personales.",
    color: "#a43be8",
    Icon: JuridicaIcon,
    capabilities: ["Contratos", "Procesos de contratación", "Cumplimiento normativo", "Datos personales"],
    // Neutral office shot (no third-party signage — see media.ts `thirdParty`)
    photo: "oficina-impresora-02",
  },
  {
    id: "contabilidad",
    name: "Contabilidad",
    short: "Contabilidad",
    tagline: "Finanzas, tributación y control.",
    description:
      "Gestiona la facturación, los cierres contables y el cumplimiento tributario de la compañía, y prepara los reportes que apoyan la toma de decisiones.",
    color: "#c824e4",
    Icon: ContabilidadIcon,
    capabilities: ["Facturación", "Cierre contable", "Obligaciones tributarias", "Reportes financieros"],
    // Serial labels → control; avoids repeating the office shot used by Jurídica right above
    photo: "cajas-hp-detalle",
  },
];

export function area(id: AreaId): Area {
  return AREAS.find((a) => a.id === id)!;
}

export type PillarId = "servicios" | "equipos" | "software";

export type Pillar = {
  id: PillarId;
  name: string;
  description: string;
  Icon: (p: IconProps) => React.ReactElement;
  photo: string;
};

/** The three business lines of AJ System */
export const PILLARS: Pillar[] = [
  {
    id: "equipos",
    name: "Venta de equipos",
    description:
      "Suministro de computadores, portátiles, equipos todo en uno, impresoras, periféricos y accesorios para empresas y entidades, con entrega e instalación.",
    Icon: EquiposIcon,
    photo: "lote-equipos-hp",
  },
  {
    id: "servicios",
    name: "Servicios tecnológicos",
    description:
      "Alistamiento, despliegue de puestos de trabajo, soporte técnico, mantenimiento e integración de plataformas con niveles de servicio acordados.",
    Icon: ServiciosIcon,
    photo: "alistamiento-puestos",
  },
  {
    id: "software",
    name: "Software",
    description:
      "Licenciamiento, desarrollo a la medida, automatización y tableros de información que conectan la operación con la toma de decisiones.",
    Icon: SoftwareIcon,
    photo: "puesto-todo-en-uno-02",
  },
];
