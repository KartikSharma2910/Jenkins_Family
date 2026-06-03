import { useState } from "react";

const PRINCIPLES = [
  {
    n: "01",
    kicker: "Doctrine",
    title: "Conviction over consensus.",
    body: "We do not chase markets. We construct positions where research, structure, and family alignment converge — and we hold them with the patience that produces compounding.",
  },
  {
    n: "02",
    kicker: "Method",
    title: "Structure precedes ambition.",
    body: "Before capital is committed, the legal, fiscal, and governance architecture is fully resolved. We build the vessel before the voyage — the Swiss way.",
  },
  {
    n: "03",
    kicker: "Posture",
    title: "Discretion is the product.",
    body: "Every mandate is held in confidence. No marketing, no public portfolio, no third-party disclosure. The relationship is the deliverable.",
  },
  {
    n: "04",
    kicker: "Horizon",
    title: "We measure in decades.",
    body: "A family office is not a fund. There is no exit, no vintage, no benchmark. There is only the next generation — and the standard we hand them.",
  },
];

export function PrinciplesCarousel() {
  const [i, setI] = useState(0);
  const p = PRINCIPLES[i];
  return (
    <section className="bg-foreground text-background py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <span className="font-mono text-[11px] text-background/60 uppercase tracking-[0.3em] block mb-4">
              (Operating Doctrine)
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight max-w-[18ch] leading-[1.05]">
              Four principles that govern every decision.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setI((x) => (x - 1 + PRINCIPLES.length) % PRINCIPLES.length)}
              className="h-12 w-12 border border-background/30 hover:bg-background hover:text-foreground transition flex items-center justify-center font-mono"
              aria-label="Previous principle"
            >
              ←
            </button>
            <button
              onClick={() => setI((x) => (x + 1) % PRINCIPLES.length)}
              className="h-12 w-12 border border-background/30 hover:bg-background hover:text-foreground transition flex items-center justify-center font-mono"
              aria-label="Next principle"
            >
              →
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-16 border-t border-background/15 pt-16">
          <div className="md:col-span-4">
            <div className="font-display text-[10rem] md:text-[14rem] leading-[0.8] font-extrabold tracking-tighter text-background/10 select-none">
              {p.n}
            </div>
          </div>
          <div className="md:col-span-8 space-y-8">
            <span className="font-mono text-[11px] text-background/60 uppercase tracking-[0.3em]">
              ({p.kicker})
            </span>
            <h3 key={p.n} className="text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.1] animate-fade-up">
              {p.title}
            </h3>
            <p key={p.body} className="text-lg md:text-xl text-background/70 leading-relaxed max-w-[55ch] animate-fade-up">
              {p.body}
            </p>
            <div className="flex gap-3 pt-6">
              {PRINCIPLES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Go to principle ${idx + 1}`}
                  className="h-px w-12 relative overflow-hidden bg-background/20"
                >
                  <span
                    className="absolute inset-0 bg-background origin-left transition-transform duration-500"
                    style={{ transform: i === idx ? "scaleX(1)" : "scaleX(0)" }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
