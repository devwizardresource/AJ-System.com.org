import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo, BrandRing } from "@/components/brand/Brand";
import { ArrowRightIcon } from "@/components/icons/BrandIcons";
import { ButtonLink, Container, Kicker } from "@/components/ui/primitives";

// Next injects <meta name="robots" content="noindex"> on 404 by itself (no duplicate here),
// and a 404 must never declare a canonical URL.
export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La página que buscas no existe o cambió de dirección.",
  alternates: { canonical: null },
};

const QUICK_LINKS = [
  { label: "Nosotros", href: "/nosotros/", text: "Quiénes somos y cómo trabajamos." },
  { label: "Servicios", href: "/servicios/", text: "Equipos, servicios tecnológicos y software." },
  { label: "Novedades", href: "/novedades/", text: "Guías prácticas para tu operación." },
  { label: "Contacto", href: "/contacto/", text: "Cuéntanos qué necesitas." },
];

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-tech opacity-60 mask-fade-b" />
      <div
        aria-hidden
        className="absolute top-1/3 left-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand-indigo)_20%,transparent),transparent)]"
      />

      <Container className="flex flex-col items-center text-center">
        {/* Logo inside the rotating brand ring */}
        <div className="relative grid h-56 w-56 place-items-center sm:h-64 sm:w-64">
          <BrandRing spin strokeWidth={4} className="absolute inset-0 h-full w-full" />
          <BrandRing strokeWidth={2} className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] animate-spin-slower opacity-60" />
          <span aria-hidden className="absolute top-3 left-1/2 h-2.5 w-2.5 -translate-x-1/2 animate-pulse-dot rounded-full bg-brand-cyan" />
          <BrandLogo size={120} sizes="128px" plate priority className="h-28 w-28 animate-float sm:h-32 sm:w-32" />
        </div>

        <p aria-hidden className="mt-10 font-num text-7xl leading-none font-black tracking-[0.04em] text-gradient sm:text-8xl">
          404
        </p>
        <Kicker center className="mt-6">
          Error 404 · Página no encontrada
        </Kicker>
        <h1 className="mt-4 max-w-2xl font-display text-3xl leading-tight font-bold text-fg sm:text-4xl lg:text-5xl">
          No encontramos la página que buscas
        </h1>
        <p className="mt-5 max-w-xl font-gothic text-lg leading-relaxed text-fg-muted">
          Es posible que la dirección haya cambiado o que el enlace esté incompleto. Te ayudamos a retomar el camino.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg" arrow>
            Volver al inicio
          </ButtonLink>
          <ButtonLink href="/servicios/" variant="secondary" size="lg">
            Ver servicios
          </ButtonLink>
          <ButtonLink href="/contacto/" variant="secondary" size="lg">
            Contáctanos
          </ButtonLink>
        </div>

        <nav aria-label="Enlaces útiles" className="mt-16 w-full max-w-4xl">
          <ul className="grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group glass flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-soft"
                >
                  <span className="flex items-center justify-between gap-3 font-gothic font-semibold text-fg">
                    {l.label}
                    <ArrowRightIcon className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1.5 text-sm leading-relaxed text-fg-muted">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
