import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import BrandStrip from "./components/BrandStrip.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SkillsServicesSection from "./components/SkillsServicesSection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import ContactFooterSection from "./components/ContactFooterSection.jsx";

function App() {
  return (
    <div className="min-h-screen bg-[#f7f1ed] text-[#303030]">
      <Navbar />
      <HeroSection />
      <BrandStrip />
      <ProjectsSection />
      <SkillsServicesSection />
      <TestimonialsSection />
      <ContactFooterSection />
    </div>
  );
}

export default App;

