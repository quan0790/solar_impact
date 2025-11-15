import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Home,
  Droplets,
  School,
  Grid3x3,
  Tractor,
  Users,
  Sun,
  Battery,
  Wrench,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const programs = [
  {
    icon: Home,
    title: "Solar Home Systems",
    route: "/programs/solar-home-systems",
  },
  {
    icon: Droplets,
    title: "Solar Water Pumping & Irrigation",
    route: "/programs/solar-water-pumping",
  },
  {
    icon: School,
    title: "Solar for Schools & Clinics",
    route: "/programs/solar-for-schools",
  },
  {
    icon: Grid3x3,
    title: "Community Mini-Grids",
    route: "/programs/community-mini-grids",
  },
  {
    icon: Tractor,
    title: "Solar for Agriculture",
    route: "/programs/solar-for-agriculture",
  },
  {
    icon: Users,
    title: "Youth Training & Skills Development",
    route: "/programs/youth-training",
  },
];

const Programs = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">Our Programs</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive solar solutions tailored to meet diverse community needs across Kenya
          </p>

          {/* Dropdown Menu */}
          <div className="relative mt-6 inline-block text-left">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="inline-flex justify-center w-full rounded-md border border-border shadow-sm px-4 py-2 bg-card text-sm font-medium text-foreground hover:bg-primary/10 focus:outline-none"
            >
              Select a Program
              <ChevronDown className="ml-2 h-5 w-5" />
            </button>

            {dropdownOpen && (
              <div className="absolute mt-2 w-56 rounded-md shadow-lg bg-card border border-border z-50">
                <div className="py-1">
                  {programs.map((program, i) => (
                    <Link
                      key={i}
                      to={program.route}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-foreground hover:bg-primary/10"
                    >
                      {program.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 space-y-16">
          {programs.map((program, index) => {
            const Icon = program.icon; // FIXED DYNAMIC COMPONENT

            return (
              <Card key={index} className="border-border bg-card overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-3 gap-0">
                    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 flex flex-col justify-center">
                      <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                        <Icon className="text-white" size={40} />
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        <Link to={program.route}>{program.title}</Link>
                      </h3>
                    </div>

                    <div className="md:col-span-2 p-8">
                      <p className="text-muted-foreground">
                        Click the title or use the dropdown to explore each program in detail.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Climate Action */}
      <section className="py-20 bg-gradient-to-br from-secondary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mx-auto mb-6">
              <Battery className="text-white" size={40} />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Climate Action & Clean Energy Transition
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              All our programs contribute to Kenya's clean energy transition and climate action goals.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Programs;
