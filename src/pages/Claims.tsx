import Navigation from "@/components/Navigation";
import ClaimsDashboard from "@/components/ClaimsDashboard";
import Footer from "@/components/Footer";

const Claims = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <ClaimsDashboard />
      </div>
      <Footer />
    </div>
  );
};

export default Claims;
