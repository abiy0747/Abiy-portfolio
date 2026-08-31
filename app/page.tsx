import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import ContactSection from "@/components/ContactSection";
export default function Home() {
  return (
    <main className="bg-[#050505]">
      <Hero />
      <ProjectsSection />
       <TechStackSection />
      <ContactSection />
      
    </main>
  );
}