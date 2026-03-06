import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { SidebarTOC } from "./components/SidebarTOC";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { NewsSection } from "./components/NewsSection";
import { JourneyTimeline } from "./components/JourneyTimeline";
import { ExperienceSection } from "./components/ExperienceSection";
import { LeadershipSection } from "./components/LeadershipSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { PublicationsSection } from "./components/PublicationsSection";
import { AbstractsSection } from "./components/AbstractsSection";
import { ScrollToTop } from "./components/ScrollToTop";
import { Footer } from "./components/Footer";
import { NetworkBg } from "./components/NetworkBg";

function App() {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
  }, []);

  return (
    <div className="site">
      <NetworkBg />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <SidebarTOC />
      <Hero />
      <main id="main">
        <About />
        <NewsSection />
        <JourneyTimeline />
        <ExperienceSection />
        <LeadershipSection />
        <ProjectsSection />
        <PublicationsSection />
        <AbstractsSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
