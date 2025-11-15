import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProgramsOverview from "@/components/ProgramsOverview";
import ImpactStats from "@/components/ImpactStats";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        <Hero />
        <AboutSection />
        <ProgramsOverview />
        <ImpactStats />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
