export type Holding = {
  name: string;
  geography: string;
  stake?: string;
  vintage: string;
  status: "Active" | "Stewarded" | "Pipeline" | "Realised";
  note: string;
};

export type Milestone = { year: string; event: string };

export type PortfolioCase = {
  slug: string;
  code: string;
  sector: string;
  title: string;
  tagline: string;
  thesis: string;
  rationale: string[];
  partners: string[];
  geography: string;
  weightTarget: string;
  horizon: string;
  riskPosture: string;
  holdings: Holding[];
  timeline: Milestone[];
};

export const PORTFOLIO: PortfolioCase[] = [
  {
    slug: "operating-businesses",
    code: "01",
    sector: "Operating Businesses",
    title: "Operating Businesses",
    tagline: "Founder-led companies, held over decades — not fund cycles.",
    thesis:
      "Concentrated direct ownership in cash-generative, mid-market businesses where governance and patience compound faster than capital.",
    rationale: [
      "Permanent capital structure removes the exit clock that distorts founder behaviour.",
      "Sourcing through DJ Partners in India and operator networks in the DACH region produces proprietary, off-market flow.",
      "Governance bench installed at acquisition; quarterly written reviews against a ten-year operating plan.",
    ],
    partners: ["DJ Partners (India)", "Alpine Operating Group", "Obersee Capital Bench"],
    geography: "Switzerland · Germany · India",
    weightTarget: "28% (indicative)",
    horizon: "10–25 years",
    riskPosture: "Concentrated, governance-led",
    holdings: [
      { name: "Project Meridian", geography: "Mumbai, IN", stake: "Significant minority", vintage: "MMXXV", status: "Active", note: "Consumer health mid-market platform sourced with DJ Partners; founder rollover, board seat." },
      { name: "Project Granite", geography: "Bengaluru, IN", stake: "Co-control", vintage: "MMXXV", status: "Pipeline", note: "Industrial services roll-up, exclusive diligence under NDA with DJ Partners as operating partner." },
      { name: "Helvetia Manufaktur", geography: "Canton Schwyz, CH", stake: "Majority", vintage: "MMXXV", status: "Active", note: "Family-succession buy-in of a Swiss precision component manufacturer." },
      { name: "Obersee Hospitality", geography: "Lake Zürich, CH", stake: "Operating", vintage: "MMXXV", status: "Stewarded", note: "Single-asset hospitality operation held with Alpine Operating Group." },
    ],
    timeline: [
      { year: "2025 · Q4", event: "Mandate formation; DJ Partners (India) appointed as operating partner for the Indian sleeve." },
      { year: "2026 · H1", event: "First two Indian acquisitions targeted; Swiss succession buy-in closes." },
      { year: "2027–2030", event: "Operating phase: governance bench, capex programme, bolt-on roll-ups." },
      { year: "2035+", event: "Eligibility for partial transition: family succession, foundation gift or strategic sale." },
    ],
  },
  {
    slug: "real-assets",
    code: "02",
    sector: "Real Assets",
    title: "Real Assets",
    tagline: "Land, buildings and productive infrastructure — indexed, scarce, owned.",
    thesis:
      "Direct ownership of Swiss real estate, alpine land and infrastructure-adjacent assets selected for inflation linkage, cash yield and intergenerational durability.",
    rationale: [
      "Swiss domicile gives currency stability, low political risk and strong property-rights regime.",
      "Alpine land and rural holdings provide scarcity, optionality and a non-financial store of value.",
      "Held unlevered or with conservative LTV; rental income covenants reviewed annually.",
    ],
    partners: ["Alpine Operating Group", "Helvetia Trust Counsel", "Schwyz Cantonal Counsel"],
    geography: "Switzerland (primary) · selective DACH",
    weightTarget: "22% (indicative)",
    horizon: "Generational",
    riskPosture: "Low leverage, yield-anchored",
    holdings: [
      { name: "Obersee Residential Block", geography: "Altendorf, CH", stake: "Freehold", vintage: "MMXXV", status: "Active", note: "Multi-tenant residential asset adjacent to the firm's registered office." },
      { name: "Schwyz Alpine Parcel", geography: "Canton Schwyz, CH", stake: "Freehold", vintage: "MMXXV", status: "Stewarded", note: "Held land parcel; no development pressure, long-horizon optionality." },
      { name: "Zürichsee Mixed-Use", geography: "Lake Zürich, CH", stake: "Co-investment", vintage: "MMXXVI", status: "Pipeline", note: "Mixed-use asset under exclusivity with Obersee Capital Bench." },
    ],
    timeline: [
      { year: "2025 · Q4", event: "First Swiss freehold acquisition completed; long-form mandate signed with Alpine Operating Group." },
      { year: "2026", event: "Build out of two further freehold assets and one alpine parcel." },
      { year: "2027+", event: "Annual re-underwriting; selective recycling of lower-conviction assets." },
    ],
  },
  {
    slug: "private-credit",
    code: "03",
    sector: "Private Credit",
    title: "Private Credit",
    tagline: "Senior, secured, relationship-priced. Patient, not opportunistic.",
    thesis:
      "Direct lending to known counterparties — founders, operators and adjacent families — at the senior and unitranche of the capital stack across CHF, EUR, USD and INR.",
    rationale: [
      "Yield is captured by underwriting and structure, not by leverage or beta.",
      "All credit is named, covenanted and quarterly reviewed; no blind-pool exposure.",
      "Cross-border execution coordinated with Helvetia Trust Counsel and DJ Partners for Indian transactions.",
    ],
    partners: ["Helvetia Trust Counsel", "DJ Partners (India)", "Schwyz Cantonal Counsel"],
    geography: "Switzerland · EU · India",
    weightTarget: "14% (indicative)",
    horizon: "3–7 years per facility",
    riskPosture: "Senior secured, covenanted",
    holdings: [
      { name: "Facility I — Industrial", geography: "DE", stake: "Senior secured", vintage: "MMXXV", status: "Active", note: "Unitranche loan to a German industrial counterparty introduced through the operating network." },
      { name: "Facility II — Consumer", geography: "IN (INR)", stake: "Mezzanine", vintage: "MMXXVI", status: "Pipeline", note: "Rupee-denominated structured facility sourced with DJ Partners." },
    ],
    timeline: [
      { year: "2025 · Q4", event: "First senior facility funded; documentation standardised under Swiss law where possible." },
      { year: "2026", event: "Selective expansion in DACH and India; FX hedging policy formalised." },
      { year: "Ongoing", event: "Quarterly covenant review; facility-by-facility extension or amortisation." },
    ],
  },
  {
    slug: "public-markets",
    code: "04",
    sector: "Public Markets",
    title: "Public Markets",
    tagline: "Concentrated quality. Index when honest, conviction when paid.",
    thesis:
      "A concentrated portfolio of listed equity and sovereign credit — held for compounders, defensive sovereigns and tactical liquidity, with no benchmark fetish.",
    rationale: [
      "Equity sleeve is a short list of high-quality global compounders selected on durable return-on-capital.",
      "Duration and sovereign credit calibrated against the firm's reserve policy, not against a benchmark.",
      "Cash and short-duration paper held as optionality, not as a residual.",
    ],
    partners: ["Internal investment committee", "Independent custodian (Swiss)"],
    geography: "Global",
    weightTarget: "18% (indicative)",
    horizon: "5–15 years (core)",
    riskPosture: "Concentrated, low turnover",
    holdings: [
      { name: "Quality Compounder Sleeve", geography: "Global", vintage: "MMXXV", status: "Active", note: "Short list of high-ROIC franchises; weights re-underwritten annually." },
      { name: "Sovereign Duration", geography: "CH · US · DE", vintage: "MMXXV", status: "Active", note: "Defensive duration alongside the strategic reserve." },
    ],
    timeline: [
      { year: "2025 · Q4", event: "Concentrated equity sleeve initiated; custodian onboarded under Swiss law." },
      { year: "Annual", event: "Letter to principals; written re-underwriting of each name held." },
    ],
  },
  {
    slug: "venture-growth",
    code: "05",
    sector: "Venture & Growth",
    title: "Venture & Growth",
    tagline: "Selective early-stage exposure via IC Combinator.",
    thesis:
      "A small, ring-fenced allocation to early-stage and growth companies, sourced through our association with IC Combinator and from operator-led primary rounds.",
    rationale: [
      "Access to founder-led primary rounds via the IC Combinator cohort programme.",
      "Underwriting discipline applied to founder, market and capital efficiency — no sectoral fashion.",
      "Position-sized for asymmetry; total sleeve capped to protect the wider estate.",
    ],
    partners: ["IC Combinator (Zürich · Singapore)", "Select angel co-investors", "DJ Partners (India)"],
    geography: "Switzerland · India · Singapore · selective US",
    weightTarget: "10% (indicative cap)",
    horizon: "7–12 years",
    riskPosture: "Asymmetric, position-capped",
    holdings: [
      { name: "IC Combinator Cohort — Series A pack", geography: "Multi", vintage: "MMXXV", status: "Active", note: "Pro-rata participation across selected cohort companies." },
      { name: "Direct: Indian SaaS primary", geography: "Bengaluru, IN", vintage: "MMXXVI", status: "Pipeline", note: "Co-led with DJ Partners; founder-led Series A under exclusivity." },
      { name: "Direct: Swiss deep-tech", geography: "Zürich, CH", vintage: "MMXXVI", status: "Pipeline", note: "Spin-out from a Swiss research institute, primary cheque." },
    ],
    timeline: [
      { year: "2025 · Q4", event: "Venture association with IC Combinator activated; first cohort allocation drawn." },
      { year: "2026", event: "2–4 direct primary cheques alongside IC Combinator and DJ Partners." },
      { year: "2030+", event: "Selective secondary liquidity; reinvestment ring-fenced to the same cap." },
    ],
  },
  {
    slug: "strategic-reserve",
    code: "06",
    sector: "Strategic Reserve",
    title: "Strategic Reserve",
    tagline: "Held not to optimise, but to remain free to act.",
    thesis:
      "A liquid reserve in CHF, USD and gold designed for optionality during dislocation and to underwrite the family's standing obligations regardless of the cycle.",
    rationale: [
      "Cash and short-duration sovereigns held with a Swiss custodian, multi-bank diversified.",
      "Physical gold component held in allocated, segregated Swiss vaulting.",
      "Reserve is the source of dry powder for special situations; never funded from credit lines.",
    ],
    partners: ["Swiss custodian network", "Allocated Swiss vaulting partner"],
    geography: "Switzerland (custody)",
    weightTarget: "8% (floor; flex on dislocation)",
    horizon: "Perpetual",
    riskPosture: "Liquidity-first",
    holdings: [
      { name: "CHF Reserve", geography: "Switzerland", vintage: "MMXXV", status: "Active", note: "Multi-bank, on-shore CHF cash and short-bills." },
      { name: "USD Reserve", geography: "Switzerland", vintage: "MMXXV", status: "Active", note: "Short-duration T-bills; FX-natural for USD opportunities." },
      { name: "Allocated Gold", geography: "Switzerland", vintage: "MMXXV", status: "Stewarded", note: "Allocated, segregated bullion; audited annually." },
    ],
    timeline: [
      { year: "2025 · Q4", event: "Reserve policy ratified; custodian and vaulting partners onboarded." },
      { year: "Annual", event: "Liquidity, custody and counterparty review by the principals." },
    ],
  },
];

export function getCaseBySlug(slug: string) {
  return PORTFOLIO.find((c) => c.slug === slug);
}
