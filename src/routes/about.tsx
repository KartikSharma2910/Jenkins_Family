import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Jenkins Family Office GmbH" },
      { name: "description", content: "Founded November 2025 in Altendorf, Canton of Schwyz. A Swiss limited liability company providing private asset advisory." },
      { property: "og:title", content: "About — Jenkins Family Office" },
      { property: "og:description", content: "A Swiss GmbH founded in 2025, headquartered in Altendorf, Canton of Schwyz." },
    ],
  }),
  component: AboutPage,
});

const facts: Array<[string, string]> = [
  ["Legal Form", "Gesellschaft mit beschränkter Haftung (GmbH)"],
  ["Founded", "13 November 2025"],
  ["Jurisdiction", "Canton of Schwyz, Switzerland"],
  ["Registered Office", "Brügglistrasse 2, 8852 Altendorf"],
  ["Mandate", "Private family asset advisory"],
  ["Licensing", "Excludes activities requiring FINMA license"],
];

function AboutPage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 animate-fade-up">
        <div className="max-w-[850px] space-y-10">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]">
            (About the Firm)
          </span>
          <h1 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.0] text-balance">
            A new Swiss firm with an old Swiss temperament.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty max-w-[60ch]">
            Established in late 2025, Jenkins Family Office GmbH was formed to serve a single purpose: the careful stewardship of family capital across generations and geographies.
          </p>
        </div>
      </section>

      <section className="bg-stone-surface py-24 md:py-32 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24">
          <div className="space-y-6">
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]">
              (Profile)
            </span>
            <p className="text-lg leading-relaxed">
              Jenkins Family Office GmbH operates under the rigorous standards of Swiss limited liability company law. The firm provides advisory and ancillary services related to the acquisition, management, and disposal of all categories of assets — domestic and foreign.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Based in Altendorf, the firm serves as a private vehicle for the oversight of multi-asset family holdings, bridging traditional wealth preservation with modern institutional agility.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The Swiss commercial register records our establishment on 13 November 2025. We are, by design, at the beginning of a long arc — and we measure ourselves accordingly.
            </p>
          </div>
          <div className="border-l border-border pl-8 md:pl-12 flex flex-col justify-center space-y-10">
            <div>
              <div className="text-5xl md:text-6xl font-display font-extrabold tracking-tighter">2025</div>
              <div className="font-mono text-[10px] uppercase text-muted-foreground tracking-widest mt-2">Founding Year</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-display font-extrabold tracking-tighter">Altendorf</div>
              <div className="font-mono text-[10px] uppercase text-muted-foreground tracking-widest mt-2">Jurisdiction: SZ, CH</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-display font-extrabold tracking-tighter">GmbH</div>
              <div className="font-mono text-[10px] uppercase text-muted-foreground tracking-widest mt-2">Legal Structure</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-32">
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-12">
          (Registry Facts)
        </span>
        <dl className="divide-y divide-border border-y border-border">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6">
              <dt className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {k}
              </dt>
              <dd className="md:col-span-8 text-lg">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
