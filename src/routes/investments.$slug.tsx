import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getCaseBySlug, PORTFOLIO, type PortfolioCase } from "@/lib/portfolio";

export const Route = createFileRoute("/investments/$slug")({
  loader: ({ params }) => {
    const c = getCaseBySlug(params.slug);
    if (!c) throw notFound();
    return { case: c };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.case.title} — Investment Case · Jenkins Family Office` },
          { name: "description", content: loaderData.case.tagline },
          { property: "og:title", content: `${loaderData.case.title} — Jenkins Family Office` },
          { property: "og:description", content: loaderData.case.tagline },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <section className="max-w-4xl mx-auto px-6 py-32 text-center">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">(404)</div>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-brand">Case not found.</h1>
      <Link to="/investments" className="mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.25em] text-brand underline">
        Back to Investment Focus →
      </Link>
    </section>
  ),
  errorComponent: ({ error, reset }) => (
    <section className="max-w-4xl mx-auto px-6 py-32 text-center">
      <h1 className="font-display text-3xl font-bold text-destructive">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      <button onClick={reset} className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] underline">Retry</button>
    </section>
  ),
  component: CasePage,
});

const STATUS_TONE: Record<string, string> = {
  Active: "bg-emerald-600 text-white",
  Stewarded: "bg-brand text-brand-foreground",
  Pipeline: "bg-amber-600 text-white",
  Realised: "bg-slate-600 text-white",
};

function CasePage() {
  const { case: c } = Route.useLoaderData() as { case: PortfolioCase };
  return (
    <>
      {/* Hero */}
      <section className="bg-foreground text-background border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 pt-24 pb-28">
          <Link to="/investments" className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/60 hover:text-background">
            ← Investment Focus
          </Link>
          <div className="mt-10 grid md:grid-cols-12 gap-12">
            <div className="md:col-span-8 space-y-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.35em] text-background/60">
                (Sleeve · {c.code}) · {c.sector}
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95]">
                {c.title}.
              </h1>
              <p className="text-xl md:text-2xl font-display font-light text-background/80 leading-snug max-w-[40ch]">
                {c.tagline}
              </p>
            </div>
            <div className="md:col-span-4 md:pt-4 grid grid-cols-2 md:grid-cols-1 gap-6 self-end">
              <Meta k="Geography" v={c.geography} />
              <Meta k="Target weight" v={c.weightTarget} />
              <Meta k="Horizon" v={c.horizon} />
              <Meta k="Risk posture" v={c.riskPosture} />
            </div>
          </div>
        </div>
      </section>

      {/* Thesis */}
      <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-32 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">(Thesis)</span>
        </div>
        <div className="md:col-span-8 space-y-8">
          <p className="text-2xl md:text-3xl font-display font-bold tracking-tight leading-[1.2] text-balance">
            {c.thesis}
          </p>
          <ul className="space-y-4 border-t border-border pt-6">
            {c.rationale.map((r, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-6 items-baseline">
                <span className="font-mono text-[10px] text-muted-foreground tracking-widest">0{i + 1}</span>
                <span className="text-foreground/85 leading-relaxed">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Holdings */}
      <section className="bg-stone-surface border-y border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-24 md:py-28">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">(Representative Holdings)</span>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-extrabold tracking-tight text-brand">
                Named, governed, on the record.
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Disclosed under engagement · indicative
            </span>
          </div>
          <div className="border border-border bg-background">
            <div className="hidden md:grid grid-cols-12 gap-6 px-6 py-4 border-b border-border font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <div className="col-span-4">Holding</div>
              <div className="col-span-2">Geography</div>
              <div className="col-span-2">Stake</div>
              <div className="col-span-1">Vintage</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-2">Note</div>
            </div>
            <div className="divide-y divide-border">
              {c.holdings.map((h) => (
                <div key={h.name} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-5 hover:bg-stone-surface/40 transition-colors">
                  <div className="md:col-span-4 font-display text-lg font-extrabold tracking-tight text-brand">{h.name}</div>
                  <div className="md:col-span-2 text-sm text-foreground/75">{h.geography}</div>
                  <div className="md:col-span-2 text-sm text-foreground/75">{h.stake ?? "—"}</div>
                  <div className="md:col-span-1 font-mono text-[11px] text-muted-foreground">{h.vintage}</div>
                  <div className="md:col-span-1">
                    <span className={`px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] ${STATUS_TONE[h.status]}`}>{h.status}</span>
                  </div>
                  <div className="md:col-span-2 text-xs text-foreground/70 leading-relaxed">{h.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-28 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">(Partners on this sleeve)</span>
        </div>
        <div className="md:col-span-8 grid sm:grid-cols-2 gap-px bg-border border border-border">
          {c.partners.map((p) => (
            <div key={p} className="bg-background p-6">
              <div className="font-display text-xl font-extrabold tracking-tight text-brand">{p}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-foreground text-background py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 mb-12">
            <div className="md:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-background/60">(Timeline)</span>
            </div>
            <div className="md:col-span-8">
              <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.05]">
                A long arc, marked by quiet milestones.
              </h2>
            </div>
          </div>
          <ol className="border-t border-background/15">
            {c.timeline.map((m) => (
              <li key={m.year + m.event} className="grid md:grid-cols-12 gap-6 py-8 border-b border-background/15">
                <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.25em] text-background/60">{m.year}</div>
                <div className="md:col-span-9 text-lg text-background/90 leading-relaxed">{m.event}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Other cases */}
      <section className="max-w-[1400px] mx-auto px-6 py-24">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8">(Other Sleeves)</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
          {PORTFOLIO.filter((p) => p.slug !== c.slug).map((p) => (
            <Link
              key={p.slug}
              to="/investments/$slug"
              params={{ slug: p.slug }}
              className="group bg-background p-6 hover:bg-stone-surface/40 transition-colors"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl font-extrabold tracking-tighter text-brand">{p.code}.</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground group-hover:text-brand">→</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{p.tagline}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-background/15 pt-3">
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-background/60">{k}</div>
      <div className="mt-1 font-display text-base font-bold tracking-tight">{v}</div>
    </div>
  );
}
