import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { isGif } from "@/components/ProjectCard";
import { projects } from "@/data/dataProjects";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default function ProjectPage({ params }: Params) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const gallery = project.gallery ?? [{ src: project.image, alt: project.imageAlt }];
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container flex flex-col gap-12 py-12 md:py-20">
      <Link href="/work" className="flex min-h-11 w-fit items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Todos los proyectos
      </Link>

      <header className="flex flex-wrap items-end justify-between gap-8">
        <div className="flex max-w-[720px] flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-subtle">
            {project.status && (
              <span className="rounded-full border border-line-strong px-2.5 py-1 text-accent">{project.status}</span>
            )}
            <span>
              {project.category} · {project.context}
              {project.period ? ` · ${project.period}` : ""}
            </span>
          </div>
          <h1 className="font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[56px]">
            {project.title}
          </h1>
          <p className="text-lg text-muted">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {project.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={i === 0 ? "btn-primary" : "btn-secondary"}
            >
              {link.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      <div className="flex flex-col gap-6">
        {gallery.map((img) => (
          <figure key={img.src} className="flex flex-col gap-3">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] border border-line bg-surface">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1248px) 100vw, 1200px"
                unoptimized={isGif(img.src)}
                className="object-cover object-left-top"
              />
            </div>
            {project.gallery && <figcaption className="text-sm text-subtle">{img.alt}</figcaption>}
          </figure>
        ))}
      </div>

      <div className="flex flex-wrap gap-12">
        <section className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
          <h2 className="font-display text-2xl font-semibold">Qué hice</h2>
          <ul className="flex flex-col gap-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-muted">
                <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </section>
        <aside className="flex flex-[1_1_300px] flex-col gap-8">
          {project.metrics && (
            <dl className="grid grid-cols-3 gap-3 rounded-2xl border border-line p-6">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-[13px] leading-snug text-subtle">{m.label}</dt>
                  <dd className="font-display text-2xl font-semibold">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-semibold">Tecnologías</h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <nav aria-label="Siguiente proyecto" className="border-t border-line pt-8">
        <Link href={`/work/${next.slug}`} className="group flex flex-col gap-1">
          <span className="font-mono text-xs text-subtle">Siguiente proyecto</span>
          <span className="font-display text-2xl font-semibold group-hover:text-accent">{next.title} →</span>
        </Link>
      </nav>
    </article>
  );
}
