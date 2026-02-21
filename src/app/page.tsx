import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProjectsGallery from "@/components/ProjectsGallery";
import ProcessSection from "@/components/ProcessSection";
import ClientsMarquee from "@/components/ClientsMarquee";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProjectsGallery />
      <ProcessSection />
      <ClientsMarquee />
      <CTASection />
    </main>
  );
}
