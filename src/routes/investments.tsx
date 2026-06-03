import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import alpsImg from "@/assets/alps.jpg";
import { PORTFOLIO } from "@/lib/portfolio";

const SECTOR_LINKS = PORTFOLIO.map((p, i) => ({
  code: String.fromCharCode(65 + i),
  slug: p.slug,
  t: p.title,
  d: p.tagline,
}));

export const Route = createFileRoute("/investments")({
  head: () => ({
    meta: [
      { title: "Investment Focus — Jenkins Family Office GmbH" },
      { name: "description", content: "Strategic asset advisory for domestic and foreign portfolios: acquisition, management, and disposal of all categories of assets under Swiss jurisdiction." },
      { property: "og:title", content: "Investment Focus — Jenkins Family Office" },
      { property: "og:description", content: "Acquisition, management, and disposal advisory across domestic and foreign assets." },
    ],
  }),
  component: InvestmentsPage,
});

const SECTORS = [
  { code: "A", t: "Operating Businesses", d: "Founder-led companies with durable economics, where we partner over decades rather than fund cycles. Direct ownership; engaged, never intrusive." },
  { code: "B", t: "Real Assets", d: "Land, buildings, and productive infrastructure — held for cash flow, indexed protection, and the discipline of physical scarcity." },
  { code: "C", t: "Public Markets", d: "Concentrated, research-driven exposures to listed equity and credit. Index when appropriate; conviction when it pays." },
  { code: "D", t: "Private Credit", d: "Senior, secured, and structured lending to businesses we know — patient capital priced for the relationship, not the cycle." },
  { code: "E", t: "Strategic Reserves", d: "Cash, gold, and short-duration sovereign instruments — held not to optimise, but to remain free to act when others cannot." },
  { code: "F", t: "Special Situations", d: "Family transitions, succession events, and bespoke structurings where capital alone is not the binding constraint." },
];

const SECTOR_TABS = [
  {
    id: "acquisition",
    title: "Acquisition Advisory",
    body: "From the first introduction to closing, we run a complete and quiet acquisition process — sourcing, financial diligence, legal architecture, tax structuring, and the negotiation of governance rights. We do not act unless the structure is sound on the day of signing and ten years thereafter.",
    bullets: ["Origination & qualification", "Commercial & financial diligence", "Holding-structure design", "Negotiation & execution"],
  },
  {
    id: "management",
    title: "Asset Management",
    body: "Once held, an asset is governed — not merely tracked. We provide consolidated reporting across all entities, define risk attribution by asset class and jurisdiction, and convene a periodic family review where decisions are made in writing and on the record.",
    bullets: ["Consolidated multi-jurisdiction reporting", "Risk & exposure attribution", "Governance & board representation", "Quarterly family review cadence"],
  },
  {
    id: "disposal",
    title: "Disposal & Transition",
    body: "Every disposition is engineered before it is needed: tax-efficient structuring, succession-aware transfers, and discreet execution. The same precision that brought the asset in carries it out — to a buyer, a successor, or a foundation.",
    bullets: ["Pre-exit structuring", "Succession & gifting design", "Discrete buyer engagement", "Post-transaction reinvestment"],
  },
];

function InvestmentsPage() {
  const [tab, setTab] = useState(SECTOR_TABS[0].id);
  const active = SECTOR_TABS.find((t) => t.id === tab)!;
  return (
    <>
      {/* Hero */}
      <section className="relative h-[78vh] min-h-[540px] w-full overflow-hidden bg-foreground">
        <img src={alpsImg} alt="" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover opacity-55 animate-slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-foreground/30" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-20 md:pb-32 w-full text-background">
            <span className="font-mono text-[11px] text-background/80 uppercase tracking-[0.4em] block mb-8 animate-fade-up">
              (Investment Focus)
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-[0.95] text-balance max-w-[22ch] animate-fade-up text-shadow-hero">
              Six categories of capital. One coherent estate.
            </h1>
          </div>
        </div>
      </section>

      {/* Lead */}
      <section className="max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]">
            (Mandate)
          </span>
        </div>
        <div className="md:col-span-8 space-y-8">
          <p className="text-2xl md:text-3xl font-display font-bold tracking-tight leading-[1.2] text-balance">
            Our mandate spans the full lifecycle of an asset — from discovery and acquisition through stewardship and eventual transition.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-[60ch]">
            Allocations are calibrated per family. There is no model portfolio, no marketed strategy. There is a doctrine, a structure, and the patience to follow both.
          </p>
        </div>
      </section>

      {/* Sector grid */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-10">
          (Asset Universe)
        </span>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {SECTOR_LINKS.map((s) => (
            <Link
              key={s.code}
              to="/investments/$slug"
              params={{ slug: s.slug }}
              className="bg-background p-8 min-h-[260px] flex flex-col justify-between hover:bg-stone-surface transition-colors duration-500 group"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl font-extrabold tracking-tighter text-brand">{s.code}.</span>
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest group-hover:text-brand">View Case →</span>
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight mb-3">{s.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-stone-surface py-32 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-5">
              <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-6">
                (Service Disciplines)
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-[1.05]">
                Three disciplines, executed end to end.
              </h2>
            </div>
            <div className="md:col-span-7 flex md:justify-end items-end gap-px bg-border self-end">
              {SECTOR_TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-6 py-4 font-mono text-[11px] uppercase tracking-[0.2em] transition ${
                    tab === t.id ? "bg-foreground text-background" : "bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.title}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-12 gap-12 border-t border-border pt-12">
            <div className="md:col-span-7 space-y-6">
              <h3 key={active.title} className="text-3xl md:text-4xl font-display font-bold tracking-tight animate-fade-up">
                {active.title}
              </h3>
              <p key={active.body} className="text-lg text-muted-foreground leading-relaxed max-w-[60ch] animate-fade-up">
                {active.body}
              </p>
            </div>
            <ul className="md:col-span-5 space-y-px bg-border border border-border self-start">
              {active.bullets.map((b) => (
                <li key={b} className="bg-background px-6 py-4 flex items-center gap-4">
                  <span className="font-mono text-[10px] text-muted-foreground tracking-widest">→</span>
                  <span className="text-sm">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Allocation framework */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-3">
              (Allocation Framework)
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight max-w-[40ch]">
              Allocations are calibrated per mandate; no two families are alike.
            </h2>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            Specifics disclosed under engagement.
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-px bg-border border border-border">
          {SECTORS.map((p) => (
            <div key={p.code} className="bg-background p-6 min-h-[140px] flex flex-col justify-between">
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">{p.t}</span>
              <span className="font-display text-3xl font-extrabold tracking-tighter">—</span>
            </div>
          ))}
        </div>
      </section>

      {/* Regulatory + CTA */}
      <section className="bg-foreground text-background py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7 space-y-8">
            <span className="font-mono text-[11px] text-background/60 uppercase tracking-[0.3em] block">
              (Regulatory Notice)
            </span>
            <p className="text-lg leading-relaxed max-w-3xl text-background/80">
              Jenkins Family Office GmbH provides advisory and ancillary services in connection with private family wealth. The firm expressly excludes activities requiring a license under Swiss financial market legislation, including those reserved to entities supervised by FINMA.
            </p>
          </div>
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-[1.05]">
              Begin under NDA.
            </h3>
            <Link to="/contact" className="inline-flex items-center gap-3 bg-background text-foreground px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em]">
              Request Introduction →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
