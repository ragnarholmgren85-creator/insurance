import Navigation from "@/components/Navigation";
import FraudDetectionPanel from "@/components/FraudDetectionPanel";
import Footer from "@/components/Footer";

const FraudDetection = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <FraudDetectionPanel />
      </div>
      <Footer />
    </div>
  );
};

export default FraudDetection;
