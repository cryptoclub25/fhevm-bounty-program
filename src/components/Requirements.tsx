import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, BookOpen, CheckCircle, Lightbulb, Package } from "lucide-react";

export const Requirements = () => {
  const sections = [
    {
      icon: Target,
      title: "Challenge Objective",
      description: "Create the most beginner-friendly Hello FHEVM tutorial that helps new developers ship their first dApp on Zama Protocol",
      color: "primary"
    },
    {
      icon: Users,
      title: "Target Audience",
      items: [
        "Web3 developers with basic Solidity knowledge",
        "Developers new to FHEVM and encrypted inputs/outputs",
        "Familiar with Ethereum dev tools (Hardhat, Foundry, React)",
        "No prior FHE or cryptography knowledge required"
      ],
      color: "secondary"
    },
    {
      icon: BookOpen,
      title: "Learning Objectives",
      items: [
        "Understand FHEVM basics and its importance",
        "Set up the development environment",
        "Deploy and interact with a simple FHEVM dApp end-to-end",
        "Gain confidence to experiment with advanced use cases"
      ],
      color: "accent"
    },
    {
      icon: CheckCircle,
      title: "Tutorial Requirements",
      items: [
        "Full dApp example (not just smart contract snippets)",
        "Clear setup instructions (Hardhat, fhevmjs, wallet connection)",
        "Complete encryption → computation → decryption workflow",
        "Must be reproducible by any developer with basic Solidity knowledge"
      ],
      color: "primary"
    },
    {
      icon: Lightbulb,
      title: "Example dApp Ideas",
      items: [
        "Confidential counter: Users increment privately, total is visible",
        "Private voting: Encrypted votes, only final tally is public",
        "Secret number guessing: Guess without revealing attempts",
        "Any simple, creative idea for smooth FHEVM onboarding"
      ],
      color: "secondary"
    },
    {
      icon: Package,
      title: "Deliverables",
      items: [
        "Tutorial (link to doc/video/repo)",
        "GitHub repo with example dApp code",
        "(Optional) Deployed demo on Zama Testnet"
      ],
      color: "accent"
    }
  ];

  return (
    <section id="requirements" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Requirements & Guidelines
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know to create a winning submission
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Card 
                key={index}
                className="gradient-card border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      section.color === 'primary' ? 'bg-primary/20' :
                      section.color === 'secondary' ? 'bg-secondary/20' :
                      'bg-accent/20'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        section.color === 'primary' ? 'text-primary' :
                        section.color === 'secondary' ? 'text-secondary' :
                        'text-accent'
                      }`} />
                    </div>
                    <CardTitle className="text-2xl">{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  {section.description && (
                    <p className="text-muted-foreground leading-relaxed">{section.description}</p>
                  )}
                  {section.items && (
                    <ul className="space-y-3">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 glass-effect rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-primary" />
            Judging Criteria
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-lg text-primary">Educational Value</h4>
              <p className="text-muted-foreground">How clear, beginner-friendly, and structured the tutorial is</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-lg text-secondary">Completeness</h4>
              <p className="text-muted-foreground">Does it cover the full flow of building and running a dApp?</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-lg text-accent">Effectiveness</h4>
              <p className="text-muted-foreground">How well it helps new developers onboard into FHEVM</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-lg text-primary">Creativity</h4>
              <p className="text-muted-foreground">Extra points if the dApp is fun, engaging, or memorable</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
