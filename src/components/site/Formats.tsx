import { useState } from "react";
import inside from "@/assets/type-inside.jpg";
import outside from "@/assets/type-outside.jpg";
import airside from "@/assets/type-airside.jpg";

const formats = [
  {
    image: inside,
    alt: "Large backlit advertising light box inside an airport baggage claim hall",
    tag: "Inside the terminal",
    title: "Landside & Terminal Branding",
    units: [
      "Digital screens and digital signage",
      "Airport lounge advertising",
      "Backlit diorama advertising",
      "Baggage conveyor belt advertising",
      "Security tray advertising",
      "Pop-up displays",
      "Lift and elevator advertising",
      "Wall wraps",
      "Charging station branding",
      "Counter mat advertising",
      "Branded seating",
      "Airport sampling",
      "3D visuals and installations",
    ],
  },
  {
    image: outside,
    alt: "Illuminated billboard on the approach road outside an Indian international airport at dusk",
    tag: "Outside the terminal",
    title: "Approach & Forecourt Advertising",
    units: [
      "Outdoor airport hoardings",
      "External digital LED screens",
      "Shuttle bus advertising (interior and exterior)",
    ],
  },
  {
    image: airside,
    alt: "Blank branded aerobridge next to an aircraft on the apron at sunset",
    tag: "Passenger & Experiential Media",
    title: "Transit, Sponsorship & Brand Engagement",
    units: [
      "Airport trolley advertising",
      "Boarding pass advertising",
      "Baggage tag advertising",
      "Free Wi-Fi sponsorship",
      "Selfie stands",
      "In-flight advertising",
      "Experiential pop-up displays",
    ],
  },
];

const COLLAPSED_COUNT = 6;

export function Formats() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="formats" className="border-y border-border/60 bg-surface/30">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <p className="eyebrow">Section 02 — Formats</p>
        <h2 className="mt-4 max-w-2xl text-4xl md:text-6xl">
          From the approach road to the <span className="italic text-gold-gradient">aerobridge</span>.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {formats.map((f) => (
            <article
              key={f.title}
              className="group overflow-hidden rounded-xl border border-border/70 bg-background/60"
              style={{ boxShadow: "var(--shadow-lux)" }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={f.image}
                  alt={f.alt}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent p-5 pt-16">
                  <p className="eyebrow">{f.tag}</p>
                  <h3 className="mt-2 text-2xl leading-tight">{f.title}</h3>
                </div>
              </div>
              <ul className="space-y-2 p-5">
                {(expanded === f.title ? f.units : f.units.slice(0, COLLAPSED_COUNT)).map((u) => (
                  <li key={u} className="flex gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {u}
                  </li>
                ))}
              </ul>
              {f.units.length > COLLAPSED_COUNT && (
                <button
                  type="button"
                  onClick={() => setExpanded(expanded === f.title ? null : f.title)}
                  className="mx-5 mb-5 rounded-full border border-border px-4 py-2 font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:border-gold hover:text-gold"
                >
                  {expanded === f.title
                    ? "Show less"
                    : `View all ${f.units.length} formats`}
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
