import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/dataProjects";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Todos los proyectos de Ezequiel Sale: plataformas full stack, e-commerce y experimentos front-end.",
};

export default function WorkPage() {
  return (
    <section className="container flex flex-col gap-12 py-16 md:py-24">
      <Reveal className="flex flex-col gap-3">
        <span className="eyebrow">Proyectos</span>
        <h1 className="font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[56px]">
          Todos los proyectos
        </h1>
        <p className="max-w-[560px] text-muted">
          Productos en producción, proyectos de formación y experimentos. Entrá a cada uno para ver qué hice y con qué
          tecnologías.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 0.08} className="flex">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
