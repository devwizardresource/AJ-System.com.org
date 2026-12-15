import Link from "next/link";
import { BrandLogo, Wordmark } from "@/components/brand/Brand";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Container } from "@/components/ui/primitives";
import { PILLARS } from "@/content/areas";
import { SERVICES } from "@/content/services";
import { LEGAL_LINKS, NAV, SITE, telHref, whatsappHref } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  // legalName already ends in "S.A.S." — never append a second period
  const owner = `${SITE.legalName}${SITE.nit ? ` · NIT ${SITE.nit}` : ""}`.replace(/\.$/, "");
  return (
    <footer className="dark relative overflow-hidden bg-[#050816] text-fg">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-brand" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,69,196,0.35),transparent)]" />
      <div aria-hidden className="absolute inset-0 bg-grid-tech opacity-40 mask-fade-b" />

      <Container className="relative py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4" aria-label="AJ System — inicio">
              <BrandLogo size={72} sizes="72px" className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]" />
              <Wordmark className="text-xl" />
            </Link>
            <p className="mt-6 max-w-sm font-gothic text-fg-muted">{SITE.tagline}</p>
            {/* The three business lines (the internal areas are presented once, on Nosotros) */}
            <ul aria-label="Líneas de negocio" className="mt-6 flex flex-wrap gap-2">
              {PILLARS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/servicios/#linea-${p.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                  >
                    <p.Icon className="h-3.5 w-3.5 text-accent" aria-hidden />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Mapa del sitio" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="kicker">Empresa</p>
              <ul className="mt-4 space-y-2.5">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="kicker">Servicios</p>
              <ul className="mt-4 space-y-2.5">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/servicios/${s.slug}/`} className="text-sm text-fg-muted transition-colors hover:text-fg">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="kicker">Contacto</p>
              <ul className="mt-4 space-y-3 text-sm text-fg-muted">
                <li>
                  <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2.5 hover:text-fg">
                    <MailIcon className="h-4 w-4 text-accent" /> {SITE.email}
                  </a>
                </li>
                <li>
                  <a href={telHref()} className="inline-flex items-center gap-2.5 hover:text-fg">
                    <PhoneIcon className="h-4 w-4 text-accent" /> {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-fg">
                    <WhatsAppIcon className="h-4 w-4 text-[#25d366]" /> WhatsApp empresarial
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5">
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {SITE.businessHours}
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {SITE.address ? `${SITE.address}, ` : ""}
                  {SITE.city}
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs text-fg-subtle md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {owner}. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
