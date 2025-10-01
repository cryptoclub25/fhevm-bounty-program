import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";

export const Prizes = () => {
  const prizes = [
    {
      place: "1st Place",
      amount: "$5,000",
      icon: Trophy,
      color: "gold",
      glow: "shadow-[0_0_40px_rgba(255,215,0,0.3)]"
    },
    {
      place: "2nd Place",
      amount: "$3,000",
      icon: Medal,
      color: "silver",
      glow: "shadow-[0_0_40px_rgba(192,192,192,0.3)]"
    },
    {
      place: "3rd Place",
      amount: "$2,000",
      icon: Award,
      color: "bronze",
      glow: "shadow-[0_0_40px_rgba(205,127,50,0.3)]"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Prize Distribution
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The top 3 submissions will share a prize pool of $10,000
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {prizes.map((prize, index) => {
            const Icon = prize.icon;
            return (
              <Card 
                key={index}
                className={`gradient-card border-primary/30 hover:border-primary transition-all duration-300 ${prize.glow} hover:scale-105`}
              >
                <CardContent className="p-8 text-center space-y-6">
                  <div className="flex justify-center">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center ${
                      prize.color === 'gold' ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                      prize.color === 'silver' ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                      'bg-gradient-to-br from-orange-400 to-orange-600'
                    }`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{prize.place}</h3>
                    <div className="text-5xl font-bold text-gradient">{prize.amount}</div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    + Official Zama Recognition + Community Exposure
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 text-center glass-effect rounded-2xl p-8 max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground">
            Winners will have their tutorials published as <span className="text-primary font-semibold">official Zama developer resources</span>, 
            supporting all new developers onboarding to FHEVM
          </p>
        </div>
      </div>
    </section>
  );
};
