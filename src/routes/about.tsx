import { createFileRoute, Link } from "@tanstack/react-router";
import heritage from "@/assets/heritage.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The House — Dalmia Family Office Trust" },
      { name: "description", content: "Founded in 2017, the Dalmia Family Office Trust is a single-family office stewarding the wealth of one of India's prominent industrial families." },
      { property: "og:title", content: "The House — Dalmia Family Office Trust" },
      { property: "og:description", content: "A single-family office in New Delhi, heir to a century of Indian industry." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-[1480px] px-6 pb-24 pt-44 md:px-12 md:pt-56">
        <Reveal>
          <p className="eyebrow">The House</p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="display mt-8 max-w-5xl text-6xl md:text-[8rem]">
            A family <em className="italic font-light text-[var(--gold)]">of industry,</em><br />
            in service of itself.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1480px] px-6 pb-32 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={heritage} alt="Architectural detail" loading="lazy" width={1600} height={1200} className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow">Heritage</p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 font-serif text-3xl leading-snug md:text-4xl">
                The Dalmia name is woven through the fabric of modern Indian industry — known
                for the cement that built the country (Dalmia Bharat), and for enterprises in
                sugar and allied sectors that have endured generations.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">
                The Dalmia Family Office Trust was established in 2017 as the family's
                principal vehicle for stewarding private wealth — a quiet, deliberate
                counterpart to the operating businesses that bear the family's name.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-[var(--ivory)] border-y border-border">
        <div className="mx-auto max-w-[1480px] px-6 py-32 md:px-12 md:py-44">
          <Reveal>
            <p className="eyebrow">Chronology</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display mt-6 text-4xl md:text-6xl">A century, in brief.</h2>
          </Reveal>

          <ol className="mt-20 space-y-px">
            {[
              { y: "1939", t: "Origins", d: "The Dalmia Group establishes itself in cement and sugar — among the earliest industrial enterprises of independent India." },
              { y: "1979", t: "Generations", d: "The family business is restructured; new branches emerge across cement, refractories, and consumer industry." },
              { y: "2010", t: "Dalmia Bharat", d: "The cement business takes its modern form as one of India's principal building materials companies." },
              { y: "2017", t: "The Trust", d: "The Dalmia Family Office Trust is constituted in New Delhi to steward the family's private capital." },
              { y: "Today", t: "A quiet ledger", d: "Eight years on, the Trust deploys patient capital across four disciplines and a handful of carefully chosen partners." },
            ].map((e, i) => (
              <Reveal key={e.y} delay={i * 80}>
                <article className="grid grid-cols-12 items-baseline gap-6 border-b border-border py-8">
                  <span className="col-span-12 md:col-span-2 font-serif text-3xl text-[var(--gold)]">{e.y}</span>
                  <h3 className="col-span-12 md:col-span-3 font-serif text-2xl">{e.t}</h3>
                  <p className="col-span-12 md:col-span-7 text-sm leading-relaxed text-muted-foreground">{e.d}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* TRUSTEE */}
      <section className="mx-auto max-w-[1480px] px-6 py-32 md:px-12 md:py-44">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Trustee</p>
            <h2 className="display mt-6 text-4xl md:text-5xl">
              Mridu Hari <em className="italic font-light">Dalmia.</em>
            </h2>
          </Reveal>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="font-serif text-2xl leading-snug md:text-3xl">
                Trustee of the Dalmia Family Office Trust. A custodian of the family's interests
                across listed and private markets, and the principal point of conviction for all
                investment decisions made in the Trust's name.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-12 grid grid-cols-2 gap-10 border-t border-border pt-10">
                <div>
                  <p className="eyebrow">Office</p>
                  <p className="mt-3 font-serif text-lg">New Delhi</p>
                </div>
                <div>
                  <p className="eyebrow">Mandate</p>
                  <p className="mt-3 font-serif text-lg">Single Family</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <Link to="/contact" className="editorial-link mt-12">Request an introduction →</Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
