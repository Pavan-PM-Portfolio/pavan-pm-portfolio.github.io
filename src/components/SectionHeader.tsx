import Reveal from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  kicker?: React.ReactNode;
  id?: string;
};

/** Consistent editorial section header: "04 / SYSTEMS" + huge headline. */
export default function SectionHeader({ index, eyebrow, title, kicker, id }: Props) {
  return (
    <header className="mb-12 md:mb-20">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="label text-bright-red">{index}</span>
          <span className="h-px w-10 bg-bright-red/70" aria-hidden="true" />
          <span className="label">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="mt-6 font-display text-[clamp(2.6rem,8.5vw,7.5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.01em]"
        >
          {title}
        </h2>
      </Reveal>
      {kicker ? (
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{kicker}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
