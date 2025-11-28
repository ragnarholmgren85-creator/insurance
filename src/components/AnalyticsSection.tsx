import { TrendingUp, Users, DollarSign, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AnalyticsSection = () => {
  const metrics = [
    {
      title: "Claims Processed",
      value: "50K+",
      change: "+127%", 
      icon: Clock,
      description: "Automated claims this month"
    },
    {
      title: "Cost Reduction", 
      value: "$12M",
      change: "+45%",
      icon: DollarSign,
      description: "Saved through automation"
    },
    {
      title: "Active Users",
      value: "25K+", 
      change: "+89%",
      icon: Users,
      description: "Policyholders using platform"
    },
    {
      title: "Fraud Prevented",
      value: "$8.5M",
      change: "-23%", 
      icon: TrendingUp,
      description: "Potential fraud losses avoided"
    }
  ];

  return (
    <section id="analytics" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Platform Analytics
          </h2>
          <p className="text-xl text-muted-foreground">
            Real-time insights and performance metrics from our blockchain insurance network
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/20 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <metric.icon className="h-8 w-8 text-blockchain-primary" />
                  <span className={`text-sm px-2 py-1 rounded ${
                    metric.change.startsWith('+') 
                      ? 'bg-success/10 text-success' 
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {metric.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{metric.value}</h3>
                <p className="text-sm text-muted-foreground font-semibold mb-1">{metric.title}</p>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Network Visualization */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Global Insurance Network</h3>
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-blockchain rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">127 Insurers</h4>
                  <p className="text-sm text-muted-foreground">Connected globally</p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-success rounded-full mx-auto mb-4 flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">2.4M Claims</h4>
                  <p className="text-sm text-muted-foreground">Processed securely</p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-blockchain-secondary/80 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <DollarSign className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">$145M+</h4>
                  <p className="text-sm text-muted-foreground">Claims value secured</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AnalyticsSection;