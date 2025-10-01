import { Button } from "@/components/ui/button";
import { Calendar, Trophy } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 animate-pulse" style={{ animationDuration: '8s' }} />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        <div className="inline-block px-6 py-2 rounded-full glass-effect mb-4">
          <p className="text-sm font-medium text-accent">Season 10 • September 16 - October 1, 2025</p>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Zama Bounty Program
          <span className="block text-gradient mt-2">Create a "Hello FHEVM" Tutorial</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          Build the most beginner-friendly tutorial for FHEVM and help developers ship their first confidential application. 
          <span className="text-primary font-bold"> Win up to $5,000.</span>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Button 
            size="lg" 
            className="gradient-primary text-lg px-8 py-6 glow-primary hover:scale-105 transition-transform"
            asChild
          >
            <a href="https://guild.xyz/zama/developer-program" target="_blank" rel="noopener noreferrer">
              <Trophy className="mr-2 h-5 w-5" />
              Register Now
            </a>
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="glass-effect text-lg px-8 py-6 border-primary/50 hover:bg-primary/10"
            asChild
          >
            <a href="#requirements">
              <Calendar className="mr-2 h-5 w-5" />
              View Requirements
            </a>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
          <div className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform">
            <div className="text-4xl font-bold text-gradient mb-2">$10,000</div>
            <p className="text-muted-foreground">Total Prize Pool</p>
          </div>
          
          <div className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform">
            <div className="text-4xl font-bold text-gradient mb-2">15 Days</div>
            <p className="text-muted-foreground">Until Deadline</p>
          </div>
          
          <div className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform">
            <div className="text-4xl font-bold text-gradient mb-2">3 Winners</div>
            <p className="text-muted-foreground">Will Be Selected</p>
          </div>
        </div>
      </div>
    </section>
  );
};
