import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Dalmia Family Office Trust" },
      { name: "description", content: "A representative selection of investments across Consumer, FinTech and adjacent sectors — listed equities, private equity, structured debt and real estate." },
      { property: "og:title", content: "Portfolio — Dalmia Family Office Trust" },
      { property: "og:description", content: "Selected commitments across Consumer and FinTech." },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

const investments = [
  { brand: "Infra.Market", year: "MMXX", cat: "Private & Listed Equity", sector: "Consumer · Construction Materials", note: "A B2B marketplace reshaping the supply chain for India's building materials — among the country's most significant industrial technology platforms." },
  { brand: "Indifi", year: "MMXIX", cat: "Venture Capital", sector: "FinTech", note: "Credit infrastructure for small businesses — extending working capital to a long-underserved segment of the Indian economy." },
];

const sectors = [
  { k: "Listed Equities", v: "Long-only positions in companies of enduring quality. Held with conviction, often for the long arc." },
  { k: "Private Equity", v: "Direct and co-investment stakes alongside founders building consequential businesses." },
  { k: "Structured Debt", v: "Bespoke credit, secured against tangible enterprise value and held to defined outcome." },
  { k: "Real Estate", v: "Tangible, well-sited assets across India's principal commercial and residential corridors." },
];

function PortfolioPage() {
  return (
    <>
      <section className="mx-auto max-w-[1480px] px-6 pb-24 pt-44 md:px-12 md:pt-56">
        <Reveal><p className="eyebrow">Portfolio</p></Reveal>
        <Reveal delay={100}>
          <h1 className="display mt-8 max-w-5xl text-6xl md:text-[8rem]">
            Where our <em className="italic font-light text-[var(--gold)]">conviction</em> resides.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-12 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            The whole ledger remains private. What follows is a representative window into the
            kind of enterprises we choose to back, and the sectors in which we hold conviction.
          </p>
        </Reveal>
      </section>

      <section className="border-y border-border bg-[var(--ivory)]">
        <div className="mx-auto max-w-[1480px] px-6 py-24 md:px-12">
          <Reveal><p className="eyebrow">Selected Commitments</p></Reveal>
          <div className="mt-12 space-y-px">
            {investments.map((p, i) => (
              <Reveal key={p.brand} delay={i * 120}>
                <article className="group grid grid-cols-12 items-baseline gap-6 border-t border-border py-12 first:border-t-0 md:py-16">
                  <span className="col-span-12 md:col-span-1 font-serif text-sm text-[var(--gold)]">{p.year}</span>
                  <div className="col-span-12 md:col-span-4">
                    <h3 className="font-serif text-4xl transition-colors group-hover:text-[var(--gold)] md:text-5xl">{p.brand}</h3>
                    <p className="mt-2 text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">{p.sector}</p>
                  </div>
                  <p className="col-span-12 md:col-span-5 text-base leading-relaxed text-muted-foreground">{p.note}</p>
                  <span className="col-span-12 md:col-span-2 md:text-right text-[0.7rem] uppercase tracking-[0.3em] text-foreground">{p.cat}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-6 py-32 md:px-12 md:py-44">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Disciplines</p>
            <h2 className="display mt-6 text-4xl md:text-5xl">
              Across <em className="italic font-light">four</em> mandates.
            </h2>
          </Reveal>
          <div className="md:col-span-8 grid gap-px sm:grid-cols-2 bg-border">
            {sectors.map((s, i) => (
              <Reveal key={s.k} delay={i * 90} className="bg-background p-10">
                <p className="font-serif text-3xl">{s.k}</p>
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{s.v}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] py-24 text-[var(--ivory)]">
        <div className="mx-auto flex max-w-[1480px] flex-col items-start gap-10 px-6 md:flex-row md:items-end md:justify-between md:px-12">
          <h2 className="display max-w-2xl text-4xl md:text-5xl">
            For founders, allocators, and partners.
          </h2>
          <Link to="/contact" className="editorial-link text-[var(--ivory)]">Begin a conversation →</Link>
        </div>
      </section>
    </>
  );
}
