import { Clock, CheckCircle, AlertTriangle, DollarSign, Plus, X, Wallet, Copy, Check, Link } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "@/hooks/use-toast";

const ClaimsDashboard = () => {
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedWallet, setCopiedWallet] = useState(false);

  // Form validation schema
  const claimFormSchema = z.object({
    claimType: z.string().min(1, "Please select a claim type"),
    policyNumber: z.string().min(1, "Policy number is required"),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().min(1, "Phone number is required"),
    walletAddress: z.string()
      .min(42, "Wallet address must be 42 characters")
      .max(42, "Wallet address must be 42 characters")
      .regex(/^0x[a-fA-F0-9]{40}$/, "Please enter a valid Ethereum wallet address starting with 0x"),
    incidentDate: z.string().min(1, "Incident date is required"),
    incidentLocation: z.string().min(1, "Incident location is required"),
    estimatedAmount: z.string().min(1, "Estimated amount is required"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    documents: z.array(z.string()).optional()
  });

  const form = useForm<z.infer<typeof claimFormSchema>>({
    resolver: zodResolver(claimFormSchema),
    defaultValues: {
      claimType: "",
      policyNumber: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      walletAddress: "",
      incidentDate: "",
      incidentLocation: "",
      estimatedAmount: "",
      description: "",
      documents: []
    }
  });

  const copyWalletAddress = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedWallet(true);
      setTimeout(() => setCopiedWallet(false), 2000);
      toast({
        title: "Wallet Address Copied!",
        description: "Address has been copied to clipboard",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy wallet address",
        variant: "destructive",
      });
    }
  };

  const onSubmit = async (data: z.infer<typeof claimFormSchema>) => {
    setIsSubmitting(true);
    try {
      console.log("Claim submitted:", data);
      // Here you would typically send the data to your backend
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setShowClaimForm(false);
      form.reset();
      
      // Show success toast
      toast({
        title: "Claim Submitted Successfully!",
        description: `Your ${data.claimType} claim has been submitted and is being processed.`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your claim. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const claims = [
    {
      id: "CLM-001",
      type: "Flight Delay",
      amount: "$450",
      status: "processing",
      progress: 75,
      timeLeft: "2 min"
    },
    {
      id: "CLM-002", 
      type: "Auto Accident",
      amount: "$2,850",
      status: "completed",
      progress: 100,
      timeLeft: "Completed"
    },
    {
      id: "CLM-003",
      type: "Health Insurance",
      amount: "$1,200",
      status: "pending",
      progress: 25,
      timeLeft: "5 min"
    }
  ];

  const stats = [
    { label: "Total Claims", value: "847", icon: Clock, color: "text-info" },
    { label: "Auto-Processed", value: "96.2%", icon: CheckCircle, color: "text-success" },
    { label: "Avg. Processing", value: "3.2s", icon: AlertTriangle, color: "text-warning" },
    { label: "Claims Paid", value: "$2.4M", icon: DollarSign, color: "text-blockchain-primary" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-success";
      case "processing": return "bg-warning";
      case "pending": return "bg-info";
      default: return "bg-muted";
    }
  };

  return (
    <section id="claims" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Smart Claims Dashboard
          </h2>
          <p className="text-xl text-muted-foreground">
            Real-time automated claims processing powered by blockchain
          </p>
          <div className="mt-6">
            <Button 
              size="lg" 
              className="bg-gradient-blockchain text-white border-0 hover:opacity-90"
              onClick={() => setShowClaimForm(true)}
            >
              Create New Claim
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Claims List */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Recent Claims
              <Button variant="outline" size="sm">
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {claims.map((claim) => (
                <div key={claim.id} className="flex items-center justify-between p-4 border border-border/30 rounded-lg bg-background/50">
                  <div className="flex items-center space-x-4">
                    <div>
                      <p className="font-semibold">{claim.id}</p>
                      <p className="text-sm text-muted-foreground">{claim.type}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="font-semibold">{claim.amount}</p>
                      <p className="text-sm text-muted-foreground">{claim.timeLeft}</p>
                    </div>
                    
                    <div className="w-24">
                      <Progress value={claim.progress} className="h-2" />
                    </div>
                    
                    <Badge className={`${getStatusColor(claim.status)} text-white border-0`}>
                      {claim.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insurance Claim Form Dialog */}
      <Dialog open={showClaimForm} onOpenChange={setShowClaimForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="relative">
            <DialogTitle className="text-2xl font-bold text-center">
              Submit Insurance Claim
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-8 w-8 p-0"
              onClick={() => setShowClaimForm(false)}
              disabled={isSubmitting}
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Claim Type and Policy Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="claimType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Claim Type *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select claim type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="auto">Auto Insurance</SelectItem>
                          <SelectItem value="home">Home Insurance</SelectItem>
                          <SelectItem value="health">Health Insurance</SelectItem>
                          <SelectItem value="life">Life Insurance</SelectItem>
                          <SelectItem value="travel">Travel Insurance</SelectItem>
                          <SelectItem value="business">Business Insurance</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="policyNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Policy Number *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter policy number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter first name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter last name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Enter email address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter phone number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Wallet Address */}
              <FormField
                control={form.control}
                name="walletAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Wallet className="h-4 w-4" />
                        <Link className="h-3 w-3 text-muted-foreground" />
                      </div>
                      Wallet Address *
                    </FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input 
                          placeholder="Enter your wallet address (0x...)" 
                          {...field} 
                          className="font-mono text-sm pr-12"
                        />
                      </FormControl>
                      {field.value && field.value.length >= 42 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-muted"
                          onClick={() => copyWalletAddress(field.value)}
                          disabled={copiedWallet}
                        >
                          {copiedWallet ? (
                            <Check className="h-4 w-4 text-green-600" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      )}
                    </div>
                    <FormMessage />
                    <p className="text-xs text-muted-foreground">
                      This address will be used for claim payments and verification. 
                      Format: 0x followed by 40 hexadecimal characters (e.g., 0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6)
                    </p>
                  </FormItem>
                )}
              />

              {/* Incident Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="incidentDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Incident Date *</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="incidentLocation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Incident Location *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter incident location" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Estimated Amount */}
              <FormField
                control={form.control}
                name="estimatedAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Claim Amount *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter estimated amount (e.g., $1,000)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Incident Description *</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Please provide a detailed description of the incident, including what happened, when it occurred, and any relevant details..."
                        className="min-h-[100px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowClaimForm(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="flex-1 bg-gradient-blockchain text-white border-0 hover:opacity-90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Claim"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ClaimsDashboard;