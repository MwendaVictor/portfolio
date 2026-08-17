import type { Metadata } from "next";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import GraphicDesign from "@/components/GraphicDesign";
import Achievements from "@/components/Achievements";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, skills, projects, graphic design work, and how to get in touch.",
};

export default function AboutPage() {
  return (
    <>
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
