import { products } from "@/lib/data";
import Reveal from "../Reveal";
import SectionHeader from "../SectionHeader";

export default function Products() {
  return (
    <section
      id="products"
      data-nav="products"
      aria-labelledby="products-title"
      className="relative px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          id="products-title"
          index="03"
          eyebrow="Selected products"
          title={
            <>
              Products I <span className="gradient-crimson">built</span>
              <br />
              and shipped.
            </>
          }
          kicker="Four systems across work management, enterprise workflow, live operations and digital education."
        />

        <div className="space-y-6 lg:space-y-10">
          {products.map((p, idx) => (
            <article
              key={p.name}
              aria-labelledby={`product-${p.index}`}
              className="lg:sticky"
              style={{ top: `${96 + idx * 18}px` }}
            >
              <Reveal>
                <div className="laser panel tick-corners overflow-hidden shadow-[0_-30px_60px_rgba(0,0,0,0.55)]">
                  {/* chrome */}
                  <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 md:px-8">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      Case study / Product {p.index}
                    </span>
                    <span className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-bright-red">
                      {p.thesis}
                    </span>
                  </div>

                  <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                    {/* identity */}
                    <div className="relative flex flex-col justify-between gap-10 border-b border-line p-5 md:p-8 lg:border-b-0 lg:border-r">
                      <span
                        aria-hidden="true"
                        className="watermark pointer-events-none absolute -right-2 -top-6 select-none font-display text-[9rem] font-bold leading-none md:text-[12rem]"
                      >
                        {p.index}
                      </span>
                      <div className="relative">
                        <p className="label">{p.category}</p>
                        <h3
                          id={`product-${p.index}`}
                          className="mt-4 font-display text-[clamp(2.6rem,6vw,5.4rem)] font-semibold uppercase leading-[0.9]"
                        >
                          {p.name}
                        </h3>
                      </div>

                      {p.meta || p.url ? (
                        <div className="relative">
                          {p.meta ? (
                            <dl className="grid grid-cols-3 border-t border-line">
                              {p.meta.map((m) => (
                                <div key={m.key} className="border-r border-line py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-3">
                                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{m.key}</dt>
                                  <dd className="mt-1.5 flex items-center gap-2 font-display text-lg uppercase">
                                    {m.key === "Status" ? (
                                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-bright-red" aria-hidden="true" />
                                    ) : null}
                                    {m.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          ) : null}
                          {p.url ? (
                            <a
                              href={p.url.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-magnetic
                              className="group mt-4 inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-bright-red hover:bg-crimson"
                            >
                              <span className="break-all">{p.url.label}</span>
                              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                                <path d="M2 10 10 2M4 2h6v6" stroke="currentColor" fill="none" strokeWidth="1.3" />
                              </svg>
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>

                    {/* capabilities */}
                    <div className="p-5 md:p-8">
                      <p className="label mb-5">Verified capabilities · {String(p.capabilities.length).padStart(2, "0")}</p>
                      <ul className="grid gap-px bg-[var(--border)] sm:grid-cols-2">
                        {p.capabilities.map((c, i) => (
                          <li
                            key={c}
                            className="group flex items-baseline gap-4 bg-[#070707] px-4 py-3.5 transition-colors hover:bg-[#110406]"
                          >
                            <span className="font-mono text-[10px] tracking-[0.12em] text-muted group-hover:text-bright-red">
                              {p.index}.{String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[15px] leading-snug text-text/90">{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
