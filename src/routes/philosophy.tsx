import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import philosophy from "@/assets/philosophy.jpg";

export const Route = createFileRoute("/philosophy")({
  head: () => ({
    meta: [
      { title: "Philosophy — Dalmia Family Office Trust" },
      { name: "description", content: "Long-duration capital, patient ownership, and a disciplined approach across listed equity, private equity, structured debt and real estate." },
      { property: "og:title", content: "Philosophy — Dalmia Family Office Trust" },
      { property: "og:description", content: "We measure in decades, not in quarters." },
    ],
    links: [{ rel: "canonical", href: "/philosophy" }],
  }),
  component: PhilosophyPage,
});

function PhilosophyPage() {
  return (
    <>
      <section className="mx-auto max-w-[1480px] px-6 pb-24 pt-44 md:px-12 md:pt-56">
        <Reveal><p className="eyebrow">Philosophy</p></Reveal>
        <Reveal delay={100}>
          <h1 className="display mt-8 max-w-5xl text-6xl md:text-[8rem]">
            Patience, as a <em className="italic font-light text-[var(--gold)]">competitive advantage.</em>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-12 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            We were not assembled to chase the market. We were assembled to outlast it. Our
            principles are few, deliberate, and held in common across every position we own.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1480px] px-6 pb-32 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden">
              <img src={philosophy} alt="Brass scales on marble" loading="lazy" width={1280} height={1600} className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <div className="md:col-span-7">
            <ol className="space-y-px">
              {[
                { n: "I", t: "Conviction over consensus", d: "We invest only where we have an informed, independent view. We are content to be the only ones at the table." },
                { n: "II", t: "Duration as edge", d: "Our holding period is, where possible, indefinite. Compounding does its quiet work when left undisturbed." },
                { n: "III", t: "Alignment, never optionality", d: "We back operators who own what they build. Our capital follows skin, not slides." },
                { n: "IV", t: "Margin of safety", d: "Price discipline is non-negotiable. We would rather miss an opportunity than overpay for one." },
                { n: "V", t: "Discretion", d: "We do not seek the press. The Trust speaks through its partners and its portfolio." },
              ].map((p, i) => (
                <Reveal key={p.n} delay={i * 80}>
                  <article className="grid grid-cols-12 items-baseline gap-6 border-b border-border py-10">
                    <span className="col-span-2 font-serif text-2xl text-[var(--gold)]">{p.n}</span>
                    <h3 className="col-span-10 font-serif text-2xl md:text-3xl">{p.t}</h3>
                    <p className="col-span-12 md:col-start-3 md:col-span-9 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                  </article>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] py-32 text-[var(--ivory)] md:py-44">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-12">
          <Reveal>
            <p className="eyebrow text-[var(--gold)]">Quietly held</p>
          </Reveal>
          <Reveal delay={120}>
            <blockquote className="display mt-8 text-4xl italic font-light md:text-6xl">
              "The market is a mechanism for transferring wealth from the impatient
              <span className="text-[var(--gold)]"> to the patient."</span>
            </blockquote>
          </Reveal>
          <Reveal delay={240}>
            <Link to="/portfolio" className="editorial-link mt-16 text-[var(--ivory)]">
              See where it leads →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
