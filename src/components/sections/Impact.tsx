import { impact } from "@/lib/data";
import Reveal from "../Reveal";
import SectionHeader from "../SectionHeader";

export default function Impact() {
  return (
    <section
      id="impact"
      data-nav="systems"
      aria-labelledby="impact-title"
      className="relative px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          id="impact-title"
          index="05"
          eyebrow="Business impact · Edureka"
          title={
            <>
              I&apos;ve owned the <span className="gradient-crimson">P&amp;L</span>,
              <br />
              not just the backlog.
            </>
          }
          kicker="Category, operations and P&L ownership as Business Manager at Edureka."
        />

        <ul className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {impact.map((m, i) => (
            <Reveal as="li" key={m.label} delay={(i % 3) * 0.08} className="laser group relative border-b border-r border-line bg-black/40 p-6 backdrop-blur-[2px] md:p-10">
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                KPI-{String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-6 font-display text-[clamp(3.6rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.01em] text-text transition-colors duration-500 group-hover:text-bright-red">
                {m.value}
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{m.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
