import { Hero } from "@/components/Hero";
import { Timeline } from "@/components/Timeline";
import { Prizes } from "@/components/Prizes";
import { Requirements } from "@/components/Requirements";
import { HowToParticipate } from "@/components/HowToParticipate";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Timeline />
      <Prizes />
      <Requirements />
      <HowToParticipate />
      <Footer />
    </div>
  );
};

export default Index;
