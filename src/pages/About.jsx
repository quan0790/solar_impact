import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Target, Eye, Heart, Users, Award, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-background">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold text-foreground mb-6 text-center">
            About Solar Impact
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto">
            Transforming lives and building resilient communities through
            sustainable solar energy solutions
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Solar Impact was founded in 2014 with a vision to make clean,
                affordable energy accessible to all Kenyan communities. What
                began as a small initiative has grown into a nationwide effort
                to transform lives through solar innovation.
              </p>

              <p>
                Our journey started when we witnessed firsthand the transformative
                power of solar energy in rural areas. Children could study after
                sunset, clinics could refrigerate vaccines, and farmers could
                irrigate their crops sustainably. This inspired us to scale our
                impact and reach more communities in need.
              </p>

              <p>
                Today, we work in partnership with county governments,
                development organizations, and local communities to design and
                implement comprehensive solar energy programs that drive economic
                development, improve health outcomes, and create educational
                opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Mission */}
            <Card className="border-border bg-card">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="text-primary" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower communities through accessible and sustainable
                  solar energy solutions that improve livelihoods, enhance
                  education, and promote economic development.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="border-border bg-card">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Eye className="text-secondary" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  A future where every household, institution, and farm in Kenya
                  has access to clean, reliable, and affordable solar energy.
                </p>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="border-border bg-card">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <Heart className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Values
                </h3>
                <ul className="list-disc ml-6 text-muted-foreground space-y-2 text-sm">
                  <li>Community-centered approach</li>
                  <li>Sustainability & innovation</li>
                  <li>Transparency & accountability</li>
                  <li>Collaboration & partnership</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Core Values Expanded */}
          <div className="max-w-4xl mx-auto">
            <h2
              className="text-3xl font-bold text-foreground mb-8 text-center"
              id="values"
            >
              Core Values
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Community First */}
              <div className="flex space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Community First
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    We prioritize community needs and ensure local ownership of
                    all projects.
                  </p>
                </div>
              </div>

              {/* Sustainability */}
              <div className="flex space-x-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Globe className="text-secondary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Sustainability
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Environmental stewardship and long-term viability guide all
                    our actions.
                  </p>
                </div>
              </div>

              {/* Excellence */}
              <div className="flex space-x-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Award className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Excellence
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    We maintain high standards in all installations and training
                    programs.
                  </p>
                </div>
              </div>

              {/* Transparency */}
              <div className="flex space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Transparency
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Open communication and accountability to all stakeholders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Work */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
            Where We Work
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-muted-foreground mb-12">
              Solar Impact operates across 12 counties in Kenya, with a focus on
              arid and semi-arid lands (ASAL) regions where energy access is most
              critical.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Turkana",
                "Marsabit",
                "Isiolo",
                "Samburu",
                "Laikipia",
                "Baringo",
                "West Pokot",
                "Elgeyo Marakwet",
                "Makueni",
                "Kitui",
                "Tharaka Nithi",
                "Kajiado",
              ].map((county) => (
                <div
                  key={county}
                  className="bg-card border border-border rounded-lg p-4 text-center hover:shadow-md transition-shadow"
                >
                  <span className="text-foreground font-medium">{county}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Registration */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Registration
            </h2>
            <p className="text-muted-foreground mb-6">
              Solar Impact is a registered Non-Governmental Organization (NGO) in
              Kenya, operating under the NGO Coordination Board.
            </p>
            <p className="text-sm text-muted-foreground">
              Registration No: NGO/2014/XXX/XXXX
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
