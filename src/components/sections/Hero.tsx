import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/dataProfile";

const Hero = () => {
  return (
    <section id="inicio" className="container pb-[72px] pt-16 md:pt-24">
      <div className="flex flex-wrap items-center gap-12 lg:gap-16">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
          <p className="flex items-center gap-2.5 font-mono text-[13px] tracking-[0.02em] text-muted">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {profile.availability}
          </p>
          <h1 className="max-w-[14ch] font-display text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[52px] xl:text-[68px]">
            Construyo productos web <span className="text-accent">de punta a punta.</span>
          </h1>
          <p className="max-w-[580px] text-lg leading-[1.65] text-muted md:text-[19px]">
            Desarrollador Full Stack con experiencia en productos en producción. Construyo interfaces claras con
            React y Next.js, y APIs robustas con NestJS y Python. Mi foco: código mantenible, buen trabajo en equipo y
            soluciones que funcionan para usuarios reales.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/#proyectos" className="btn-primary">
              Ver proyectos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/#contacto" className="btn-secondary">
              Hablemos
            </Link>
            <div className="ml-2 flex gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[400px] flex-[1_1_300px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] border border-line bg-surface">
            <Image
              src="/eze-retrato.webp"
              alt="Retrato de Ezequiel Sale"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 400px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
