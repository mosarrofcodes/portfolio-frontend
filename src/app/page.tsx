import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { NotesSection } from "@/components/NotesSection";
import { ProfileCard } from "@/components/ProfileCard";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <div className="min-h-screen pb-24">
      <TopNav />

      {/* Iconic Sawad 2-Column Sticky Split */}
      <div className="mx-auto mt-10 grid max-w-[1120px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[344px_minmax(0,1fr)] lg:gap-16">
        <ProfileCard />

        <main className="flex flex-col gap-20 pt-1">
          <HeroSection />
          <ProjectsSection />
          <ExperienceSection />
          <TechStackSection />
          <NotesSection />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
