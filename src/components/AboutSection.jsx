import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Empowering Communities Through Solar Energy
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Solar Impact is a registered NGO with over 10 years of experience transforming lives through sustainable energy. We work with rural and peri-urban communities across Kenya, bringing clean, affordable solar power to homes, schools, health facilities, and farms.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our approach combines cutting-edge solar technology with community-based implementation models, ensuring long-term sustainability and local ownership. We believe that access to clean energy is a fundamental right and a catalyst for economic development, improved health, and educational opportunities.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Mission-Driven</h4>
                  <p className="text-sm text-muted-foreground">Sustainable impact</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Eye className="text-secondary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Visionary</h4>
                  <p className="text-sm text-muted-foreground">Future-focused</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Community First</h4>
                  <p className="text-sm text-muted-foreground">People-centered</p>
                </div>
              </div>
            </div>

            <Link to="/about">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Learn More About Us
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>

          {/* Right Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-48 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop"
                  alt="Solar panel installation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-64 rounded-lg bg-gradient-to-br from-secondary/20 to-accent/20 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=400&fit=crop"
                  alt="Community impact"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400&h=400&fit=crop"
                  alt="Solar training"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-48 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=400&h=300&fit=crop"
                  alt="Solar water pump"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
