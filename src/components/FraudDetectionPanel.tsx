import { Shield, AlertTriangle, TrendingDown, Eye } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const FraudDetectionPanel = () => {
  const fraudAlerts = [
    {
      id: "FR-001",
      type: "Duplicate Claim",
      severity: "high",
      description: "Same incident reported to multiple insurers",
      confidence: 94,
      action: "Blocked"
    },
    {
      id: "FR-002", 
      type: "Suspicious Pattern",
      severity: "medium",
      description: "Unusual claim frequency for this policyholder",
      confidence: 76,
      action: "Under Review"
    },
    {
      id: "FR-003",
      type: "Document Anomaly",
      severity: "low",
      description: "Medical report timestamp inconsistency",
      confidence: 62,
      action: "Flagged"
    }
  ];

  const networkStats = [
    { label: "Claims Verified", value: "847,203", trend: "+12%" },
    { label: "Fraud Detected", value: "2,156", trend: "-8%" },
    { label: "Cost Savings", value: "$4.2M", trend: "+15%" },
    { label: "Network Participants", value: "127", trend: "+3%" }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-destructive";
      case "medium": return "bg-warning";
      case "low": return "bg-info";
      default: return "bg-muted";
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case "Blocked": return "bg-destructive";
      case "Under Review": return "bg-warning";
      case "Flagged": return "bg-info";
      default: return "bg-muted";
    }
  };

  return (
    <section id="fraud" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Fraud Detection Network
          </h2>
          <p className="text-xl text-muted-foreground">
            AI-powered fraud prevention with immutable blockchain records
          </p>
        </div>

        {/* Network Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {networkStats.map((stat, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <Badge variant="outline" className="text-xs">
                    {stat.trend}
                  </Badge>
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Fraud Alerts */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
                Recent Fraud Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {fraudAlerts.map((alert) => (
                  <div key={alert.id} className="p-4 border border-border/30 rounded-lg bg-background/50">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge className={`${getSeverityColor(alert.severity)} text-white border-0`}>
                            {alert.severity}
                          </Badge>
                          <span className="text-sm font-mono text-muted-foreground">{alert.id}</span>
                        </div>
                        <h4 className="font-semibold">{alert.type}</h4>
                      </div>
                      <Badge className={`${getActionColor(alert.action)} text-white border-0`}>
                        {alert.action}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Confidence</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={alert.confidence} className="w-20 h-2" />
                        <span className="text-sm font-semibold">{alert.confidence}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Fraud Prevention Features */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2 text-blockchain-primary" />
                Protection Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-blockchain-primary/10">
                    <Eye className="h-6 w-6 text-blockchain-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Cross-Insurer Visibility</h4>
                    <p className="text-sm text-muted-foreground">
                      Shared immutable ledger prevents duplicate claims across multiple insurers
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-blockchain-secondary/10">
                    <TrendingDown className="h-6 w-6 text-blockchain-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">AI Pattern Detection</h4>
                    <p className="text-sm text-muted-foreground">
                      Machine learning algorithms identify suspicious claim patterns in real-time
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-blockchain-accent/10">
                    <Shield className="h-6 w-6 text-blockchain-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Immutable Records</h4>
                    <p className="text-sm text-muted-foreground">
                      Blockchain ensures claim data cannot be tampered with or falsified
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FraudDetectionPanel;