import Reveal from "@/components/Reveal";
import { skillGroups } from "@/data/dataSkills";

const Stack = () => {
  return (
    <section id="stack" className="container py-24">
      <div className="flex flex-wrap gap-12">
        <Reveal className="flex flex-[1_1_280px] flex-col gap-3">
          <span className="eyebrow">02 — Stack</span>
          <h2 className="section-title">Herramientas con las que trabajo</h2>
        </Reveal>
        <div className="grid min-w-0 flex-[999_1_560px] grid-cols-1 gap-4 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 2) * 0.08} className="flex flex-col gap-4 rounded-2xl border border-line p-7">
              <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              <ul className="flex flex-col gap-2 text-[15px] text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stack;
