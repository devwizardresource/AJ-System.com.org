import type { Metadata, Viewport } from "next";
import { Didact_Gothic, Inter, Montserrat, Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import CookieNotice from "@/components/legal/CookieNotice";
import { themeInitScript } from "@/components/layout/theme";
import { BrandDefs } from "@/components/icons/BrandIcons";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron", display: "swap" });
// Free fallback for Century Gothic (used first when installed on the device)
const didact = Didact_Gothic({ subsets: ["latin"], weight: "400", variable: "--font-didact", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "AJ System — Servicios tecnológicos, venta de equipos y software para empresas",
    template: "%s | AJ System",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "AJ System",
    "venta de equipos de cómputo",
    "servicios tecnológicos",
    "software empresarial",
    "soporte técnico empresarial",
    "suministro de computadores",
    "puestos de trabajo",
    "integración de plataformas",
    "Colombia",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    title: "AJ System — Tecnología, equipos y software para empresas",
    description: SITE.description,
    images: [{ url: asset("/og-image.jpg"), width: 1200, height: 630, alt: "AJ System" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AJ System — Tecnología, equipos y software para empresas",
    description: SITE.description,
    images: [asset("/og-image.jpg")],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
  ],
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}${asset("/brand/logo-ajsystem.png")}`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone,
  address: { "@type": "PostalAddress", addressCountry: "CO", addressLocality: SITE.city },
  areaServed: "CO",
  knowsAbout: ["Venta de equipos tecnológicos", "Soporte técnico", "Software empresarial", "Integración de plataformas"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-CO"
      suppressHydrationWarning
      className={`${montserrat.variable} ${inter.variable} ${orbitron.variable} ${didact.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen overflow-x-clip">
        <BrandDefs />
        <AmbientBackdrop />
        <Navbar />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <CookieNotice />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
