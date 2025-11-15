import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <span className="text-2xl">☀️</span>
            </div>
            <div>
              <span className="text-xl font-bold text-foreground block leading-tight">
                Solar Impact
              </span>
              <span className="text-xs text-muted-foreground">
                Powering Communities
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link to="/">
              <Button variant="ghost" className="text-foreground hover:text-primary">
                Home
              </Button>
            </Link>

            {/* About Dropdown */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary">
                    About Us
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[200px] p-2">
                    <Link to="/about">
                      <NavigationMenuLink className="block px-4 py-2 hover:bg-muted rounded-md">
                        Our Story
                      </NavigationMenuLink>
                    </Link>
                    <Link to="/about#mission">
                      <NavigationMenuLink className="block px-4 py-2 hover:bg-muted rounded-md">
                        Mission & Vision
                      </NavigationMenuLink>
                    </Link>
                    <Link to="/about#values">
                      <NavigationMenuLink className="block px-4 py-2 hover:bg-muted rounded-md">
                        Core Values
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Programs Dropdown */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary">
                    Programs
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[260px] p-2">
                    {[
                      { name: "Solar Home Systems", path: "/programs/solar-home-systems" },
                      { name: "Solar Water Pumping & Irrigation", path: "/programs/solar-water-pumping" },
                      { name: "Solar for Schools & Clinics", path: "/programs/solar-for-schools" },
                      { name: "Community Mini-Grids", path: "/programs/community-mini-grids" },
                      { name: "Solar for Agriculture", path: "/programs/solar-for-agriculture" },
                      { name: "Youth Training & Skills Development", path: "/programs/youth-training" },
                    ].map((p) => (
                      <Link key={p.path} to={p.path}>
                        <NavigationMenuLink className="block px-4 py-2 hover:bg-muted rounded-md">
                          {p.name}
                        </NavigationMenuLink>
                      </Link>
                    ))}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link to="/projects">
              <Button variant="ghost" className="text-foreground hover:text-primary">
                Projects & Impact
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="ghost" className="text-foreground hover:text-primary">
                Contact
              </Button>
            </Link>
            <Link to="/contact#support">
              <Button className="ml-4 bg-accent hover:bg-accent/90 text-accent-foreground">
                Support Us
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-2">
            <Link to="/" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Home
              </Button>
            </Link>

            <Link to="/about" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                About Us
              </Button>
            </Link>

            {/* Programs Dropdown in Mobile */}
            <div className="pl-4">
              <p className="text-sm font-semibold text-muted-foreground mt-2 mb-1">Programs</p>
              {[
                { name: "Solar Home Systems", path: "/programs/solar-home-systems" },
                { name: "Solar Water Pumping & Irrigation", path: "/programs/solar-water-pumping" },
                { name: "Solar for Schools & Clinics", path: "/programs/solar-for-schools" },
                { name: "Community Mini-Grids", path: "/programs/community-mini-grids" },
                { name: "Solar for Agriculture", path: "/programs/solar-for-agriculture" },
                { name: "Youth Training & Skills Development", path: "/programs/youth-training" },
              ].map((p) => (
                <Link key={p.path} to={p.path} onClick={() => setIsOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start text-sm">
                    {p.name}
                  </Button>
                </Link>
              ))}
            </div>

            <Link to="/projects" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Projects & Impact
              </Button>
            </Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">
                Contact
              </Button>
            </Link>
            <Link to="/contact#support" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-accent hover:bg-accent/90">
                Support Us
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
