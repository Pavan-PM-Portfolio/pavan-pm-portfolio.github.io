import { education } from "@/lib/data";
import Reveal from "../Reveal";
import SectionHeader from "../SectionHeader";

export default function Education() {
  return (
    <section
      id="education"
      data-nav="experience"
      aria-labelledby="education-title"
      className="relative px-[var(--gutter)] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader id="education-title" index="07" eyebrow="Education" title={<>Still <span className="gradient-crimson">learning</span> the craft.</>} />
        <ul className="border-t border-line">
          {education.map((e, i) => (
            <Reveal as="li" key={e.program} delay={i * 0.08}>
              <div className="laser group grid gap-3 border-b border-line py-8 md:grid-cols-[120px_1fr_auto] md:items-baseline md:gap-8 md:py-10">
                <span className="font-mono text-[11px] tracking-[0.2em] text-muted group-hover:text-bright-red">{e.code}</span>
                <div>
                  <h3 className="font-display text-[clamp(1.8rem,4.2vw,3.6rem)] font-semibold uppercase leading-[0.95]">{e.program}</h3>
                  <p className="mt-3 text-lg text-text/80">{e.school}</p>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:text-right">{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
