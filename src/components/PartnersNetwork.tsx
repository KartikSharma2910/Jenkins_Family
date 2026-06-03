import { Link } from "@tanstack/react-router";

export type Partner = {
  name: string;
  kind: string;
  geography: string;
  capability: string;
  status: "Strategic" | "Capital" | "Advisory" | "Operating";
  since: string;
};

const PARTNERS: Partner[] = [
  {
    name: "DJ Partners",
    kind: "Operating Partner",
    geography: "Mumbai · Bengaluru, India",
    capability: "Indian growth-equity sourcing, operating diligence and on-ground stewardship across consumer and industrial mid-market.",
    status: "Strategic",
    since: "MMXXV",
  },
  {
    name: "IC Combinator",
    kind: "Venture Association",
    geography: "Zürich · Singapore",
    capability: "Selective early-stage venture co-investment via the IC Combinator cohort programme; access to founder-led primary rounds.",
    status: "Capital",
    since: "MMXXV",
  },
  {
    name: "Helvetia Trust Counsel",
    kind: "Fiduciary",
    geography: "Zug, Switzerland",
    capability: "Swiss fiduciary architecture, generational trusts and limited-partnership structuring under FINMA-adjacent oversight.",
    status: "Advisory",
    since: "MMXXV",
  },
  {
    name: "Schwyz Cantonal Counsel",
    kind: "Legal Partner",
    geography: "Schwyz, Switzerland",
    capability: "Corporate, tax and cross-border counsel coordinated with the firm's commercial register filings in Altendorf.",
    status: "Advisory",
    since: "MMXXV",
  },
  {
    name: "Obersee Capital Bench",
    kind: "Co-Investor Syndicate",
    geography: "Lake Zürich, CH",
    capability: "Discreet single-family syndicate for selective real-asset and private-credit allocations alongside Jenkins mandates.",
    status: "Capital",
    since: "MMXXV",
  },
  {
    name: "Alpine Operating Group",
    kind: "Industrial Operator",
    geography: "Canton Schwyz, CH",
    capability: "Hands-on operating partner for Swiss real assets, hospitality and small-cap industrial holdings under stewardship.",
    status: "Operating",
    since: "MMXXV",
  },
];

const TONE: Record<Partner["status"], string> = {
  Strategic: "bg-brand text-brand-foreground",
  Capital: "bg-emerald-600 text-white",
  Advisory: "bg-slate-700 text-white",
  Operating: "bg-amber-600 text-white",
};

export function PartnersNetwork() {
  return (
    <section className="bg-stone-surface border-y border-border">
      <div className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5 space-y-6">
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]">(Network)</span>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-brand leading-[1.0]">
              A small bench of long partners.
            </h2>
          </div>
          <div className="md:col-span-7 md:pt-4 space-y-5">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Jenkins Family Office GmbH operates with a deliberately narrow partner network — chosen for conviction, not convenience. Each relationship is on-going, named, and audited annually.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We work alongside <span className="text-brand font-medium">DJ Partners (India)</span> for sourcing and operating diligence across the Indian mid-market, and maintain a venture association with <span className="text-brand font-medium">IC Combinator</span> for early-stage cohort access. Legal and fiduciary work is anchored in Schwyz and Zug.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {PARTNERS.map((p) => (
            <div key={p.name} className="bg-background p-8 group hover:bg-stone-surface/50 transition-colors">
              <div className="flex items-start justify-between mb-6">
                <span className={`px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.25em] ${TONE[p.status]}`}>
                  {p.status}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground tracking-[0.2em]">Since {p.since}</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-brand mb-2 leading-tight">
                {p.name}
              </h3>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-1">{p.kind}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand/70 mb-5">{p.geography}</div>
              <p className="text-sm text-foreground/80 leading-relaxed">{p.capability}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/contact" className="group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand">
            Inquire About Partnership
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand text-brand transition-all group-hover:bg-brand group-hover:text-brand-foreground">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
