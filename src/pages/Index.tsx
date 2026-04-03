import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProcessSection from "@/components/ProcessSection";
import CaseStudySection from "@/components/CaseStudySection";
import BenefitsSection from "@/components/BenefitsSection";
import IntegrationsSection from "@/components/IntegrationsSection";
import PricingSection from "@/components/PricingSection";
import FounderSection from "@/components/FounderSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <TrustSection />
    <ServicesSection />
    <FeaturesSection />
    <ProcessSection />
    <CaseStudySection />
    <BenefitsSection />
    <IntegrationsSection />
    <PricingSection />
    <FounderSection />
    <CtaSection />
    <FaqSection />
    <Footer />
  </div>
);

export default Index;
