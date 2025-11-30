import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ClaimsDashboard from "@/components/ClaimsDashboard";
import SmartContractsPanel from "@/components/SmartContractsPanel";
import FraudDetectionPanel from "@/components/FraudDetectionPanel";
import AnalyticsSection from "@/components/AnalyticsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ClaimsDashboard />
      <SmartContractsPanel />
      <FraudDetectionPanel />
      <AnalyticsSection />
      <Footer />
    </div>
  );
};

export default Index;
