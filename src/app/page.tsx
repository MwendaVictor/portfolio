import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import GraphicDesign from "@/components/GraphicDesign";
import Achievements from "@/components/Achievements";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <GraphicDesign />
      <Achievements />
      <Testimonials />
      <Blog />
      <FAQ />
      <Contact />
    </>
  );
}
