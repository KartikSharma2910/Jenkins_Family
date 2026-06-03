const ALLOCATIONS = [
  { code: "01", name: "Operating Businesses", weight: 28, note: "Family-aligned mid-market businesses, India & DACH region.", color: "bg-brand" },
  { code: "02", name: "Real Assets", weight: 22, note: "Swiss real estate, alpine land, infrastructure-adjacent holdings.", color: "bg-emerald-700" },
  { code: "03", name: "Private Credit", weight: 14, note: "Senior secured & structured credit across EUR/USD/INR.", color: "bg-amber-600" },
  { code: "04", name: "Public Markets", weight: 18, note: "Concentrated quality equities, sovereign duration, defensive cash.", color: "bg-slate-700" },
  { code: "05", name: "Venture & Growth", weight: 10, note: "Selective early-stage via IC Combinator cohort association.", color: "bg-indigo-700" },
  { code: "06", name: "Strategic Reserve", weight: 8, note: "Liquid reserve held in CHF, USD and gold for optionality.", color: "bg-stone-700" },
];

export function PortfolioBreakdown() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
      <div className="grid md:grid-cols-12 gap-12 mb-14">
        <div className="md:col-span-5 space-y-6">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]">(Portfolio Architecture)</span>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-brand leading-[1.0]">
            Six sleeves. One temperament.
          </h2>
        </div>
        <div className="md:col-span-7 md:pt-4">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Allocations are indicative, multi-currency, and re-underwritten annually. The mandate is held in CHF; exposure is built where conviction is strongest — chiefly Swiss real assets, Indian operating businesses sourced with DJ Partners, and selective early-stage venture via IC Combinator.
          </p>
        </div>
      </div>

      {/* Composite weight bar */}
      <div className="border border-border bg-background">
        <div className="flex h-3 w-full">
          {ALLOCATIONS.map((a) => (
            <div key={a.code} className={`${a.color}`} style={{ width: `${a.weight}%` }} title={`${a.name} — ${a.weight}%`} />
          ))}
        </div>
        <div className="divide-y divide-border">
          {ALLOCATIONS.map((a) => (
            <div key={a.code} className="grid grid-cols-12 items-center gap-6 px-6 py-6 hover:bg-stone-surface/40 transition-colors">
              <div className="col-span-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">{a.code}</div>
              <div className="col-span-4">
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${a.color}`} />
                  <span className="font-display text-lg font-extrabold uppercase tracking-tight text-brand">{a.name}</span>
                </div>
              </div>
              <div className="col-span-5 text-sm text-foreground/75 leading-snug">{a.note}</div>
              <div className="col-span-2 text-right font-mono text-2xl font-bold text-brand tracking-tight">{a.weight}%</div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        Indicative ranges. Subject to mandate, vintage and discretion of the principals. Not an offer or solicitation.
      </p>
    </section>
  );
}
