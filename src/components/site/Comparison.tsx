import { mediaComparison, whyAirport } from "./data";

export function Comparison() {
  return (
    <section id="why-airport" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <p className="eyebrow">Section 03 — The Case</p>
      <h2 className="mt-4 max-w-3xl text-4xl md:text-6xl">
        Nobody skips an ad while waiting for a{" "}
        <span className="italic text-gold-gradient">boarding call</span>.
      </h2>
      <p className="mt-5 max-w-2xl text-muted-foreground">
        Unlike digital ads competing for split-second attention, airport advertising
        places your brand in a high-dwell-time environment where passengers have
        opportunities to notice, engage with and remember your message.
      </p>

      <div className="glass-panel mt-12 overflow-x-auto rounded-xl">
        <table className="w-full min-w-[52rem] text-left text-sm">
          <thead>
            <tr className="border-b border-border/70 font-mono text-[0.62rem] tracking-[0.18em] text-muted-foreground uppercase">
              <th className="px-5 py-4 font-normal">Medium</th>
              <th className="px-5 py-4 font-normal">Audience Environment</th>
              <th className="px-5 py-4 font-normal">Attention Opportunity</th>
              <th className="px-5 py-4 font-normal">Can audiences skip it?</th>
              <th className="px-5 py-4 font-normal">Advertising Environment</th>
            </tr>
          </thead>
          <tbody>
            {mediaComparison.map((m, i) => (
              <tr
                key={m.medium}
                className={
                  "border-b border-border/40 last:border-0 " +
                  (i === 0 ? "bg-primary/8" : "")
                }
              >
                <td
                  className={
                    "px-5 py-4 " + (i === 0 ? "font-display text-xl text-gold" : "text-foreground")
                  }
                >
                  {m.medium}
                </td>
                <td className="px-5 py-4 text-muted-foreground">{m.audience}</td>
                <td className={"px-5 py-4 font-mono text-xs " + (i === 0 ? "text-gold" : "text-muted-foreground")}>
                  {m.attention}
                </td>
                <td className="px-5 py-4 text-muted-foreground">{m.skip}</td>
                <td className={"px-5 py-4 font-mono text-xs " + (i === 0 ? "text-gold" : "text-muted-foreground")}>
                  {m.environment}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-20">
        <h3 className="font-mono text-[0.68rem] tracking-[0.28em] text-muted-foreground uppercase">
          Why airport advertising stands out
        </h3>
        <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border/70 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
          {whyAirport.map((w, i) => (
            <div key={w.title} className="bg-background p-6 transition-colors hover:bg-surface/70">
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-3 text-lg leading-snug">{w.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground/80">
          Audience exposure and campaign performance vary by airport, location,
          passenger profile, placement and campaign duration. No guaranteed recall
          or attention figures are implied.
        </p>
      </div>
    </section>
  );
}
