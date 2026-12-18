import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ProcessSection } from '@/components/ProcessSection';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { useReveal } from '@/hooks/use-reveal';

const Index = () => {
  useReveal();

  return (
    <div id="top" className="bg-ink text-white">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ProcessSection />
        <div className="rounded-[2rem] bg-background text-foreground md:rounded-[3.5rem]">
          <ExperienceSection />
          <ProjectsSection />
          <AboutSection />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
