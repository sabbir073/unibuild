import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProjectsGallery from "@/components/ProjectsGallery";
import ProcessSection from "@/components/ProcessSection";
import ClientsMarquee from "@/components/ClientsMarquee";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WhyChooseUs />
      <ProjectsGallery />
      <ProcessSection />
      <ClientsMarquee />
      <CTASection />
      <Footer />
    </main>
  );
}
