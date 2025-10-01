import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, Trophy } from "lucide-react";

export const Timeline = () => {
  const events = [
    {
      date: "September 16, 2025",
      title: "Season 10 Begins",
      description: "Bounty program officially launches",
      icon: Calendar,
      status: "past"
    },
    {
      date: "September 16 - October 1",
      title: "Submission Period",
      description: "Build and submit your Hello FHEVM tutorial",
      icon: Clock,
      status: "active"
    },
    {
      date: "October 1, 2025",
      title: "Submission Deadline",
      description: "Final day to submit (23:59 Anywhere On Earth)",
      icon: Calendar,
      status: "upcoming"
    },
    {
      date: "After October 1",
      title: "Winners Announcement",
      description: "Top 3 submissions will be selected and announced",
      icon: Trophy,
      status: "upcoming"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Important Dates
          </h2>
          <p className="text-xl text-muted-foreground">
            Mark your calendar for these key milestones
          </p>
        </div>
        
        <div className="space-y-6">
          {events.map((event, index) => {
            const Icon = event.icon;
            const isActive = event.status === "active";
            
            return (
              <Card 
                key={index}
                className={`gradient-card border-primary/20 transition-all duration-300 ${
                  isActive ? 'border-primary glow-primary scale-105' : 'hover:border-primary/50 hover:scale-102'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      isActive ? 'bg-primary/30 glow-primary' : 'bg-primary/10'
                    }`}>
                      <Icon className={`w-8 h-8 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold">{event.title}</h3>
                        {isActive && (
                          <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold">
                            Active Now
                          </span>
                        )}
                      </div>
                      <p className="text-primary font-semibold mb-2">{event.date}</p>
                      <p className="text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-12 text-center glass-effect rounded-2xl p-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="w-8 h-8 text-accent" />
            <h3 className="text-2xl font-bold">Time is Running Out!</h3>
          </div>
          <p className="text-lg text-muted-foreground mb-6">
            You have until <span className="text-primary font-bold">October 1, 2025 (23:59 AOE)</span> to submit your tutorial
          </p>
          <div className="text-5xl font-bold text-gradient">
            15 Days Left
          </div>
        </div>
      </div>
    </section>
  );
};
