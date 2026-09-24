import { aiLayer } from "@/lib/data";
import Reveal from "../Reveal";

export default function AI() {
  return (
    <section
      id="ai"
      data-nav="skills"
      aria-labelledby="ai-title"
      className="relative px-[var(--gutter)] pb-28 md:pb-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="panel tick-corners relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(196,0,36,0.22), transparent 65%)" }}
          />
          <div className="relative grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="border-b border-line p-6 md:p-10 lg:border-b-0 lg:border-r">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="label text-bright-red">09.B</span>
                  <span className="h-px w-10 bg-bright-red/70" aria-hidden="true" />
                  <span className="label">Applied AI</span>
                </div>
                <h2
                  id="ai-title"
                  className="mt-6 font-display text-[clamp(2.6rem,6vw,5.4rem)] font-semibold uppercase leading-[0.9]"
                >
                  AI /<br />
                  <span className="gradient-crimson">The new</span>
                  <br />
                  product layer
                </h2>
                <p className="mt-6 max-w-md leading-relaxed text-muted">
                  A product manager&apos;s use of AI: putting language models to work inside operational products and the way
                  they get built.
                </p>
              </Reveal>
            </div>
            <ol className="divide-y divide-[var(--border)]">
              {aiLayer.map((a, i) => (
                <Reveal as="li" key={a.code} delay={i * 0.05}>
                  <div className="group grid grid-cols-[64px_1fr] gap-4 px-6 py-6 transition-colors hover:bg-[#0f0306] md:grid-cols-[90px_1fr] md:px-10 md:py-7">
                    <span className="pt-1 font-mono text-[10px] tracking-[0.2em] text-muted group-hover:text-bright-red">{a.code}</span>
                    <div>
                      <h3 className="font-display text-2xl font-medium uppercase leading-tight md:text-3xl">{a.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-[15px]">{a.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
