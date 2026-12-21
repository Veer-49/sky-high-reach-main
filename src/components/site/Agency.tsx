import { whySmarAds } from "./data";

export function Agency() {
  return (
    <section id="agency" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <p className="eyebrow">Section 05 — The Agency</p>
      <h2 className="mt-4 max-w-3xl text-4xl md:text-6xl">
        India's specialist in{" "}
        <span className="italic text-gold-gradient">cinema-grade</span> airport advertising.
      </h2>
      <p className="mt-5 max-w-2xl text-muted-foreground">
        SmarAds brings together the impact of cinema advertising and the reach of
        airport media. With a strong understanding of visual storytelling, campaign
        planning and multi-city execution, we help brands create memorable
        advertising experiences across airport environments.
      </p>

      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
        {whySmarAds.map((w, i) => (
          <div key={w.title} className="bg-background p-7 transition-colors hover:bg-surface/70">
            <span className="font-mono text-[0.62rem] tracking-[0.2em] text-gold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-xl">{w.title}</h3>
            <p className="mt-1.5 text-sm font-medium text-foreground/90">{w.tagline}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase">
          Smarter media planning. Cinematic thinking. Seamless execution.
        </p>
        <a
          href="#boarding-pass"
          className="mt-6 inline-block rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02]"
          style={{ boxShadow: "var(--shadow-glow)" }}
        >
          Get your airport media plan
        </a>
      </div>
    </section>
  );
}
