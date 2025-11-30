import { Code, Layers, Zap, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SmartContractsPanel = () => {
  const contracts = [
    {
      name: "Flight Delay Protection",
      address: "0x742d...8f3a",
      type: "Parametric",
      status: "active",
      executions: "1,247",
      conditions: ["Flight delay > 3 hours", "Weather data verified", "Automatic payout"]
    },
    {
      name: "Auto Insurance Smart Contract", 
      address: "0x9b4c...7e2d",
      type: "Conditional",
      status: "active", 
      executions: "856",
      conditions: ["Accident verification", "IoT sensor data", "Police report validation"]
    },
    {
      name: "Health Coverage Contract",
      address: "0x1f8a...4b9c",
      type: "Multi-sig",
      status: "pending",
      executions: "423",
      conditions: ["Medical record verification", "Doctor approval", "Treatment completion"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success";
      case "pending": return "bg-warning";
      case "inactive": return "bg-muted";
      default: return "bg-muted";
    }
  };

  return (
    <section id="contracts" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Smart Contract Automation
          </h2>
          <p className="text-xl text-muted-foreground">
            Self-executing contracts with transparent, automated claim processing
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Code className="h-12 w-12 text-blockchain-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">47</h3>
              <p className="text-muted-foreground">Active Contracts</p>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Zap className="h-12 w-12 text-blockchain-secondary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">2,526</h3>
              <p className="text-muted-foreground">Executions Today</p>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <Layers className="h-12 w-12 text-blockchain-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">99.7%</h3>
              <p className="text-muted-foreground">Success Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Smart Contracts List */}
        <div className="space-y-6">
          {contracts.map((contract, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{contract.name}</CardTitle>
                    <p className="text-sm text-muted-foreground font-mono">{contract.address}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{contract.type}</Badge>
                    <Badge className={`${getStatusColor(contract.status)} text-white border-0`}>
                      {contract.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Execution Conditions</h4>
                    <ul className="space-y-2">
                      {contract.conditions.map((condition, i) => (
                        <li key={i} className="flex items-center text-sm text-muted-foreground">
                          <ArrowRight className="h-4 w-4 mr-2 text-blockchain-primary" />
                          {condition}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Executions</p>
                      <p className="text-2xl font-bold">{contract.executions}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartContractsPanel;