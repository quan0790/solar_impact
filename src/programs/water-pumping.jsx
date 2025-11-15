import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Droplets, Wrench, Users, Sun } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const WaterPumping = () => (
  <div className="min-h-screen">
    <Navigation />

    <section className="pt-32 pb-16 bg-gradient-to-br from-blue-50 via-secondary/10 to-background text-center">
      <div className="container mx-auto px-4">
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-secondary rounded-xl flex items-center justify-center">
          <Droplets className="text-white" size={40} />
        </div>
        <h1 className="text-4xl font-bold mb-4">Solar Water Pumping & Irrigation</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Sustainable water solutions for agriculture and domestic use through solar-powered pumping systems.
        </p>
      </div>
    </section>

    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card className="border-border bg-card">
          <CardContent className="p-8 space-y-6">
            <div>
              <h2 className="font-semibold flex items-center mb-3">
                <Wrench className="mr-2 text-primary" size={20} />
                Key Activities
              </h2>
              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>Solar pump installations for irrigation</li>
                <li>Borehole rehabilitation</li>
                <li>Drip irrigation integration</li>
                <li>Farmer training on system operation</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold flex items-center mb-2">
                  <Users className="mr-2 text-secondary" size={18} /> Beneficiaries
                </h3>
                <p className="text-muted-foreground">Smallholder farmers and pastoral communities</p>
              </div>

              <div>
                <h3 className="font-semibold flex items-center mb-2">
                  <Sun className="mr-2 text-accent" size={18} /> Key Outcomes
                </h3>
                <p className="text-muted-foreground">
                  1,200+ farmers supported, increased crop yields, year-round irrigation capacity
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    <Footer />
  </div>
);

export default WaterPumping;
