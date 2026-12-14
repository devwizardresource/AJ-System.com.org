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
