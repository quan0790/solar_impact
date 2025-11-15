import { Link } from "react-router-dom";
import { Home, Droplets, School, Grid3x3, Tractor, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const programs = [
  {
    icon: Home,
    title: "Solar Home Systems",
    description: "Bringing clean, reliable electricity to rural households for lighting, charging, and appliances.",
    color: "from-primary to-orange-500",
  },
  {
    icon: Droplets,
    title: "Solar Water Pumping",
    description: "Sustainable irrigation solutions for farmers and clean water access for communities.",
    color: "from-accent to-blue-500",
  },
  {
    icon: School,
    title: "Solar for Schools & Clinics",
    description: "Powering education and healthcare facilities with reliable renewable energy.",
    color: "from-secondary to-green-600",
  },
  {
    icon: Grid3x3,
    title: "Community Mini-Grids",
    description: "Establishing solar mini-grids to power entire villages and small trading centers.",
    color: "from-primary to-secondary",
  },
  {
    icon: Tractor,
    title: "Solar for Agriculture",
    description: "Cold storage, grain drying, and processing equipment powered by solar energy.",
    color: "from-orange-500 to-primary",
  },
  {
    icon: Users,
    title: "Youth Training & Skills",
    description: "Building local capacity through solar technician training and entrepreneurship programs.",
    color: "from-accent to-secondary",
  },
];

const ProgramsOverview = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-foreground mb-4">Our Programs</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Comprehensive solar solutions tailored to meet diverse community needs
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border bg-card"
            >
              <CardContent className="p-6">
                <div
                  className={`w-14 h-14 rounded-lg bg-gradient-to-br ${program.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <program.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{program.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{program.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/programs">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Explore All Programs
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramsOverview;
