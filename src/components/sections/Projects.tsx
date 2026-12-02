import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { featuredProject, homeProjects } from "@/data/dataProjects";

const Projects = () => {
  const p = featuredProject;

  return (
    <section id="proyectos" className="container flex flex-col gap-12 pb-12 pt-24 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal className="flex flex-col gap-3">
          <span className="eyebrow">01 — Proyectos</span>
          <h2 className="section-title">Trabajo seleccionado</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[420px] text-subtle">
            Del producto en producción a los proyectos que me formaron. Cada uno con su sitio en vivo o su código.
          </p>
        </Reveal>
      </div>

      {/* Proyecto destacado */}
      <Reveal>
      <article className="flex flex-wrap overflow-hidden rounded-[20px] border border-line bg-card">
        <Link
          href={`/work/${p.slug}`}
          className="relative aspect-[16/10] min-w-0 flex-[3_1_520px] bg-surface"
          aria-label={`Ver detalle de ${p.title}`}
        >
          <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 960px) 100vw, 720px" className="object-cover" />
        </Link>
        <div className="flex min-w-0 flex-[2_1_380px] flex-col justify-center gap-5 p-8 md:p-10">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-subtle">
            {p.status && (
              <span className="rounded-full border border-line-strong px-2.5 py-1 text-accent">{p.status}</span>
            )}
            <span>
              {p.context} · {p.period}
            </span>
          </div>
          <h3 className="font-display text-[32px] font-semibold leading-[1.1]">
            <Link href={`/work/${p.slug}`} className="hover:text-accent">
              {p.title}
            </Link>
          </h3>
          <p className="text-muted">{p.summary}</p>
          {p.metrics && (
            <dl className="grid grid-cols-3 gap-3 border-y border-line py-4">
              {p.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-[13px] leading-snug text-subtle">{m.label}</dt>
                  <dd className="font-display text-xl font-semibold leading-tight md:text-2xl">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
            {p.stack.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6">
            {p.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2 font-semibold text-accent hover:text-accent-hover"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
            <Link href={`/work/${p.slug}`} className="flex min-h-11 items-center gap-2 font-medium text-muted hover:text-ink">
              Ver detalle
            </Link>
          </div>
        </div>
      </article>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {homeProjects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 0.08} className="flex">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Link href="/work" className="btn-secondary self-center">
        Ver todos los proyectos
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
};

export default Projects;
