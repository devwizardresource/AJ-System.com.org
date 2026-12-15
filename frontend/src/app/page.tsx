import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";
import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import AreasIntegration from "@/components/home/AreasIntegration";
import ServicesOverview from "@/components/home/ServicesOverview";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import Principles from "@/components/home/Principles";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import FaqSection from "@/components/home/FaqSection";
import NewsTeaser from "@/components/home/NewsTeaser";
import FinalCta from "@/components/home/FinalCta";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  alternates: { canonical: asset("/") },
  // page-level openGraph replaces the layout one entirely → repeat every field
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    url: asset("/"),
    title: "AJ System — Tecnología, equipos y software para empresas",
    description: SITE.description,
    images: [{ url: asset("/og-image.jpg"), width: 1200, height: 630, alt: "AJ System" }],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <AreasIntegration />
      <ServicesOverview />
      <ProjectsShowcase />
      <Principles />
      <Process />
      <Testimonials />
      <FaqSection />
      <NewsTeaser />
      <FinalCta />
      <ContactSection />
    </>
  );
}
