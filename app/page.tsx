import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import Experience from "@/components/Experience";
import Research from "@/components/Research";
import About from "@/components/About";
import Values from "@/components/Values";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <ProjectGrid />
        <Experience />
        <Research />
        <About />
        <Values />
        <Resume />
      </main>
      <Contact />
    </>
  );
}
