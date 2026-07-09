import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProjectsPreview from "@/components/ProjectsPreview";
import ExperiencePreview from "@/components/ExperiencePreview";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <ProjectsPreview />
        <ExperiencePreview />
      </main>
      <Contact />
    </>
  );
}
