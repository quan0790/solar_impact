import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Tractor, Wrench, Users, Sun } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Agriculture = () => (
  <div className="min-h-screen">
    <Navigation />

    <section className="pt-32 pb-16 bg-gradient-to-br from-lime-50 via-secondary/10 to-background text-center">
      <div className="container mx-auto px-4">
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-lime-500 to-secondary rounded-xl flex items-center justify-center">
          <Tractor className="text-white" size={40} />
        </div>
        <h1 className="text-4xl font-bold mb-4">Solar for Agriculture</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Post-harvest solutions powered by solar energy to reduce losses and increase farmer income.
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
                <li>Solar grain dryers installation</li>
                <li>Solar cold storage facilities</li>
                <li>Solar-powered processing equipment</li>
                <li>Market linkage support</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold flex items-center mb-2">
                  <Users className="mr-2 text-secondary" size={18} /> Beneficiaries
                </h3>
                <p className="text-muted-foreground">Farmer cooperatives and agricultural enterprises</p>
              </div>

              <div>
                <h3 className="font-semibold flex items-center mb-2">
                  <Sun className="mr-2 text-accent" size={18} /> Key Outcomes
                </h3>
                <p className="text-muted-foreground">
                  60% reduction in post-harvest losses, increased income for 800+ farmers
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

export default Agriculture;
