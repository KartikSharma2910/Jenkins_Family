import { useEffect, useState } from "react";

const QUOTES = [
  {
    body: "Capital is patient when conviction is precise. We do not move because the market does — we move because the thesis matures.",
    by: "Operating Principle",
  },
  {
    body: "Discretion is not a posture; it is the architecture. Every line of structure exists to protect the family that sits behind it.",
    by: "Charter Note, 2025",
  },
  {
    body: "A family office is, in the end, a promise to the generation that has not yet arrived. We design every mandate with that voice in the room.",
    by: "Founding Memorandum",
  },
];

export function TestimonyCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % QUOTES.length), 7000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="bg-stone-surface py-32 border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-12 text-center">
          (Operating Notes)
        </span>
        <div className="relative min-h-[280px]">
          {QUOTES.map((q, idx) => (
            <blockquote
              key={idx}
              className="absolute inset-0 max-w-4xl mx-auto text-center space-y-10 transition-opacity duration-1000"
              style={{ opacity: i === idx ? 1 : 0, pointerEvents: i === idx ? "auto" : "none" }}
            >
              <p className="text-3xl md:text-5xl font-display font-extrabold tracking-tight leading-[1.15] text-balance">
                “{q.body}”
              </p>
              <footer className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]">
                — {q.by}, Jenkins Family Office
              </footer>
            </blockquote>
          ))}
        </div>
        <div className="flex justify-center gap-3 mt-12">
          {QUOTES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Quote ${idx + 1}`}
              className={`h-1.5 transition-all ${i === idx ? "w-12 bg-foreground" : "w-1.5 bg-foreground/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
