import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { l as lakeImg } from "./lake-zurich-2FqYm3Kh.js";
import { a as alpsImg } from "./alps-BxEZkXAr.js";
import { useState, useEffect } from "react";
const architectureImg = "/assets/architecture-CQwpXNx4.jpg";
const watchImg = "/assets/watch-DizeUJHr.jpg";
const officeImg = "/assets/office-interior-BCTRJ2_M.jpg";
const SLIDES = [
  { src: alpsImg, name: "Säntis Massif", meta: "Canton Appenzell · Reference Asset" },
  { src: lakeImg, name: "Lake Zürich", meta: "Obersee · 47°10′N 8°45′E" },
  { src: officeImg, name: "Altendorf Office", meta: "Brügglistrasse 2 · 8852 SZ" }
];
function CircleArrow() {
  return /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-background text-brand transition-transform group-hover:translate-x-1", children: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 7h12M8 2l5 5-5 5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "square" }) }) });
}
function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 7e3);
    return () => clearInterval(t);
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "relative h-[92vh] min-h-[680px] w-full overflow-hidden bg-foreground", children: [
    SLIDES.map((s, idx) => /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0 transition-opacity duration-[2000ms] ease-out",
        style: { opacity: i === idx ? 1 : 0 },
        "aria-hidden": i !== idx,
        children: /* @__PURE__ */ jsx(
          "img",
          {
            src: s.src,
            alt: "",
            width: 1920,
            height: 1280,
            className: "h-full w-full object-cover animate-ken-burns",
            loading: idx === 0 ? "eager" : "lazy"
          }
        )
      },
      idx
    )),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-foreground/30 via-transparent to-foreground/70" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-foreground/10" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxs("div", { className: "px-6 w-full max-w-5xl text-center text-background", children: [
      /* @__PURE__ */ jsxs("h1", { className: "font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.01em] uppercase leading-[1.05] text-balance text-shadow-hero animate-fade-up", children: [
        "A Private Swiss Family Office",
        /* @__PURE__ */ jsx("br", { className: "hidden md:block" }),
        " for Patient Capital"
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-14 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 animate-fade-up", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/investments", className: "group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background", children: [
          "View Our Mandate",
          /* @__PURE__ */ jsx(CircleArrow, {})
        ] }),
        /* @__PURE__ */ jsxs(Link, { to: "/about", className: "group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background", children: [
          "Read Our Doctrine",
          /* @__PURE__ */ jsx(CircleArrow, {})
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "absolute bottom-8 right-6 md:right-10 text-background z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsx("div", { className: "font-display text-lg md:text-xl font-bold tracking-tight", children: SLIDES[i].name }),
          /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-background/70", children: SLIDES[i].meta })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-background/15 backdrop-blur border border-background/30", children: /* @__PURE__ */ jsxs("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", children: [
          /* @__PURE__ */ jsx("path", { d: "M6 1.5a3 3 0 0 0-3 3c0 2.5 3 6 3 6s3-3.5 3-6a3 3 0 0 0-3-3Z", stroke: "currentColor", strokeWidth: "1.2" }),
          /* @__PURE__ */ jsx("circle", { cx: "6", cy: "4.5", r: "1", stroke: "currentColor", strokeWidth: "1.2" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-4 flex justify-end gap-2", children: SLIDES.map((_, idx) => /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setI(idx),
          "aria-label": `Slide ${idx + 1}`,
          className: `h-px w-8 transition-all ${i === idx ? "bg-background w-12" : "bg-background/40"}`
        },
        idx
      )) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 text-background/80", children: [
      /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em]", children: "Scroll" }),
      /* @__PURE__ */ jsx("span", { className: "h-10 w-px bg-background/60 animate-pulse" })
    ] })
  ] });
}
const ITEMS = [
  "Discretion as Architecture",
  "Patient Capital",
  "Multi-Generational Horizon",
  "Swiss Jurisdiction",
  "Cross-Border Stewardship",
  "Conviction Over Consensus",
  "Operating Partnership",
  "Estd. MMXXV"
];
function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return /* @__PURE__ */ jsx("div", { className: "bg-foreground text-background py-5 overflow-hidden border-y border-background/10", children: /* @__PURE__ */ jsx("div", { className: "flex animate-marquee whitespace-nowrap", children: loop.map((t, i) => /* @__PURE__ */ jsxs("span", { className: "flex items-center font-mono text-[11px] uppercase tracking-[0.35em] mx-10", children: [
    t,
    /* @__PURE__ */ jsx("span", { className: "mx-10 opacity-40", children: "✦" })
  ] }, i)) }) });
}
const PRINCIPLES = [
  {
    n: "01",
    kicker: "Doctrine",
    title: "Conviction over consensus.",
    body: "We do not chase markets. We construct positions where research, structure, and family alignment converge — and we hold them with the patience that produces compounding."
  },
  {
    n: "02",
    kicker: "Method",
    title: "Structure precedes ambition.",
    body: "Before capital is committed, the legal, fiscal, and governance architecture is fully resolved. We build the vessel before the voyage — the Swiss way."
  },
  {
    n: "03",
    kicker: "Posture",
    title: "Discretion is the product.",
    body: "Every mandate is held in confidence. No marketing, no public portfolio, no third-party disclosure. The relationship is the deliverable."
  },
  {
    n: "04",
    kicker: "Horizon",
    title: "We measure in decades.",
    body: "A family office is not a fund. There is no exit, no vintage, no benchmark. There is only the next generation — and the standard we hand them."
  }
];
function PrinciplesCarousel() {
  const [i, setI] = useState(0);
  const p = PRINCIPLES[i];
  return /* @__PURE__ */ jsx("section", { className: "bg-foreground text-background py-32", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between flex-wrap gap-6 mb-16", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-background/60 uppercase tracking-[0.3em] block mb-4", children: "(Operating Doctrine)" }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-5xl font-display font-extrabold tracking-tight max-w-[18ch] leading-[1.05]", children: "Four principles that govern every decision." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setI((x) => (x - 1 + PRINCIPLES.length) % PRINCIPLES.length),
            className: "h-12 w-12 border border-background/30 hover:bg-background hover:text-foreground transition flex items-center justify-center font-mono",
            "aria-label": "Previous principle",
            children: "←"
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setI((x) => (x + 1) % PRINCIPLES.length),
            className: "h-12 w-12 border border-background/30 hover:bg-background hover:text-foreground transition flex items-center justify-center font-mono",
            "aria-label": "Next principle",
            children: "→"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-8 md:gap-16 border-t border-background/15 pt-16", children: [
      /* @__PURE__ */ jsx("div", { className: "md:col-span-4", children: /* @__PURE__ */ jsx("div", { className: "font-display text-[10rem] md:text-[14rem] leading-[0.8] font-extrabold tracking-tighter text-background/10 select-none", children: p.n }) }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-8 space-y-8", children: [
        /* @__PURE__ */ jsxs("span", { className: "font-mono text-[11px] text-background/60 uppercase tracking-[0.3em]", children: [
          "(",
          p.kicker,
          ")"
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.1] animate-fade-up", children: p.title }, p.n),
        /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl text-background/70 leading-relaxed max-w-[55ch] animate-fade-up", children: p.body }, p.body),
        /* @__PURE__ */ jsx("div", { className: "flex gap-3 pt-6", children: PRINCIPLES.map((_, idx) => /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setI(idx),
            "aria-label": `Go to principle ${idx + 1}`,
            className: "h-px w-12 relative overflow-hidden bg-background/20",
            children: /* @__PURE__ */ jsx(
              "span",
              {
                className: "absolute inset-0 bg-background origin-left transition-transform duration-500",
                style: { transform: i === idx ? "scaleX(1)" : "scaleX(0)" }
              }
            )
          },
          idx
        )) })
      ] })
    ] })
  ] }) });
}
const QUOTES = [
  {
    body: "Capital is patient when conviction is precise. We do not move because the market does — we move because the thesis matures.",
    by: "Operating Principle"
  },
  {
    body: "Discretion is not a posture; it is the architecture. Every line of structure exists to protect the family that sits behind it.",
    by: "Charter Note, 2025"
  },
  {
    body: "A family office is, in the end, a promise to the generation that has not yet arrived. We design every mandate with that voice in the room.",
    by: "Founding Memorandum"
  }
];
function TestimonyCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % QUOTES.length), 7e3);
    return () => clearInterval(t);
  }, []);
  return /* @__PURE__ */ jsx("section", { className: "bg-stone-surface py-32 border-y border-border overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-12 text-center", children: "(Operating Notes)" }),
    /* @__PURE__ */ jsx("div", { className: "relative min-h-[280px]", children: QUOTES.map((q, idx) => /* @__PURE__ */ jsxs(
      "blockquote",
      {
        className: "absolute inset-0 max-w-4xl mx-auto text-center space-y-10 transition-opacity duration-1000",
        style: { opacity: i === idx ? 1 : 0, pointerEvents: i === idx ? "auto" : "none" },
        children: [
          /* @__PURE__ */ jsxs("p", { className: "text-3xl md:text-5xl font-display font-extrabold tracking-tight leading-[1.15] text-balance", children: [
            "“",
            q.body,
            "”"
          ] }),
          /* @__PURE__ */ jsxs("footer", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]", children: [
            "— ",
            q.by,
            ", Jenkins Family Office"
          ] })
        ]
      },
      idx
    )) }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-center gap-3 mt-12", children: QUOTES.map((_, idx) => /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setI(idx),
        "aria-label": `Quote ${idx + 1}`,
        className: `h-1.5 transition-all ${i === idx ? "w-12 bg-foreground" : "w-1.5 bg-foreground/20"}`
      },
      idx
    )) })
  ] }) });
}
const STATUS_TONE = {
  Active: "bg-emerald-500/10 text-emerald-700 border-emerald-600/20",
  "In Diligence": "bg-amber-500/10 text-amber-700 border-amber-600/20",
  Stewardship: "bg-brand/10 text-brand border-brand/20",
  Realised: "bg-slate-500/10 text-slate-700 border-slate-600/20",
  Closed: "bg-stone-500/10 text-stone-700 border-stone-600/20"
};
function CircleArrowDark$1() {
  return /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full border border-brand text-brand transition-all group-hover:bg-brand group-hover:text-brand-foreground", children: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 7h12M8 2l5 5-5 5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "square" }) }) });
}
function RecentEngagements({
  eyebrow = "(Recent Engagements)",
  heading = "Recent Engagements",
  subheading,
  ctaLabel = "See All Disciplines",
  ctaTo = "/investments",
  engagements
}) {
  return /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-32", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between mb-14 flex-wrap gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-4 max-w-2xl", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]", children: eyebrow }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-brand", children: heading }),
        subheading && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground leading-relaxed", children: subheading })
      ] }),
      ctaTo && /* @__PURE__ */ jsxs(Link, { to: ctaTo, className: "group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand", children: [
        ctaLabel,
        " ",
        /* @__PURE__ */ jsx(CircleArrowDark$1, {})
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: engagements.map((e) => /* @__PURE__ */ jsxs("article", { className: "group cursor-pointer", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative aspect-[4/5] overflow-hidden bg-stone-surface mb-5", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: e.img,
            alt: e.title,
            loading: "lazy",
            className: "w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
          }
        ),
        /* @__PURE__ */ jsx("span", { className: `absolute top-3 left-3 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] backdrop-blur-sm bg-background/80 ${STATUS_TONE[e.status]}`, children: e.status }),
        /* @__PURE__ */ jsx("span", { className: "absolute top-3 right-3 border border-border bg-background/85 backdrop-blur-sm px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground", children: e.confidentiality }),
        /* @__PURE__ */ jsx("span", { className: "absolute bottom-3 left-3 font-mono text-[9px] tracking-[0.25em] text-background bg-brand/90 px-2 py-1", children: e.code })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2", children: [
        /* @__PURE__ */ jsx("span", { children: e.vintage }),
        /* @__PURE__ */ jsx("span", { className: "opacity-40", children: "·" }),
        /* @__PURE__ */ jsx("span", { children: e.sector })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "font-display text-lg font-extrabold uppercase tracking-tight text-brand leading-tight", children: e.title }),
      /* @__PURE__ */ jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-2", children: e.region }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-foreground/80 mt-3 leading-snug", children: e.mandate }),
      e.note && /* @__PURE__ */ jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-brand/70 mt-3 border-t border-border pt-3", children: e.note })
    ] }, e.code)) })
  ] });
}
const PARTNERS = [
  {
    name: "DJ Partners",
    kind: "Operating Partner",
    geography: "Mumbai · Bengaluru, India",
    capability: "Indian growth-equity sourcing, operating diligence and on-ground stewardship across consumer and industrial mid-market.",
    status: "Strategic",
    since: "MMXXV"
  },
  {
    name: "IC Combinator",
    kind: "Venture Association",
    geography: "Zürich · Singapore",
    capability: "Selective early-stage venture co-investment via the IC Combinator cohort programme; access to founder-led primary rounds.",
    status: "Capital",
    since: "MMXXV"
  },
  {
    name: "Helvetia Trust Counsel",
    kind: "Fiduciary",
    geography: "Zug, Switzerland",
    capability: "Swiss fiduciary architecture, generational trusts and limited-partnership structuring under FINMA-adjacent oversight.",
    status: "Advisory",
    since: "MMXXV"
  },
  {
    name: "Schwyz Cantonal Counsel",
    kind: "Legal Partner",
    geography: "Schwyz, Switzerland",
    capability: "Corporate, tax and cross-border counsel coordinated with the firm's commercial register filings in Altendorf.",
    status: "Advisory",
    since: "MMXXV"
  },
  {
    name: "Obersee Capital Bench",
    kind: "Co-Investor Syndicate",
    geography: "Lake Zürich, CH",
    capability: "Discreet single-family syndicate for selective real-asset and private-credit allocations alongside Jenkins mandates.",
    status: "Capital",
    since: "MMXXV"
  },
  {
    name: "Alpine Operating Group",
    kind: "Industrial Operator",
    geography: "Canton Schwyz, CH",
    capability: "Hands-on operating partner for Swiss real assets, hospitality and small-cap industrial holdings under stewardship.",
    status: "Operating",
    since: "MMXXV"
  }
];
const TONE = {
  Strategic: "bg-brand text-brand-foreground",
  Capital: "bg-emerald-600 text-white",
  Advisory: "bg-slate-700 text-white",
  Operating: "bg-amber-600 text-white"
};
function PartnersNetwork() {
  return /* @__PURE__ */ jsx("section", { className: "bg-stone-surface border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-32", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-12 mb-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-5 space-y-6", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]", children: "(Network)" }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-brand leading-[1.0]", children: "A small bench of long partners." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-7 md:pt-4 space-y-5", children: [
        /* @__PURE__ */ jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Jenkins Family Office GmbH operates with a deliberately narrow partner network — chosen for conviction, not convenience. Each relationship is on-going, named, and audited annually." }),
        /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground leading-relaxed", children: [
          "We work alongside ",
          /* @__PURE__ */ jsx("span", { className: "text-brand font-medium", children: "DJ Partners (India)" }),
          " for sourcing and operating diligence across the Indian mid-market, and maintain a venture association with ",
          /* @__PURE__ */ jsx("span", { className: "text-brand font-medium", children: "IC Combinator" }),
          " for early-stage cohort access. Legal and fiduciary work is anchored in Schwyz and Zug."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border", children: PARTNERS.map((p) => /* @__PURE__ */ jsxs("div", { className: "bg-background p-8 group hover:bg-stone-surface/50 transition-colors", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between mb-6", children: [
        /* @__PURE__ */ jsx("span", { className: `px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.25em] ${TONE[p.status]}`, children: p.status }),
        /* @__PURE__ */ jsxs("span", { className: "font-mono text-[10px] text-muted-foreground tracking-[0.2em]", children: [
          "Since ",
          p.since
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "font-display text-2xl font-extrabold uppercase tracking-tight text-brand mb-2 leading-tight", children: p.name }),
      /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-1", children: p.kind }),
      /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-brand/70 mb-5", children: p.geography }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-foreground/80 leading-relaxed", children: p.capability })
    ] }, p.name)) }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 text-center", children: /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand", children: [
      "Inquire About Partnership",
      /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full border border-brand text-brand transition-all group-hover:bg-brand group-hover:text-brand-foreground", children: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 7h12M8 2l5 5-5 5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "square" }) }) })
    ] }) })
  ] }) });
}
const ALLOCATIONS = [
  { code: "01", name: "Operating Businesses", weight: 28, note: "Family-aligned mid-market businesses, India & DACH region.", color: "bg-brand" },
  { code: "02", name: "Real Assets", weight: 22, note: "Swiss real estate, alpine land, infrastructure-adjacent holdings.", color: "bg-emerald-700" },
  { code: "03", name: "Private Credit", weight: 14, note: "Senior secured & structured credit across EUR/USD/INR.", color: "bg-amber-600" },
  { code: "04", name: "Public Markets", weight: 18, note: "Concentrated quality equities, sovereign duration, defensive cash.", color: "bg-slate-700" },
  { code: "05", name: "Venture & Growth", weight: 10, note: "Selective early-stage via IC Combinator cohort association.", color: "bg-indigo-700" },
  { code: "06", name: "Strategic Reserve", weight: 8, note: "Liquid reserve held in CHF, USD and gold for optionality.", color: "bg-stone-700" }
];
function PortfolioBreakdown() {
  return /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-32", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-12 mb-14", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-5 space-y-6", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]", children: "(Portfolio Architecture)" }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-brand leading-[1.0]", children: "Six sleeves. One temperament." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "md:col-span-7 md:pt-4", children: /* @__PURE__ */ jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Allocations are indicative, multi-currency, and re-underwritten annually. The mandate is held in CHF; exposure is built where conviction is strongest — chiefly Swiss real assets, Indian operating businesses sourced with DJ Partners, and selective early-stage venture via IC Combinator." }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "border border-border bg-background", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-3 w-full", children: ALLOCATIONS.map((a) => /* @__PURE__ */ jsx("div", { className: `${a.color}`, style: { width: `${a.weight}%` }, title: `${a.name} — ${a.weight}%` }, a.code)) }),
      /* @__PURE__ */ jsx("div", { className: "divide-y divide-border", children: ALLOCATIONS.map((a) => /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-12 items-center gap-6 px-6 py-6 hover:bg-stone-surface/40 transition-colors", children: [
        /* @__PURE__ */ jsx("div", { className: "col-span-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground", children: a.code }),
        /* @__PURE__ */ jsx("div", { className: "col-span-4", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("span", { className: `h-2.5 w-2.5 rounded-full ${a.color}` }),
          /* @__PURE__ */ jsx("span", { className: "font-display text-lg font-extrabold uppercase tracking-tight text-brand", children: a.name })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "col-span-5 text-sm text-foreground/75 leading-snug", children: a.note }),
        /* @__PURE__ */ jsxs("div", { className: "col-span-2 text-right font-mono text-2xl font-bold text-brand tracking-tight", children: [
          a.weight,
          "%"
        ] })
      ] }, a.code)) })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground", children: "Indicative ranges. Subject to mandate, vintage and discretion of the principals. Not an offer or solicitation." })
  ] });
}
const STATS = [{
  pre: "Est.",
  v: "2025",
  k: "Year of Foundation"
}, {
  pre: "CHF",
  v: "Multi-Asset",
  k: "Mandate Across Classes"
}, {
  pre: "",
  v: "8852",
  k: "Altendorf, Schwyz"
}, {
  pre: "",
  v: "GmbH",
  k: "Swiss Limited Liability"
}, {
  pre: "Horizon",
  v: "∞",
  k: "Generational"
}];
const ENGAGEMENTS = [{
  img: alpsImg,
  code: "JFO-2025-001",
  title: "Alpine Holdings",
  region: "Canton Schwyz, CH",
  sector: "Real Assets",
  vintage: "MMXXV",
  mandate: "Long-duration stewardship of an alpine land portfolio with adjacent hospitality cashflow.",
  status: "Stewardship",
  confidentiality: "Strictly Private",
  note: "Held via Swiss limited partnership"
}, {
  img: lakeImg,
  code: "JFO-2025-002",
  title: "Obersee Venture",
  region: "Lake Zürich, CH",
  sector: "Operating Business",
  vintage: "MMXXV",
  mandate: "Co-investment into a founder-led DACH operating business with regional consolidation thesis.",
  status: "Active",
  confidentiality: "Under NDA",
  note: "Co-led with Obersee Capital Bench"
}, {
  img: officeImg,
  code: "JFO-2025-003",
  title: "Mumbai Mid-Market",
  region: "Mumbai, IN",
  sector: "Growth Equity",
  vintage: "MMXXV",
  mandate: "Indian consumer-industrial growth allocation sourced and operated alongside DJ Partners.",
  status: "In Diligence",
  confidentiality: "Client Confidential",
  note: "Sourced via DJ Partners (India)"
}, {
  img: architectureImg,
  code: "JFO-2025-004",
  title: "Cantonal Estate",
  region: "Altendorf, SZ",
  sector: "Family Estate",
  vintage: "MMXXV",
  mandate: "Multi-generational transition of a Swiss family estate into a coherent fiduciary architecture.",
  status: "Active",
  confidentiality: "Strictly Private",
  note: "Helvetia Trust Counsel — fiduciary"
}, {
  img: officeImg,
  code: "JFO-2025-005",
  title: "IC Cohort I",
  region: "Zürich · Singapore",
  sector: "Venture",
  vintage: "MMXXV",
  mandate: "Selective primary participation in IC Combinator cohort companies across applied AI and fintech.",
  status: "Active",
  confidentiality: "Public Notice",
  note: "IC Combinator — venture association"
}, {
  img: lakeImg,
  code: "JFO-2025-006",
  title: "Helvetia Credit Sleeve",
  region: "Zug, CH",
  sector: "Private Credit",
  vintage: "MMXXV",
  mandate: "Senior secured private-credit sleeve constructed for capital preservation and CHF yield.",
  status: "Stewardship",
  confidentiality: "Client Confidential"
}, {
  img: alpsImg,
  code: "JFO-2025-007",
  title: "Schwyz Industrial",
  region: "Canton Schwyz, CH",
  sector: "Industrial",
  vintage: "MMXXV",
  mandate: "Operating-partner-led acquisition of a precision components small-cap, integrated under Alpine Operating Group.",
  status: "In Diligence",
  confidentiality: "Under NDA"
}, {
  img: architectureImg,
  code: "JFO-2025-008",
  title: "Strategic Reserve",
  region: "Multi-currency",
  sector: "Reserves",
  vintage: "MMXXV",
  mandate: "Liquid reserve programme across CHF, USD and physical gold to preserve generational optionality.",
  status: "Active",
  confidentiality: "Client Confidential"
}];
const NEWS = [{
  date: "13 Nov 2025",
  img: officeImg,
  title: "Jenkins Family Office GmbH registered in Altendorf, Canton of Schwyz."
}, {
  date: "22 Nov 2025",
  img: architectureImg,
  title: "First advisory mandate signed under the firm's confidentiality protocol."
}, {
  date: "05 Dec 2025",
  img: lakeImg,
  title: "Operating doctrine published to engaged clients — patient capital reaffirmed."
}];
function CircleArrowDark() {
  return /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full border border-brand text-brand transition-all group-hover:bg-brand group-hover:text-brand-foreground", children: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 7h12M8 2l5 5-5 5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "square" }) }) });
}
function HomePage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(HeroCarousel, {}),
    /* @__PURE__ */ jsx("section", { className: "bg-brand text-brand-foreground", children: /* @__PURE__ */ jsx("div", { className: "max-w-[1400px] mx-auto px-6 py-20 md:py-28", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-6 divide-y md:divide-y-0 md:divide-x divide-brand-foreground/20", children: STATS.map((s, idx) => /* @__PURE__ */ jsxs("div", { className: `text-center px-4 ${idx === 0 ? "pt-0" : "pt-12 md:pt-0"}`, children: [
      s.pre && /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] opacity-70 mb-3", children: s.pre }),
      /* @__PURE__ */ jsx("div", { className: "font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-none", children: s.v }),
      /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.25em] opacity-80 mt-4", children: s.k })
    ] }, s.k)) }) }) }),
    /* @__PURE__ */ jsx(Marquee, {}),
    /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-32 md:py-48 text-center", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-[-0.01em] leading-[0.95] text-brand", children: "Wealth begins with vision." }),
      /* @__PURE__ */ jsx("h3", { className: "mt-6 font-display text-3xl md:text-5xl lg:text-6xl font-light uppercase tracking-[-0.005em] text-brand/60", children: "And we steward vision." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-14 max-w-3xl mx-auto space-y-6", children: [
        /* @__PURE__ */ jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "For the modern family, capital is no longer the binding constraint — conviction is. Jenkins Family Office GmbH was founded in November 2025 to translate the conviction of a single family into structures that can outlive the people who built them." }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Our charter — registered in Altendorf, Canton of Schwyz — extends to the acquisition, management and disposal of all categories of assets, both domestic and foreign. Our work is private by design, conservative by temperament, ambitious in horizon." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12", children: /* @__PURE__ */ jsxs(Link, { to: "/about", className: "group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand", children: [
        "Our Story",
        /* @__PURE__ */ jsx(CircleArrowDark, {})
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-stone-surface border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-32", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-20", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.35em]", children: "(Our Business)" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-4 font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-brand", children: "Two charters. One coherent estate." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-px bg-border border border-border", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-background p-10 md:p-14 group", children: [
          /* @__PURE__ */ jsx("div", { className: "aspect-[16/9] overflow-hidden mb-10", children: /* @__PURE__ */ jsx("img", { src: architectureImg, alt: "Asset advisory", loading: "lazy", className: "w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" }) }),
          /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand mb-4", children: "Asset Advisory" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground leading-relaxed mb-8 max-w-[55ch]", children: "We source, structure and steward holdings across operating businesses, real assets, public markets and private credit. Each engagement is bespoke; allocations are calibrated per family, not per product." }),
          /* @__PURE__ */ jsxs(Link, { to: "/investments", className: "group/cta inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand", children: [
            "Learn More ",
            /* @__PURE__ */ jsx(CircleArrowDark, {})
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-background p-10 md:p-14 group", children: [
          /* @__PURE__ */ jsx("div", { className: "aspect-[16/9] overflow-hidden mb-10", children: /* @__PURE__ */ jsx("img", { src: officeImg, alt: "Family office", loading: "lazy", className: "w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" }) }),
          /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-brand mb-4", children: "Family Office" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground leading-relaxed mb-8 max-w-[55ch]", children: "We provide consolidated reporting, governance, fiduciary architecture and the careful integration of new ideas into a coherent multi-generational estate — under the rigour of Swiss limited liability law." }),
          /* @__PURE__ */ jsxs(Link, { to: "/vision", className: "group/cta inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-brand", children: [
            "Learn More ",
            /* @__PURE__ */ jsx(CircleArrowDark, {})
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(RecentEngagements, { eyebrow: "(Recent Engagements)", heading: "Recent Engagements", subheading: "A redacted selection of live and recently stewarded mandates. Codes are internal references; named principals are disclosed only under executed mutual non-disclosure.", engagements: ENGAGEMENTS }),
    /* @__PURE__ */ jsx(PortfolioBreakdown, {}),
    /* @__PURE__ */ jsx(PartnersNetwork, {}),
    /* @__PURE__ */ jsx(PrinciplesCarousel, {}),
    /* @__PURE__ */ jsx("section", { className: "bg-foreground text-background", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-32 grid md:grid-cols-12 gap-12 items-center", children: [
      /* @__PURE__ */ jsx("div", { className: "md:col-span-5", children: /* @__PURE__ */ jsx("img", { src: alpsImg, alt: "", loading: "lazy", className: "w-full h-[420px] object-cover grayscale brightness-75" }) }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-7 space-y-8", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.35em] text-background/60", children: "(Reach)" }),
        /* @__PURE__ */ jsxs("h2", { className: "font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight leading-[1.0] text-balance", children: [
          "Swiss-domiciled.",
          /* @__PURE__ */ jsx("br", {}),
          "Mandated across continents."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-background/70 leading-relaxed max-w-[55ch] text-lg", children: "From a single Altendorf office, we advise on assets across Europe, North America and Asia. Our reach is wide; our roster is intentionally narrow. We accept a small number of mandates each year." }),
        /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background", children: [
          /* @__PURE__ */ jsx("span", { className: "border-b border-background/40 pb-1", children: "Discuss a Mandate" }),
          /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-background text-brand transition-transform group-hover:translate-x-1", children: /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 7h12M8 2l5 5-5 5", stroke: "currentColor", strokeWidth: "1.5" }) }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-32", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-brand mb-14", children: "Recent Notices" }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-10", children: NEWS.map((n) => /* @__PURE__ */ jsxs("article", { className: "group", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-[3/2] overflow-hidden bg-stone-surface mb-6", children: /* @__PURE__ */ jsx("img", { src: n.img, alt: "", loading: "lazy", className: "w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" }) }),
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: n.date }),
        /* @__PURE__ */ jsx("h3", { className: "mt-4 font-display text-xl font-bold tracking-tight text-brand leading-snug group-hover:text-accent transition-colors", children: n.title }),
        /* @__PURE__ */ jsxs(Link, { to: "/about", className: "mt-5 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-brand", children: [
          "Read More ",
          /* @__PURE__ */ jsx("span", { className: "text-base", children: "→" })
        ] })
      ] }, n.title)) })
    ] }),
    /* @__PURE__ */ jsx(TestimonyCarousel, {}),
    /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-32 grid md:grid-cols-12 gap-16 items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-5 space-y-8", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]", children: "(Craft Notes)" }),
        /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl font-display font-extrabold uppercase tracking-tight leading-[1.05] text-brand", children: "A Swiss instrument is judged by what you do not see." }),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "The same is true of a family office. Behind every clean report sits months of structuring; behind every quiet quarter, a year of preparation. We measure ourselves by what does not break." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "md:col-span-7", children: /* @__PURE__ */ jsx("img", { src: watchImg, alt: "Swiss mechanical movement", width: 1600, height: 1200, loading: "lazy", className: "w-full h-[420px] md:h-[560px] object-cover" }) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-brand text-brand-foreground py-32", children: /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto px-6 text-center space-y-12", children: [
      /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] opacity-70 uppercase tracking-[0.3em]", children: "(Begin)" }),
      /* @__PURE__ */ jsx("h2", { className: "font-display text-5xl md:text-7xl font-extrabold uppercase tracking-tight leading-[0.95] text-balance", children: "If your family is ready to think in decades, we are ready to listen." }),
      /* @__PURE__ */ jsx("p", { className: "text-lg opacity-80 max-w-[55ch] mx-auto", children: "Introductions are accepted by referral. Conversations are held in confidence. No proposal is binding until both sides feel the alignment is real." }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-6 justify-center pt-6", children: /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "group inline-flex items-center gap-4 bg-background text-brand px-8 py-5 font-mono text-[11px] uppercase tracking-[0.25em]", children: [
        "Request Introduction",
        /* @__PURE__ */ jsx("span", { className: "flex h-7 w-7 items-center justify-center rounded-full bg-brand text-brand-foreground transition-transform group-hover:translate-x-1", children: /* @__PURE__ */ jsx("svg", { width: "12", height: "12", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M1 7h12M8 2l5 5-5 5", stroke: "currentColor", strokeWidth: "1.5" }) }) })
      ] }) })
    ] }) })
  ] });
}
export {
  HomePage as component
};
