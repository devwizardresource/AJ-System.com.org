/**
 * Central company configuration.
 *
 * ⚠️ Values marked PENDIENTE must be replaced with the company's real,
 * verified data before going live. Most can also be set at build time via
 * NEXT_PUBLIC_* environment variables (see README).
 */

const env = (key: string, fallback: string) => {
  const v = process.env[key];
  return v && v.trim() ? v.trim() : fallback;
};

export const SITE = {
  name: "AJ System",
  legalName: env("NEXT_PUBLIC_LEGAL_NAME", "AJ System S.A.S."), // PENDIENTE: razón social exacta
  nit: env("NEXT_PUBLIC_NIT", ""), // PENDIENTE: NIT (se muestra solo si se configura)
  tagline: "Soluciones integrales en tecnología, gestión y operaciones empresariales.",
  description:
    "Servicios tecnológicos, venta de equipos y software para empresas y entidades en Colombia, con un equipo integrado de gerencia, ingeniería, logística, soporte, jurídica y contabilidad.",
  url: env("NEXT_PUBLIC_SITE_URL", "https://ajsystem.com"), // PENDIENTE: dominio definitivo
  locale: "es_CO",
  country: "Colombia",
  city: env("NEXT_PUBLIC_CITY", "Colombia"), // PENDIENTE: ciudad / dirección
  address: env("NEXT_PUBLIC_ADDRESS", ""), // PENDIENTE: dirección física (se muestra solo si se configura)
  email: env("NEXT_PUBLIC_CONTACT_EMAIL", "contacto@ajsystem.com"),
  phone: env("NEXT_PUBLIC_CONTACT_PHONE", "+57 300 000 0000"), // PENDIENTE: teléfono corporativo
  /** WhatsApp number in international format, digits only (e.g. 573001234567) */
  whatsapp: env("NEXT_PUBLIC_WHATSAPP_NUMBER", "573000000000"), // PENDIENTE: WhatsApp empresarial
  whatsappMessage:
    "Hola, AJ System. Quisiera recibir información sobre sus servicios.",
  /**
   * Estimated commercial response time. Present it as an estimate
   * ("Respuesta estimada: …"), never as a guarantee. If changed, keep it in sync
   * with CONTACT_RESPONSE_TIME in backend/python (.env).
   */
  responseTime: env("NEXT_PUBLIC_RESPONSE_TIME", "24 horas hábiles"), // PENDIENTE: confirmar con la empresa
  /** Starts with a capital letter; use .toLowerCase() mid-sentence and don't append "." (it already ends in "m."). */
  businessHours: env("NEXT_PUBLIC_BUSINESS_HOURS", "Lunes a viernes, 8:00 a. m. – 6:00 p. m."), // PENDIENTE: confirmar con la empresa
  apiUrl: env("NEXT_PUBLIC_API_URL", ""),
  /** Social networks are not available yet. Add {label, href} entries when the official accounts exist. */
  social: [] as { label: string; href: string }[],
} as const;

export function whatsappHref(message: string = SITE.whatsappMessage) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telHref(phone: string = SITE.phone) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export const NAV = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros/" },
  { label: "Servicios", href: "/servicios/" },
  // "Nuestro trabajo" (not "Proyectos"): the section shows real field operations, not case studies.
  { label: "Nuestro trabajo", href: "/#proyectos" },
  { label: "Novedades", href: "/novedades/" },
  { label: "Contacto", href: "/contacto/" },
] as const;

export const LEGAL_LINKS = [
  { label: "Política de privacidad y tratamiento de datos", href: "/legal/privacidad/" },
  { label: "Términos y condiciones", href: "/legal/terminos/" },
  { label: "Política de cookies", href: "/legal/cookies/" },
] as const;
