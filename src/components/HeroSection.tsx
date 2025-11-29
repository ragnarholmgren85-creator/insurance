import { Shield, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-blockchain.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Blockchain-Powered
                <span className="bg-gradient-blockchain bg-clip-text text-transparent"> Insurance </span>
                Revolution
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Automated claims processing and fraud prevention through smart contracts. 
                Experience instant, transparent, and secure insurance like never before.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-blockchain text-white border-0 hover:opacity-90">
                Launch Dashboard
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
            
            {/* Key Features */}
            <div className="grid md:grid-cols-3 gap-6 pt-8">
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm">
                <Zap className="h-8 w-8 text-blockchain-primary mb-4" />
                <h3 className="font-semibold mb-2">Instant Claims</h3>
                <p className="text-sm text-muted-foreground">
                  Smart contracts automate payouts in seconds, not weeks
                </p>
              </Card>
              
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm">
                <Shield className="h-8 w-8 text-blockchain-secondary mb-4" />
                <h3 className="font-semibold mb-2">Fraud Prevention</h3>
                <p className="text-sm text-muted-foreground">
                  Immutable records prevent duplicate and fraudulent claims
                </p>
              </Card>
              
              <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm">
                <TrendingUp className="h-8 w-8 text-blockchain-accent mb-4" />
                <h3 className="font-semibold mb-2">Cost Reduction</h3>
                <p className="text-sm text-muted-foreground">
                  Eliminate intermediaries and reduce administrative overhead
                </p>
              </Card>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border/20">
              <img 
                src={heroImage} 
                alt="Blockchain Insurance Platform"
                className="w-full h-auto animate-float"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;