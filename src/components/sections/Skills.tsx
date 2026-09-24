import { skills } from "@/lib/data";
import Reveal from "../Reveal";
import SectionHeader from "../SectionHeader";

export default function Skills() {
  return (
    <section
      id="skills"
      data-nav="skills"
      aria-labelledby="skills-title"
      className="relative px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          id="skills-title"
          index="09"
          eyebrow="Skills / Toolkit"
          title={
            <>
              The <span className="gradient-crimson">toolkit</span>.
            </>
          }
        />
        <div className="grid border-l border-t border-line md:grid-cols-2 xl:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 0.06} className="laser group border-b border-r border-line bg-black/40 p-6 backdrop-blur-[2px] md:p-8">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl font-semibold uppercase tracking-wide md:text-3xl">{g.group}</h3>
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted group-hover:text-bright-red">
                  {String(g.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-text/85 transition-colors hover:border-bright-red hover:text-text"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
