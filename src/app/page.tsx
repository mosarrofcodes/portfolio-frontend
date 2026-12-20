import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { LightFxBackground } from "@/components/LightFxBackground";
import { NotesSection } from "@/components/NotesSection";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SpecialtyCards } from "@/components/SpecialtyCards";
import { TechStackSection } from "@/components/TechStackSection";

export default function Home() {
  return (
    <div className="relative min-h-screen pb-24">
      <LightFxBackground />
      <div className="relative z-10">
        <PortfolioShell>
          <SpecialtyCards />
          <ProjectsSection />
          <ExperienceSection />
          <TechStackSection />
          <NotesSection />
          <ContactSection />
        </PortfolioShell>
      </div>
    </div>
  );
}
