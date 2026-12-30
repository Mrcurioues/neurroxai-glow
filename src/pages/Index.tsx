import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProcessSection from "@/components/ProcessSection";
import BenefitsSection from "@/components/BenefitsSection";
import IntegrationsSection from "@/components/IntegrationsSection";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background relative overflow-x-hidden">
    <Navbar />
    <HeroSection />
    <ServicesSection />
    <FeaturesSection />
    <ProcessSection />
    <BenefitsSection />
    <IntegrationsSection />
    <PricingSection />
    <FaqSection />
    <Footer />
  </div>
);

export default Index;
