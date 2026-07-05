import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Values from "@/components/Values";
import ProjectGrid from "@/components/ProjectGrid";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Values />
        <ProjectGrid />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
