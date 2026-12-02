import Hero from "@/components/sections/Hero";
import Stats from "@/components/Stats";
import Projects from "@/components/sections/Projects";
import Stack from "@/components/sections/Stack";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Projects />
      <Stack />
      <Experience />
      <Contact />
    </>
  );
}
