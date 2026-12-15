/**
 * Real photos and videos of AJ System's operation (source: resources/photos_ajsystem).
 * Optimized copies live in /public/media. Each photo has `<slug>.webp` (≤1600px)
 * and `<slug>-sm.webp` (≤720px). Always render through `photoSrc()` (basePath-safe).
 */
import { asset } from "@/lib/asset";

export type PhotoCategory = "logistica" | "entregas" | "puestos" | "entidades";

export type Photo = {
  slug: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  category: PhotoCategory;
  /**
   * Third-party signage/branding is the focal point (e.g. a client's reception
   * logo). Never use as hero, card or area image; excluded from galleryPhotos().
   */
  thirdParty?: true;
};

export const PHOTO_CATEGORIES: Record<PhotoCategory, string> = {
  logistica: "Logística y descargue",
  entregas: "Alistamiento y entregas",
  puestos: "Puestos de trabajo",
  entidades: "Entregas en entidades",
};

export const PHOTOS: Photo[] = [
  { slug: "bodega-montacargas", w: 1200, h: 1600, category: "logistica", alt: "Montacargas movilizando estibas de equipos tecnológicos dentro de una bodega", caption: "Movilización de equipos en bodega" },
  { slug: "descargue-montacargas", w: 1200, h: 1600, category: "logistica", alt: "Descargue de estibas de equipos desde un camión con montacargas", caption: "Descargue con montacargas" },
  { slug: "equipo-descargue-camion", w: 1200, h: 1600, category: "logistica", alt: "Equipo de trabajo coordinando el descargue de cajas de equipos desde un camión", caption: "Coordinación de descargue" },
  { slug: "descargue-manual", w: 960, h: 1280, category: "logistica", alt: "Colaborador descargando cajas de equipos desde un camión", caption: "Descargue y verificación" },
  { slug: "cargue-vehiculo-entrega", w: 960, h: 1280, category: "logistica", alt: "Cargue de cajas de equipos en un vehículo de entrega", caption: "Cargue para última milla" },
  { slug: "recepcion-estibas-equipo", w: 960, h: 1280, category: "logistica", alt: "Equipo de AJ System recibiendo una estiba de equipos de cómputo", caption: "Recepción supervisada" },
  { slug: "descargue-camion-supervision", w: 960, h: 1280, category: "logistica", alt: "Descargue de un lote de equipos de cómputo con supervisión del equipo", caption: "Supervisión de descargue" },
  { slug: "recepcion-entidad-01", w: 1600, h: 900, category: "entidades", thirdParty: true, alt: "Recepción corporativa de una entidad cliente", caption: "Entregas en sedes corporativas" },
  { slug: "recepcion-entidad-02", w: 900, h: 1600, category: "entidades", thirdParty: true, alt: "Recepción de oficinas de una empresa cliente", caption: "Atención en sitio" },
  { slug: "lote-equipos-hp", w: 1600, h: 900, category: "entregas", alt: "Lote de cajas de computadores apiladas listas para entrega", caption: "Lote de equipos listo para entrega" },
  { slug: "lote-perifericos", w: 1200, h: 1600, category: "entregas", alt: "Cajas de periféricos y equipos de impresión apiladas", caption: "Periféricos y accesorios" },
  { slug: "lote-portatiles-mesa", w: 1600, h: 1200, category: "entregas", alt: "Fila de cajas de equipos portátiles organizadas sobre una mesa", caption: "Alistamiento de portátiles" },
  { slug: "equipos-en-sitio", w: 1200, h: 1600, category: "entregas", alt: "Cajas de equipos ubicadas en las instalaciones del cliente", caption: "Equipos en sitio" },
  { slug: "alistamiento-puestos", w: 1600, h: 1200, category: "puestos", alt: "Cajas de equipos sobre escritorios durante el alistamiento de puestos de trabajo", caption: "Alistamiento de puestos" },
  { slug: "estibas-equipos", w: 1600, h: 1200, category: "entregas", alt: "Estibas embaladas con equipos de cómputo", caption: "Estibas embaladas y rotuladas" },
  { slug: "estibas-oficina", w: 1600, h: 1200, category: "entregas", alt: "Estibas de equipos ubicadas en una oficina para su distribución", caption: "Distribución interna" },
  { slug: "bodega-alistamiento", w: 1200, h: 1600, category: "logistica", alt: "Colaborador alistando cajas de equipos en bodega", caption: "Alistamiento en bodega" },
  { slug: "bodega-estibas", w: 1200, h: 1600, category: "logistica", alt: "Estibas con cajas de equipos tecnológicos en bodega", caption: "Inventario en bodega" },
  { slug: "cajas-hp-detalle", w: 1200, h: 1600, category: "entregas", alt: "Detalle de cajas de computadores con etiquetas de serial", caption: "Trazabilidad por serial" },
  { slug: "bodega-inventario", w: 1200, h: 1600, category: "logistica", alt: "Inventario de equipos organizado sobre estibas en bodega", caption: "Control de inventario" },
  { slug: "lote-equipos-oficina", w: 1280, h: 960, category: "entregas", alt: "Lote de cajas de equipos apiladas en una oficina", caption: "Entrega por lotes" },
  { slug: "entrega-carro-plataforma", w: 900, h: 1600, category: "entregas", alt: "Colaboradora movilizando cajas de equipos en un carro plataforma", caption: "Entrega puesto a puesto" },
  { slug: "entrega-vehiculo", w: 1200, h: 1600, category: "logistica", alt: "Entrega de equipos desde un vehículo de reparto", caption: "Entrega desde vehículo" },
  { slug: "equipos-portatiles-entrega", w: 1600, h: 900, category: "entregas", alt: "Cajas de equipos portátiles y un computador portátil listo para configuración", caption: "Portátiles listos para configurar" },
  { slug: "torre-cajas-hp", w: 900, h: 1600, category: "entregas", alt: "Torre de cajas de computadores lista para entrega", caption: "Equipos listos para despacho" },
  { slug: "puesto-todo-en-uno-01", w: 1200, h: 1600, category: "puestos", alt: "Puesto de trabajo con computador todo en uno, teclado y mouse instalados", caption: "Puesto instalado y operativo" },
  { slug: "puesto-todo-en-uno-02", w: 900, h: 1600, category: "puestos", alt: "Computador todo en uno encendido en un puesto de trabajo", caption: "Equipo configurado" },
  { slug: "puestos-alistamiento-01", w: 1200, h: 1600, category: "puestos", alt: "Cajas de equipos sobre puestos de trabajo listos para instalación", caption: "Preparación de puestos" },
  { slug: "puestos-alistamiento-02", w: 1200, h: 1600, category: "puestos", alt: "Equipos en caja ubicados sobre escritorios para su instalación", caption: "Instalación por puesto" },
  { slug: "oficina-impresora-01", w: 1200, h: 1600, category: "puestos", alt: "Oficina con escritorio de vidrio, sillas ergonómicas e impresora", caption: "Oficina dotada" },
  { slug: "oficina-impresora-02", w: 1200, h: 1600, category: "puestos", alt: "Oficina equipada con silla ergonómica, escritorio e impresora", caption: "Espacios de trabajo listos" },
];

export function photo(slug: string): Photo {
  const p = PHOTOS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown photo slug: ${slug}`);
  return p;
}

/**
 * Photos safe for public galleries: excludes shots whose focal point is another
 * organization's signage (thirdParty). Use this instead of PHOTOS in galleries.
 */
export function galleryPhotos(): Photo[] {
  return PHOTOS.filter((p) => !p.thirdParty);
}

/** Categories that still have at least one gallery-safe photo (for filter chips) */
export function galleryCategories(): PhotoCategory[] {
  const used = new Set(galleryPhotos().map((p) => p.category));
  return (Object.keys(PHOTO_CATEGORIES) as PhotoCategory[]).filter((c) => used.has(c));
}

/** size "lg" ≤1600px, "sm" ≤720px */
export function photoSrc(slug: string, size: "lg" | "sm" = "lg") {
  return asset(`/media/photos/${slug}${size === "sm" ? "-sm" : ""}.webp`);
}

/** Landscape-friendly shots used by the hero slideshow */
export const HERO_SLIDES = [
  "estibas-oficina",
  "descargue-camion-supervision",
  "bodega-inventario",
  "puesto-todo-en-uno-02",
  "lote-equipos-hp",
  "equipo-descargue-camion",
] as const;

/**
 * Shots used by the site-wide translucent ambient backdrop. Each has a tiny
 * (96px, pre-blurred, <1 KB) copy in /public/media/ambient — see ambientSrc().
 */
export const AMBIENT_SLIDES = [
  "bodega-montacargas",
  "estibas-equipos",
  "puesto-todo-en-uno-01",
  "lote-portatiles-mesa",
  "entrega-vehiculo",
  "oficina-impresora-02",
  "bodega-estibas",
  "recepcion-estibas-equipo",
] as const;

/** Pre-blurred tiny copy for the ambient backdrop (no CSS blur filter needed) */
export function ambientSrc(slug: (typeof AMBIENT_SLIDES)[number]) {
  return asset(`/media/ambient/${slug}.webp`);
}

export type Video = {
  slug: string;
  title: string;
  description: string;
  duration: string;
};

/** Vertical (9:16) clips, muted, 540×960 H.264 + poster .webp */
export const VIDEOS: Video[] = [
  { slug: "inventario-bodega", title: "Inventario en bodega", description: "Recorrido por la recepción y organización de estibas con equipos antes de su despacho.", duration: "0:25" },
  { slug: "verificacion-entrega", title: "Verificación de entrega", description: "Conteo y verificación de equipos junto al cliente en el momento de la entrega.", duration: "0:17" },
  { slug: "lote-portatiles", title: "Lote de portátiles", description: "Alistamiento de un lote de equipos portátiles rotulados y listos para distribución.", duration: "0:28" },
];

export function videoSrc(slug: string) {
  return asset(`/media/video/${slug}.mp4`);
}
export function posterSrc(slug: string) {
  return asset(`/media/video/${slug}-poster.webp`);
}

export const LOGO = {
  src: () => asset("/brand/logo-ajsystem.webp"),
  /** Responsive srcSet (96/192/384/900 w) — pair with `sizes` */
  srcSet: () =>
    [96, 192, 384].map((w) => `${asset(`/brand/logo-ajsystem-${w}.webp`)} ${w}w`).concat(`${asset("/brand/logo-ajsystem.webp")} 900w`).join(", "),
  png: () => asset("/brand/logo-ajsystem.png"),
  w: 900,
  h: 892,
  alt: "Logotipo de AJ System",
};
