import { createFileRoute, Link } from "@tanstack/react-router";
import lakeImg from "@/assets/lake-zurich.jpg";

export const Route = createFileRoute("/vision")({
  head: () => ({
    meta: [
      { title: "Vision & Doctrine — Jenkins Family Office GmbH" },
      { name: "description", content: "Our doctrine: bridging traditional Swiss wealth preservation with modern institutional agility. Bringing new ideas into operational reality." },
      { property: "og:title", content: "Vision — Jenkins Family Office" },
      { property: "og:description", content: "How we bring new ideas to life through disciplined Swiss capital." },
    ],
  }),
  component: VisionPage,
});

const APPROACH = [
  { n: "I.", t: "Identify", d: "We source ideas at the intersection of generational wealth and emerging frontiers — from real assets to nascent operating businesses. We listen before we act, and reject far more than we accept.", meta: "Sourcing window: continuous." },
  { n: "II.", t: "Structure", d: "Every commitment is structured to protect downside, preserve optionality, and align with the multi-decade horizon that defines a true family office. The legal vessel precedes the financial voyage.", meta: "Avg. structuring period: 90–180 days." },
  { n: "III.", t: "Steward", d: "We engage as long-term partners, not passive capital. Our value is measured in continuity — the patient compounding of trust, capability and result. We sit on the same side of the table as the founder.", meta: "Holding horizon: indefinite." },
  { n: "IV.", t: "Transition", d: "When the moment arrives, disposition is executed with the same precision as acquisition. Discretion is not a posture; it is the architecture. The exit is engineered before it is needed.", meta: "Exit-readiness: from year one." },
];

const TENETS = [
  { k: "On Speculation", v: "We do not pay for narratives we cannot underwrite ourselves." },
  { k: "On Liquidity", v: "We treat illiquidity as a feature when the asset rewards patience." },
  { k: "On Leverage", v: "We use it sparingly, transparently, and never to manufacture returns." },
  { k: "On Concentration", v: "We accept concentration where conviction is real and governance is tight." },
  { k: "On Fees", v: "We pay for skill, not for assets; alignment is the precondition for any mandate." },
  { k: "On Reporting", v: "Plain language, on time, in writing — the family deserves to understand what it owns." },
];

function VisionPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[560px] w-full overflow-hidden bg-foreground">
        <img src={lakeImg} alt="" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover opacity-60 animate-slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-foreground/30" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-20 md:pb-32 w-full text-background">
            <span className="font-mono text-[11px] text-background/80 uppercase tracking-[0.4em] block mb-8 animate-fade-up">
              (Vision &amp; Doctrine)
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-[0.95] text-balance max-w-[20ch] animate-fade-up text-shadow-hero">
              We are not investors of trends. We are stewards of conviction.
            </h1>
          </div>
        </div>
      </section>

      {/* Lead paragraph */}
      <section className="max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]">
            (Premise)
          </span>
        </div>
        <div className="md:col-span-8 space-y-8">
          <p className="text-2xl md:text-3xl font-display font-bold tracking-tight leading-[1.2] text-balance">
            Every new idea passes through a disciplined lens — Swiss in temperament, global in reach. Our work begins where speculation ends.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-[60ch]">
            Jenkins Family Office GmbH does not exist to chase markets. It exists to translate the conviction of a single family into a structure that can outlive the people who built it. That ambition shapes every line of our doctrine.
          </p>
        </div>
      </section>

      {/* Four-step approach */}
      <section className="bg-stone-surface py-32 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4 md:sticky md:top-32 h-fit">
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-6">
              (Our Approach)
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-[1.05]">
              Bringing new ideas to life — in four movements.
            </h2>
          </div>
          <div className="md:col-span-8 divide-y divide-border border-y border-border">
            {APPROACH.map((p) => (
              <div key={p.n} className="grid grid-cols-12 gap-6 py-10">
                <span className="col-span-2 font-display text-3xl font-extrabold tracking-tighter">{p.n}</span>
                <div className="col-span-10 space-y-3">
                  <h3 className="text-2xl font-bold tracking-tight">{p.t}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-[55ch]">{p.d}</p>
                  <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.3em] block pt-2">{p.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tenets table */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-12">
          (House Tenets)
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-[1.05] mb-16 max-w-[20ch]">
          What we believe, written plainly.
        </h2>
        <dl className="divide-y divide-border border-y border-border">
          {TENETS.map((t) => (
            <div key={t.k} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8">
              <dt className="md:col-span-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground pt-2">
                {t.k}
              </dt>
              <dd className="md:col-span-8 text-xl md:text-2xl font-display font-bold tracking-tight leading-snug">
                {t.v}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Quote */}
      <section className="bg-foreground text-background py-32">
        <blockquote className="max-w-5xl mx-auto px-6 text-center space-y-10">
          <p className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.05] text-balance">
            “Capital is patient when conviction is precise.”
          </p>
          <footer className="font-mono text-[11px] text-background/60 uppercase tracking-[0.3em]">
            — Operating Principle, Jenkins Family Office
          </footer>
          <div className="pt-6">
            <Link to="/contact" className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] border-b border-background/40 pb-1">
              Begin a conversation →
            </Link>
          </div>
        </blockquote>
      </section>
    </>
  );
}
