import { caseStudies } from "./data";

export function CaseStudies() {
  return (
    <section id="work" className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <p className="eyebrow">Section 04 — Campaign Showcase</p>
        <h2 className="mt-4 max-w-2xl text-4xl md:text-6xl">
          Campaigns that <span className="italic text-gold-gradient">landed</span>.
        </h2>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Real-world airport advertising concepts designed to create visibility,
          engagement and measurable brand impact.
        </p>

        <div className="mt-14 space-y-5">
          {caseStudies.map((c, i) => (
            <article
              key={c.format}
              className="grid overflow-hidden rounded-xl border border-border/70 bg-background/60 md:grid-cols-[1fr_auto]"
            >
              <div className="p-7 md:p-9">
                <p className="eyebrow">
                  {String(i + 1).padStart(2, "0")} · {c.format}
                </p>
                <h3 className="mt-3 text-3xl">{c.client}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {c.story}
                </p>
              </div>
              <div className="flex items-center justify-center gap-8 border-t border-dashed border-border/70 px-9 py-7 md:border-t-0 md:border-l md:px-12">
                {c.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <p className="font-display text-4xl text-gold-gradient md:text-5xl">{m.value}</p>
                    <p className="mt-1 max-w-[10rem] font-mono text-[0.6rem] leading-snug tracking-[0.14em] text-muted-foreground uppercase">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
