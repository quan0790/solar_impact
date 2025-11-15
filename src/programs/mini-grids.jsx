import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Grid3x3, Wrench, Users, Sun } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const MiniGrids = () => (
  <div className="min-h-screen">
    <Navigation />

    {/* Hero Section */}
    <section className="pt-32 pb-16 bg-gradient-to-br from-green-50 via-secondary/10 to-background text-center">
      <div className="container mx-auto px-4">
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-500 to-secondary rounded-xl flex items-center justify-center">
          <Grid3x3 className="text-white" size={40} />
        </div>
        <h1 className="text-4xl font-bold mb-4">Community Mini-Grids</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Establishing solar mini-grids to power entire villages and trading
          centers for economic development.
        </p>
      </div>
    </section>

    {/* Main Content */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card className="border-border bg-card">
          <CardContent className="p-8 space-y-10">

            {/* Key Activities */}
            <div>
              <h2 className="font-semibold flex items-center mb-3">
                <Wrench className="mr-2 text-primary" size={20} />
                Key Activities
              </h2>

              <ul className="list-disc ml-6 text-muted-foreground space-y-1">
                <li>Feasibility studies and community engagement</li>
                <li>Mini-grid design and installation</li>
                <li>Establishment of management committees</li>
                <li>Business development support</li>
              </ul>
            </div>

            {/* Beneficiaries */}
            <div>
              <h3 className="font-semibold flex items-center mb-2">
                <Users className="mr-2 text-secondary" size={18} />
                Beneficiaries
              </h3>
              <p className="text-muted-foreground">
                Rural trading centers and villages
              </p>
            </div>

            {/* Key Outcomes */}
            <div>
              <h3 className="font-semibold flex items-center mb-2">
                <Sun className="mr-2 text-accent" size={18} />
                Key Outcomes
              </h3>
              <p className="text-muted-foreground">
                8 mini-grids operational, 450+ businesses powered, job creation
              </p>
            </div>

          </CardContent>
        </Card>
      </div>
    </section>

    <Footer />
  </div>
);

export default MiniGrids;
