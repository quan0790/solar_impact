// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Toast system
import { Toaster } from "./components/ui/toaster";

// Tooltip provider
import { TooltipProvider } from "./components/ui/tooltip";

// Pages
import Index from "./pages/Index";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Program details
import SolarHomeSystems from "./programs/solar-home-systems";
import SolarWaterPumping from "./programs/water-pumping";
import SolarForSchools from "./programs/schools-clinics";
import CommunityMiniGrids from "./programs/mini-grids";
import SolarForAgriculture from "./programs/agriculture";
import Training from "./programs/training";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          {/* Custom toast system */}
          <Toaster />

          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/solar-home-systems" element={<SolarHomeSystems />} />
            <Route path="/programs/solar-water-pumping" element={<SolarWaterPumping />} />
            <Route path="/programs/solar-for-schools" element={<SolarForSchools />} />
            <Route path="/programs/community-mini-grids" element={<CommunityMiniGrids />} />
            <Route path="/programs/solar-for-agriculture" element={<SolarForAgriculture />} />
            <Route path="/programs/youth-training" element={<Training />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
