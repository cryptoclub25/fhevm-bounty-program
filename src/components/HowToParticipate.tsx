import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, FileText, Github, Rocket, ExternalLink } from "lucide-react";

export const HowToParticipate = () => {
  const steps = [
    {
      icon: Wallet,
      title: "Connect Your Wallet",
      description: "Visit the Zama Guild and connect your Web3 wallet to get started"
    },
    {
      icon: FileText,
      title: "Create Your Tutorial",
      description: "Build a beginner-friendly Hello FHEVM tutorial with a complete dApp example"
    },
    {
      icon: Github,
      title: "Upload to GitHub",
      description: "Share your code in a public repository with clear documentation"
    },
    {
      icon: Rocket,
      title: "Submit Before Deadline",
      description: "Register and submit your tutorial before October 1, 2025 (23:59 AOE)"
    }
  ];

  const resources = [
    {
      title: "Developer Program",
      url: "https://guild.xyz/zama/bounty-program",
      icon: ExternalLink
    },
    {
      title: "Community Forum",
      url: "https://www.zama.ai/community",
      icon: ExternalLink
    },
    {
      title: "Discord Server",
      url: "https://discord.com/invite/zama",
      icon: ExternalLink
    },
    {
      title: "Follow on X",
      url: "https://twitter.com/zama_fhe",
      icon: ExternalLink
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How to Participate
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Follow these simple steps to join the bounty program
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card 
                key={index}
                className="gradient-card border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-primary/30">0{index + 1}</div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center mb-12">
          <Button 
            size="lg" 
            className="gradient-primary text-xl px-12 py-8 glow-primary hover:scale-105 transition-transform"
            asChild
          >
            <a href="https://guild.xyz/zama/developer-program" target="_blank" rel="noopener noreferrer">
              <Wallet className="mr-3 h-6 w-6" />
              Register on Zama Guild
            </a>
          </Button>
        </div>
        
        <div className="glass-effect rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Additional Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="glass-effect border-primary/30 hover:bg-primary/10 h-auto py-4"
                  asChild
                >
                  <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full">
                    <span>{resource.title}</span>
                    <Icon className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
