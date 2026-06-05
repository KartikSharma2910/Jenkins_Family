import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-delhi.jpg";
import philosophy from "@/assets/philosophy.jpg";
import office from "@/assets/office.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dalmia Family Office Trust — New Delhi" },
      { name: "description", content: "A single-family office in New Delhi stewarding multi-generational capital across listed equities, private equity, structured debt and real estate." },
      { property: "og:title", content: "Dalmia Family Office Trust" },
      { property: "og:description", content: "Stewarding the wealth of the Dalmia family since 2017." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        <img
          src={hero}
          alt="New Delhi at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--ink)]/30 via-[var(--ink)]/10 to-[var(--ink)]/85" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[var(--ink)]/55 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1480px] flex-col justify-end px-6 pb-24 md:px-12 md:pb-32">
          <Reveal>
            <p className="eyebrow text-[var(--ivory)]/80">
              <span className="rule mr-3 bg-[var(--gold)]" /> A Single-Family Office · New Delhi · MMXVII
            </p>
          </Reveal>
          <Reveal delay={140}>
            <h1 className="display mt-8 max-w-5xl text-[var(--ivory)] text-[clamp(3rem,8vw,8.5rem)]">
              Stewards of <em className="italic font-light text-[var(--gold)]">enduring</em><br />
              family enterprise.
            </h1>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-base leading-relaxed text-[var(--ivory)]/80">
                The Dalmia Family Office Trust manages the patient capital of one of India's
                foremost industrial houses — heirs to a century of building cement, sugar
                and consequence.
              </p>
              <Link to="/about" className="editorial-link text-[var(--ivory)]">
                The House <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[0.6rem] uppercase tracking-[0.5em] text-[var(--ivory)]/60">
          Scroll
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-[1480px] px-6 py-32 md:px-12 md:py-48">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">I — Introduction</p>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="display text-4xl md:text-6xl">
                A house built upon a hundred years of industry —
                <em className="italic font-light text-muted-foreground"> now in service of the next century.</em>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <div className="mt-14 grid gap-10 md:grid-cols-2">
                <p className="text-base leading-relaxed text-muted-foreground">
                  Established in 2017, the Trust acts as the principal vehicle through which the
                  Dalmia family — associated with the Dalmia Group's interests in cement, sugar
                  and allied industry — directs its private and public market capital.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  We operate without the noise of the marketplace: a small, deliberate team
                  working in confidence with founders, allocators and operators we have known
                  for decades.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="border-y border-border bg-[var(--ivory)]">
        <div className="mx-auto grid max-w-[1480px] grid-cols-1 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
          {[
            { k: "2017", v: "Year of establishment" },
            { k: "VIII", v: "Years of stewardship" },
            { k: "IV", v: "Asset classes" },
            { k: "I", v: "Family. One mandate." },
          ].map((s, i) => (
            <Reveal key={s.k} delay={i * 100} className="px-8 py-16 md:px-12">
              <p className="display text-5xl md:text-6xl">{s.k}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">{s.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY EDITORIAL */}
      <section className="mx-auto max-w-[1480px] px-6 py-32 md:px-12 md:py-48">
        <div className="grid items-center gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={philosophy}
                alt="Brass weighing scales on marble"
                loading="lazy"
                width={1280}
                height={1600}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow">II — Philosophy</p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="display mt-6 text-4xl md:text-5xl">
                We measure in <em className="italic font-light text-[var(--gold)]">decades</em>,
                not in quarters.
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">
                Capital, when stewarded patiently, compounds into consequence. Our approach is
                grounded in the conviction that the most extraordinary returns arrive quietly,
                to those willing to wait — and to those who understand the businesses they own.
              </p>
            </Reveal>
            <Reveal delay={320}>
              <Link to="/philosophy" className="editorial-link mt-12 text-foreground">
                Read the Philosophy →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MANDATE / SECTORS */}
      <section className="bg-[var(--ink)] text-[var(--ivory)]">
        <div className="mx-auto max-w-[1480px] px-6 py-32 md:px-12 md:py-44">
          <div className="grid gap-16 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="eyebrow text-[var(--gold)]">III — Mandate</p>
              <h2 className="display mt-6 text-4xl md:text-5xl">
                Four disciplines. <em className="italic">One conviction.</em>
              </h2>
            </Reveal>
            <div className="md:col-span-8">
              <ol className="divide-y divide-[var(--ivory)]/15">
                {[
                  { n: "01", k: "Listed Equities", v: "Long-duration ownership of public companies whose moats compound." },
                  { n: "02", k: "Private Equity", v: "Direct and fund stakes in founders building consequential enterprises." },
                  { n: "03", k: "Structured Debt", v: "Bespoke credit positions where covenant and collateral meet." },
                  { n: "04", k: "Real Estate", v: "Tangible, well-sited assets across India's principal corridors." },
                ].map((row, i) => (
                  <Reveal key={row.n} delay={i * 90}>
                    <div className="group grid grid-cols-12 items-baseline gap-6 py-10 transition-colors hover:bg-[var(--ivory)]/[0.03]">
                      <span className="col-span-2 font-serif text-2xl text-[var(--gold)]">{row.n}</span>
                      <span className="col-span-4 font-serif text-2xl md:text-3xl">{row.k}</span>
                      <p className="col-span-12 md:col-span-6 text-sm leading-relaxed text-[var(--ivory)]/70">{row.v}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="mx-auto max-w-[1480px] px-6 py-32 md:px-12 md:py-48">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow">IV — Portfolio</p>
            <h2 className="display mt-6 text-4xl md:text-5xl">
              Selected
              <em className="italic font-light text-muted-foreground"> commitments.</em>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A representative glimpse into the businesses we have backed across Consumer and
              FinTech — the full ledger remains private.
            </p>
            <Link to="/portfolio" className="editorial-link mt-10">View Portfolio →</Link>
          </Reveal>

          <div className="md:col-span-7 space-y-px">
            {[
              { brand: "Infra.Market", cat: "Private & Listed Equity", note: "B2B construction materials marketplace transforming India's building supply chain.", year: "MMXX" },
              { brand: "Indifi", cat: "Venture Capital", note: "FinTech platform extending credit to India's small business economy.", year: "MMXIX" },
            ].map((p, i) => (
              <Reveal key={p.brand} delay={i * 140}>
                <article className="group flex items-start gap-8 border-b border-border py-10">
                  <span className="mt-2 font-serif text-sm text-[var(--gold)]">{p.year}</span>
                  <div className="flex-1">
                    <h3 className="font-serif text-3xl md:text-4xl transition-colors group-hover:text-[var(--gold)]">{p.brand}</h3>
                    <p className="mt-1 text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground">{p.cat}</p>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">{p.note}</p>
                  </div>
                  <span className="mt-3 hidden font-serif text-2xl text-muted-foreground transition-transform group-hover:translate-x-2 group-hover:text-foreground md:block">→</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICE / CTA */}
      <section className="relative h-[80svh] w-full overflow-hidden">
        <img
          src={office}
          alt="A modern Delhi boardroom at dusk"
          loading="lazy"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[var(--ink)]/55" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1480px] flex-col justify-center px-6 md:px-12">
          <Reveal>
            <p className="eyebrow text-[var(--ivory)]/80">V — In Person</p>
          </Reveal>
          <Reveal delay={140}>
            <h2 className="display mt-6 max-w-3xl text-[var(--ivory)] text-5xl md:text-7xl">
              Conversations begin <em className="italic font-light text-[var(--gold)]">in confidence.</em>
            </h2>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-12 flex flex-col gap-6 text-[var(--ivory)] md:flex-row md:items-center md:gap-12">
              <p className="font-serif text-xl">Narain Manzil, 23 Barakhamba Road, New Delhi.</p>
              <Link to="/contact" className="editorial-link text-[var(--ivory)]">
                Request an introduction →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
