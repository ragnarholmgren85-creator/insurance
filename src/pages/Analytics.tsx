import Navigation from "@/components/Navigation";
import AnalyticsSection from "@/components/AnalyticsSection";
import Footer from "@/components/Footer";

const Analytics = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <AnalyticsSection />
      </div>
      <Footer />
    </div>
  );
};

export default Analytics;
