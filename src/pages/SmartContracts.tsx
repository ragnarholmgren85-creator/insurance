import Navigation from "@/components/Navigation";
import SmartContractsPanel from "@/components/SmartContractsPanel";
import Footer from "@/components/Footer";

const SmartContracts = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <SmartContractsPanel />
      </div>
      <Footer />
    </div>
  );
};

export default SmartContracts;
