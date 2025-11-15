import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ImpactStats from "@/components/ImpactStats";
import { MapPin, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Turkana Solar Village Transformation",
    location: "Turkana County",
    date: "2023 - Ongoing",
    status: "ongoing",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=500&fit=crop",
    description:
      "Comprehensive solar electrification of 15 villages including homes, schools, and health centers.",
    beneficiaries: 3500,
    impact:
      "3 schools, 2 health centers, and 280 households now have reliable electricity",
  },
  {
    title: "Kitui Solar Irrigation Project",
    location: "Kitui County",
    date: "2022 - 2023",
    status: "completed",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&h=500&fit=crop",
    description:
      "Installation of 45 solar-powered water pumps for smallholder farmers, enabling year-round irrigation.",
    beneficiaries: 850,
    impact: "Crop yields increased by 65%, farmer income doubled",
  },
  {
    title: "Marsabit Community Mini-Grid",
    location: "Marsabit County",
    date: "2023 - 2024",
    status: "ongoing",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=500&fit=crop",
    description:
      "50kW solar mini-grid powering a trading center with 80+ businesses and 150 households.",
    beneficiaries: 1200,
    impact:
      "Economic activity increased by 40%, new businesses established",
  },
  {
    title: "Laikipia Schools Solar Program",
    location: "Laikipia County",
    date: "2021 - 2022",
    status: "completed",
    image:
      "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=800&h=500&fit=crop",
    description:
      "Solar electrification of 12 primary schools including computer labs and digital learning resources.",
    beneficiaries: 4200,
    impact:
      "Exam performance improved by 30%, digital literacy enhanced",
  },
  {
    title: "Makueni Solar Cold Storage",
    location: "Makueni County",
    date: "2022 - 2023",
    status: "completed",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=500&fit=crop",
    description:
      "Solar-powered cold storage facilities for horticultural farmers reducing post-harvest losses.",
    beneficiaries: 600,
    impact:
      "Post-harvest losses reduced from 40% to 8%",
  },
  {
    title: "West Pokot Youth Solar Training",
    location: "West Pokot County",
    date: "2023 - Ongoing",
    status: "ongoing",
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&h=500&fit=crop",
    description: "Training 60 youth",
    beneficiaries: 60,
    impact:
      "45 graduates employed, 12 started own businesses",
  },
];

const successStories = [
  {
    name: "Grace Wanjiru",
    location: "Kitui",
    story:
      "With the solar pump, I can now irrigate my farm year-round. My income has tripled, and I can afford to send all my children to school.",
    image:
      "https://images.unsplash.com/photo-1548142813-c348350df52b?w=200&h=200&fit=crop",
  },
  {
    name: "John Ekiru",
    location: "Turkana",
    story:
      "After solar technician training, I started my own installation business. I now employ 4 people and serve 3 villages.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  },
  {
    name: "Naserian Lepariyo",
    location: "Marsabit",
    story:
      "Our health center can now refrigerate vaccines properly. We've seen child mortality drop significantly since getting solar power.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop",
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-background">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold text-center text-foreground mb-6">
            Projects & Impact
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto">
            Real projects creating measurable change in communities across
            Kenya
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <ImpactStats />

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-border bg-card overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant={
                        project.status === "ongoing" ? "default" : "secondary"
                      }
                      className={
                        project.status === "ongoing"
                          ? "bg-accent"
                          : "bg-secondary"
                      }
                    >
                      {project.status === "ongoing"
                        ? "Ongoing"
                        : "Completed"}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin size={16} className="mr-2 text-primary" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar size={16} className="mr-2 text-secondary" />
                      {project.date}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users size={16} className="mr-2 text-accent" />
                      {project.beneficiaries.toLocaleString()} beneficiaries
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-medium text-foreground">
                      {project.impact}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-4">
            Success Stories
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Real voices from the communities we serve
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} className="border-border bg-card">
                <CardContent className="p-6 text-center">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-primary/20"
                  />

                  <p className="text-muted-foreground italic mb-4 leading-relaxed">
                    "{story.story}"
                  </p>

                  <p className="font-semibold text-foreground">
                    {story.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {story.location}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
