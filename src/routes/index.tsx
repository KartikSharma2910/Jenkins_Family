import { createFileRoute, Link } from "@tanstack/react-router";
import architectureImg from "@/assets/architecture.jpg";
import watchImg from "@/assets/watch.jpg";
import lakeImg from "@/assets/lake-zurich.jpg";
import officeImg from "@/assets/office-interior.jpg";
import alpsImg from "@/assets/alps.jpg";
import { HeroCarousel } from "@/components/HeroCarousel";
import { Marquee } from "@/components/Marquee";
import { PrinciplesCarousel } from "@/components/PrinciplesCarousel";
import { TestimonyCarousel } from "@/components/TestimonyCarousel";
import { RecentEngagements, type Engagement } from "@/components/RecentEngagements";
import { PartnersNetwork } from "@/components/PartnersNetwork";
import { PortfolioBreakdown } from "@/components/PortfolioBreakdown";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jenkins Family Office GmbH — A Private Swiss Family Office" },
      { name: "description", content: "Jenkins Family Office GmbH — a private Swiss family office in Altendorf, Schwyz. Patient capital, multi-generational stewardship, and the disciplined acquisition, management, and disposal of domestic and foreign assets." },
      { property: "og:title", content: "Jenkins Family Office GmbH" },
      { property: "og:description", content: "Patient capital. Multi-generational stewardship. A private Swiss family office in Altendorf." },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { pre: "Est.", v: "2025", k: "Year of Foundation" },
  { pre: "CHF", v: "Multi-Asset", k: "Mandate Across Classes" },
  { pre: "", v: "8852", k: "Altendorf, Schwyz" },
  { pre: "", v: "GmbH", k: "Swiss Limited Liability" },
  { pre: "Horizon", v: "∞", k: "Generational" },
];

const ENGAGEMENTS: Engagement[] = [
  {
    img: alpsImg,
    code: "JFO-2025-001",
    title: "Alpine Holdings",
    region: "Canton Schwyz, CH",
    sector: "Real Assets",
    vintage: "MMXXV",
    mandate: "Long-duration stewardship of an alpine land portfolio with adjacent hospitality cashflow.",
    status: "Stewardship",
    confidentiality: "Strictly Private",
    note: "Held via Swiss limited partnership",
  },
  {
    img: lakeImg,
    code: "JFO-2025-002",
    title: "Obersee Venture",
    region: "Lake Zürich, CH",
    sector: "Operating Business",
    vintage: "MMXXV",
    mandate: "Co-investment into a founder-led DACH operating business with regional consolidation thesis.",
    status: "Active",
    confidentiality: "Under NDA",
    note: "Co-led with Obersee Capital Bench",
  },
  {
    img: officeImg,
    code: "JFO-2025-003",
    title: "Mumbai Mid-Market",
    region: "Mumbai, IN",
    sector: "Growth Equity",
    vintage: "MMXXV",
    mandate: "Indian consumer-industrial growth allocation sourced and operated alongside DJ Partners.",
    status: "In Diligence",
    confidentiality: "Client Confidential",
    note: "Sourced via DJ Partners (India)",
  },
  {
    img: architectureImg,
    code: "JFO-2025-004",
    title: "Cantonal Estate",
    region: "Altendorf, SZ",
    sector: "Family Estate",
    vintage: "MMXXV",
    mandate: "Multi-generational transition of a Swiss family estate into a coherent fiduciary architecture.",
    status: "Active",
    confidentiality: "Strictly Private",
    note: "Helvetia Trust Counsel — fiduciary",
  },
  {
    img: officeImg,
    code: "JFO-2025-005",
    title: "IC Cohort I",
    region: "Zürich · Singapore",
    sector: "Venture",
    vintage: "MMXXV",
    mandate: "Selective primary participation in IC Combinator cohort companies across applied AI and fintech.",
    status: "Active",
    confidentiality: "Public Notice",
    note: "IC Combinator — venture association",
  },
  {
    img: lakeImg,
    code: "JFO-2025-006",
    title: "Helvetia Credit Sleeve",
    region: "Zug, CH",
    sector: "Private Credit",
    vintage: "MMXXV",
    mandate: "Senior secured private-credit sleeve constructed for capital preservation and CHF yield.",
    status: "Stewardship",
    confidentiality: "Client Confidential",
  },
  {
    img: alpsImg,
    code: "JFO-2025-007",
    title: "Schwyz Industrial",
    region: "Canton Schwyz, CH",
    sector: "Industrial",
    vintage: "MMXXV",
    mandate: "Operating-partner-led acquisition of a precision components small-cap, integrated under Alpine Operating Group.",
    status: "In Diligence",
    confidentiality: "Under NDA",
  },
  {
    img: architectureImg,
    code: "JFO-2025-008",
    title: "Strategic Reserve",
    region: "Multi-currency",
    sector: "Reserves",
    vintage: "MMXXV",
    mandate: "Liquid reserve programme across CHF, USD and physical gold to preserve generational optionality.",
    status: "Active",
    confidentiality: "Client Confidential",
  },
];

const NEWS = [
  { date: "13 Nov 2025", img: officeImg, title: "Jenkins Family Office GmbH registered in Altendorf, Canton of Schwyz." },
  { date: "22 Nov 2025", img: architectureImg, title: "First advisory mandate signed under the firm's confidentiality protocol." },
  { date: "05 Dec 2025", img: lakeImg, title: "Operating doctrine published to engaged clients — patient capital reaffirmed." },
];

function CircleArrowDark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand text-brand transition-all group-hover:bg-brand group-hover:text-brand-foreground">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </svg>
    </span>
  );
}

function HomePage() {
  return (
    <>
      <HeroCarousel />

      {/* WALTON-style large stats band */}
      <section className="bg-brand text-brand-foreground">
        <div className="max-w-[1400px] mx-auto px-6 py-20 md:py-28">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-6 divide-y md:divide-y-0 md:divide-x divide-brand-foreground/20">
            {STATS.map((s, idx) => (
              <div key={s.k} className={`text-center px-4 ${idx === 0 ? "pt-0" : "pt-12 md:pt-0"}`}>
                {s.pre && <div className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-70 mb-3">{s.pre}</div>}
                <div className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-none">{s.v}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-80 mt-4">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* Walton-style "REAL ESTATE BEGINS WITH LAND" → Jenkins equivalent */}
      <section className="max-w-[1400px] mx-auto px-6 py-32 md:py-48 text-center">
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-[-0.01em] leading-[0.95] text-brand">
          Wealth begins with vision.
        </h2>
        <h3 className="mt-6 font-display text-3xl md:text-5xl lg:text-6xl font-light uppercase tracking-[-0.005em] text-brand/60">
          And we steward vision.
        </h3>
        <div className="mt-14 max-w-3xl mx-auto space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed">
            For the modern family, capital is no longer the binding constraint — conviction is. Jenkins Family Office GmbH was founded in November 2025 to translate the conviction of a single family into structures that can outlive the people who built them.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our charter — registered in Altendorf, Canton of Schwyz — extends to the acquisition, management and disposal of all categories of assets, both domestic and foreign. Our work is private by design, conservative by temperament, ambitious in horizon.
          </p>
        </div>
        <div className="mt-12">
          <Link to="/about" className="group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand">
            Our Story
            <CircleArrowDark />
          </Link>
        </div>
      </section>

      {/* OUR BUSINESS — two-column (Walton style) */}
      <section className="bg-stone-surface border-y border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
          <div className="text-center mb-20">
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]">(Our Business)</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-brand">
              Two charters. One coherent estate.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
            <div className="bg-background p-10 md:p-14 group">
              <div className="aspect-[16/9] overflow-hidden mb-10">
                <img src={architectureImg} alt="Asset advisory" loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand mb-4">Asset Advisory</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-[55ch]">
                We source, structure and steward holdings across operating businesses, real assets, public markets and private credit. Each engagement is bespoke; allocations are calibrated per family, not per product.
              </p>
              <Link to="/investments" className="group/cta inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand">
                Learn More <CircleArrowDark />
              </Link>
            </div>
            <div className="bg-background p-10 md:p-14 group">
              <div className="aspect-[16/9] overflow-hidden mb-10">
                <img src={officeImg} alt="Family office" loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand mb-4">Family Office</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-[55ch]">
                We provide consolidated reporting, governance, fiduciary architecture and the careful integration of new ideas into a coherent multi-generational estate — under the rigour of Swiss limited liability law.
              </p>
              <Link to="/vision" className="group/cta inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand">
                Learn More <CircleArrowDark />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RecentEngagements
        eyebrow="(Recent Engagements)"
        heading="Recent Engagements"
        subheading="A redacted selection of live and recently stewarded mandates. Codes are internal references; named principals are disclosed only under executed mutual non-disclosure."
        engagements={ENGAGEMENTS}
      />

      <PortfolioBreakdown />

      <PartnersNetwork />

      <PrinciplesCarousel />

      {/* Map / Reach band (Walton "35 metros" equivalent) */}
      <section className="bg-foreground text-background">
        <div className="max-w-[1400px] mx-auto px-6 py-24 md:py-32 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img src={alpsImg} alt="" loading="lazy" className="w-full h-[420px] object-cover grayscale brightness-75" />
          </div>
          <div className="md:col-span-7 space-y-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-background/60">(Reach)</span>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight leading-[1.0] text-balance">
              Swiss-domiciled.<br />Mandated across continents.
            </h2>
            <p className="text-background/70 leading-relaxed max-w-[55ch] text-lg">
              From a single Altendorf office, we advise on assets across Europe, North America and Asia. Our reach is wide; our roster is intentionally narrow. We accept a small number of mandates each year.
            </p>
            <Link to="/contact" className="group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background">
              <span className="border-b border-background/40 pb-1">Discuss a Mandate</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-brand transition-transform group-hover:translate-x-1">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5"/></svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent News */}
      <section className="max-w-[1400px] mx-auto px-6 py-24 md:py-32">
        <h2 className="font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-brand mb-14">
          Recent Notices
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {NEWS.map((n) => (
            <article key={n.title} className="group">
              <div className="aspect-[3/2] overflow-hidden bg-stone-surface mb-6">
                <img src={n.img} alt="" loading="lazy" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{n.date}</span>
              <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-brand leading-snug group-hover:text-accent transition-colors">
                {n.title}
              </h3>
              <Link to="/about" className="mt-5 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-brand">
                Read More <span className="text-base">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <TestimonyCarousel />

      {/* Watch / Craft */}
      <section className="max-w-[1400px] mx-auto px-6 py-32 grid md:grid-cols-12 gap-16 items-center">
        <div className="md:col-span-5 space-y-8">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]">(Craft Notes)</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold uppercase tracking-tight leading-[1.05] text-brand">
            A Swiss instrument is judged by what you do not see.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The same is true of a family office. Behind every clean report sits months of structuring; behind every quiet quarter, a year of preparation. We measure ourselves by what does not break.
          </p>
        </div>
        <div className="md:col-span-7">
          <img src={watchImg} alt="Swiss mechanical movement" width={1600} height={1200} loading="lazy" className="w-full h-[420px] md:h-[560px] object-cover" />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand text-brand-foreground py-32">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-12">
          <span className="font-mono text-[11px] opacity-70 uppercase tracking-[0.3em]">(Begin)</span>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase tracking-tight leading-[0.95] text-balance">
            If your family is ready to think in decades, we are ready to listen.
          </h2>
          <p className="text-lg opacity-80 max-w-[55ch] mx-auto">
            Introductions are accepted by referral. Conversations are held in confidence. No proposal is binding until both sides feel the alignment is real.
          </p>
          <div className="flex flex-wrap gap-6 justify-center pt-6">
            <Link to="/contact" className="group inline-flex items-center gap-4 bg-background text-brand px-8 py-5 font-mono text-[11px] uppercase tracking-[0.25em]">
              Request Introduction
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-brand-foreground transition-transform group-hover:translate-x-1">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5"/></svg>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
