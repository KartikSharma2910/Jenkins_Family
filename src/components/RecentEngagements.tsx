import { Link } from "@tanstack/react-router";

export type EngagementStatus = "Active" | "In Diligence" | "Stewardship" | "Realised" | "Closed";
export type Confidentiality = "Public Notice" | "Client Confidential" | "Strictly Private" | "Under NDA";

export type Engagement = {
  img: string;
  code: string;
  title: string;
  region: string;
  sector: string;
  vintage: string;
  mandate: string;
  status: EngagementStatus;
  confidentiality: Confidentiality;
  note?: string;
};

type Props = {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaTo?: string;
  engagements: Engagement[];
};

const STATUS_TONE: Record<EngagementStatus, string> = {
  Active: "bg-emerald-500/10 text-emerald-700 border-emerald-600/20",
  "In Diligence": "bg-amber-500/10 text-amber-700 border-amber-600/20",
  Stewardship: "bg-brand/10 text-brand border-brand/20",
  Realised: "bg-slate-500/10 text-slate-700 border-slate-600/20",
  Closed: "bg-stone-500/10 text-stone-700 border-stone-600/20",
};

function CircleArrowDark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand text-brand transition-all group-hover:bg-brand group-hover:text-brand-foreground">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </svg>
    </span>
  );
}

export function RecentEngagements({
  eyebrow = "(Recent Engagements)",
  heading = "Recent Engagements",
  subheading,
  ctaLabel = "See All Disciplines",
  ctaTo = "/investments",
  engagements,
}: Props) {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
      <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
        <div className="space-y-4 max-w-2xl">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]">{eyebrow}</span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-brand">
            {heading}
          </h2>
          {subheading && (
            <p className="text-muted-foreground leading-relaxed">{subheading}</p>
          )}
        </div>
        {ctaTo && (
          <Link to={ctaTo} className="group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand">
            {ctaLabel} <CircleArrowDark />
          </Link>
        )}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {engagements.map((e) => (
          <article key={e.code} className="group cursor-pointer">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-surface mb-5">
              <img
                src={e.img}
                alt={e.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
              />
              <span className={`absolute top-3 left-3 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] backdrop-blur-sm bg-background/80 ${STATUS_TONE[e.status]}`}>
                {e.status}
              </span>
              <span className="absolute top-3 right-3 border border-border bg-background/85 backdrop-blur-sm px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                {e.confidentiality}
              </span>
              <span className="absolute bottom-3 left-3 font-mono text-[9px] tracking-[0.25em] text-background bg-brand/90 px-2 py-1">
                {e.code}
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">
              <span>{e.vintage}</span>
              <span className="opacity-40">·</span>
              <span>{e.sector}</span>
            </div>
            <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-brand leading-tight">{e.title}</h3>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-2">{e.region}</p>
            <p className="text-sm text-foreground/80 mt-3 leading-snug">{e.mandate}</p>
            {e.note && (
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand/70 mt-3 border-t border-border pt-3">{e.note}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
