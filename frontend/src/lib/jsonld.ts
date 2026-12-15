import { asset } from "./asset";
import { SITE } from "./site";

/** Single source of truth for the Organization node (rendered ONLY by app/layout.tsx). */
export const ORG_ID = `${SITE.url}/#organization`;

/** Reference the organization from any other JSON-LD node: provider/publisher/about… */
export const orgRef = { "@id": ORG_ID } as const;

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: `${SITE.url}${asset("/")}`,
  logo: `${SITE.url}${asset("/brand/logo-ajsystem.png")}`,
  description: SITE.description,
  slogan: SITE.tagline,
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", addressCountry: "CO", addressLocality: SITE.city },
  areaServed: { "@type": "Country", name: "Colombia" },
  knowsAbout: [
    "Venta y suministro de equipos tecnológicos",
    "Alistamiento y despliegue de puestos de trabajo",
    "Soporte técnico y mantenimiento",
    "Software empresarial y licenciamiento",
    "Integración de plataformas",
  ],
};

/** Safe serialization for <script type="application/ld+json"> */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
