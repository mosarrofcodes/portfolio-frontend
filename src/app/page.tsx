import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { NotesSection } from "@/components/NotesSection";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SpecialtyCards } from "@/components/SpecialtyCards";
import { TechStackSection } from "@/components/TechStackSection";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <div className="min-h-screen pb-24">
      <TopNav />

      {/* Top Full-Width Hero morphs smoothly into Sticky Left Card on scroll */}
      <PortfolioShell>
        <SpecialtyCards />
        <ProjectsSection />
        <ExperienceSection />
        <TechStackSection />
        <NotesSection />
        <ContactSection />
      </PortfolioShell>
    </div>
  );
}
