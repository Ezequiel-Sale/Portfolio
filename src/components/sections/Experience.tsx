import Reveal from "@/components/Reveal";
import { experience } from "@/data/dataProfile";

const Experience = () => {
  return (
    <section id="experiencia" className="border-t border-line">
      <div className="container flex flex-wrap gap-12 py-24">
        <Reveal className="flex flex-[1_1_280px] flex-col gap-3">
          <span className="eyebrow">03 — Experiencia</span>
          <h2 className="section-title">Experiencia y formación</h2>
          <p className="mt-2 max-w-[380px] text-muted">
            Me motiva aprender constantemente: en cada proyecto incorporo alguna tecnología nueva. Español nativo ·
            Inglés B2 Upper Intermediate (EF SET).
          </p>
        </Reveal>
        <ol className="flex min-w-0 flex-[999_1_560px] flex-col">
          {experience.map((item) => (
            <Reveal as="li" key={item.title} className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-7">
              <span className="flex-[0_0_170px] font-mono text-sm text-subtle">{item.period}</span>
              <div className="flex flex-[1_1_300px] flex-col gap-1">
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
