import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/dataProjects";

export const isGif = (src: string) => src.endsWith(".gif");

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-line-strong">
      <Link
        href={`/work/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-surface"
        aria-label={`Ver detalle de ${project.title}`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          unoptimized={isGif(project.image)}
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-7">
        <span className="font-mono text-xs text-subtle">
          {project.category} · {project.stack.slice(0, 3).join(" · ")}
        </span>
        <h3 className="font-display text-[22px] font-semibold">
          <Link href={`/work/${project.slug}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="text-[15px] text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-2 text-sm font-medium">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-1.5 hover:text-accent"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
          {project.status && !project.featured && (
            <span className="ml-auto flex min-h-11 items-center font-mono text-xs font-normal text-subtle">
              {project.status}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
