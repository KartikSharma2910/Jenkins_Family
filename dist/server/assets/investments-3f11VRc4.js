import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { a as alpsImg } from "./alps-BxEZkXAr.js";
import { P as PORTFOLIO } from "./router-CN1f3Lwt.js";
import "@tanstack/react-query";
const SECTOR_LINKS = PORTFOLIO.map((p, i) => ({
  code: String.fromCharCode(65 + i),
  slug: p.slug,
  t: p.title,
  d: p.tagline
}));
const SECTORS = [{
  code: "A",
  t: "Operating Businesses",
  d: "Founder-led companies with durable economics, where we partner over decades rather than fund cycles. Direct ownership; engaged, never intrusive."
}, {
  code: "B",
  t: "Real Assets",
  d: "Land, buildings, and productive infrastructure — held for cash flow, indexed protection, and the discipline of physical scarcity."
}, {
  code: "C",
  t: "Public Markets",
  d: "Concentrated, research-driven exposures to listed equity and credit. Index when appropriate; conviction when it pays."
}, {
  code: "D",
  t: "Private Credit",
  d: "Senior, secured, and structured lending to businesses we know — patient capital priced for the relationship, not the cycle."
}, {
  code: "E",
  t: "Strategic Reserves",
  d: "Cash, gold, and short-duration sovereign instruments — held not to optimise, but to remain free to act when others cannot."
}, {
  code: "F",
  t: "Special Situations",
  d: "Family transitions, succession events, and bespoke structurings where capital alone is not the binding constraint."
}];
const SECTOR_TABS = [{
  id: "acquisition",
  title: "Acquisition Advisory",
  body: "From the first introduction to closing, we run a complete and quiet acquisition process — sourcing, financial diligence, legal architecture, tax structuring, and the negotiation of governance rights. We do not act unless the structure is sound on the day of signing and ten years thereafter.",
  bullets: ["Origination & qualification", "Commercial & financial diligence", "Holding-structure design", "Negotiation & execution"]
}, {
  id: "management",
  title: "Asset Management",
  body: "Once held, an asset is governed — not merely tracked. We provide consolidated reporting across all entities, define risk attribution by asset class and jurisdiction, and convene a periodic family review where decisions are made in writing and on the record.",
  bullets: ["Consolidated multi-jurisdiction reporting", "Risk & exposure attribution", "Governance & board representation", "Quarterly family review cadence"]
}, {
  id: "disposal",
  title: "Disposal & Transition",
  body: "Every disposition is engineered before it is needed: tax-efficient structuring, succession-aware transfers, and discreet execution. The same precision that brought the asset in carries it out — to a buyer, a successor, or a foundation.",
  bullets: ["Pre-exit structuring", "Succession & gifting design", "Discrete buyer engagement", "Post-transaction reinvestment"]
}];
function InvestmentsPage() {
  const [tab, setTab] = useState(SECTOR_TABS[0].id);
  const active = SECTOR_TABS.find((t) => t.id === tab);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative h-[78vh] min-h-[540px] w-full overflow-hidden bg-foreground", children: [
      /* @__PURE__ */ jsx("img", { src: alpsImg, alt: "", width: 1920, height: 1280, className: "absolute inset-0 h-full w-full object-cover opacity-55 animate-slow-zoom" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-foreground/30" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-end", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 pb-20 md:pb-32 w-full text-background", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-background/80 uppercase tracking-[0.4em] block mb-8 animate-fade-up", children: "(Investment Focus)" }),
        /* @__PURE__ */ jsx("h1", { className: "text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-[0.95] text-balance max-w-[22ch] animate-fade-up text-shadow-hero", children: "Six categories of capital. One coherent estate." })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-12 gap-12", children: [
      /* @__PURE__ */ jsx("div", { className: "md:col-span-4", children: /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]", children: "(Mandate)" }) }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-8 space-y-8", children: [
        /* @__PURE__ */ jsx("p", { className: "text-2xl md:text-3xl font-display font-bold tracking-tight leading-[1.2] text-balance", children: "Our mandate spans the full lifecycle of an asset — from discovery and acquisition through stewardship and eventual transition." }),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-muted-foreground leading-relaxed max-w-[60ch]", children: "Allocations are calibrated per family. There is no model portfolio, no marketed strategy. There is a doctrine, a structure, and the patience to follow both." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-6 pb-32", children: [
      /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-10", children: "(Asset Universe)" }),
      /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border", children: SECTOR_LINKS.map((s) => /* @__PURE__ */ jsxs(Link, { to: "/investments/$slug", params: {
        slug: s.slug
      }, className: "bg-background p-8 min-h-[260px] flex flex-col justify-between hover:bg-stone-surface transition-colors duration-500 group", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxs("span", { className: "font-display text-4xl font-extrabold tracking-tighter text-brand", children: [
            s.code,
            "."
          ] }),
          /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest group-hover:text-brand", children: "View Case →" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold tracking-tight mb-3", children: s.t }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: s.d })
        ] })
      ] }, s.code)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-stone-surface py-32 border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-12 mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-5", children: [
          /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-6", children: "(Service Disciplines)" }),
          /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-[1.05]", children: "Three disciplines, executed end to end." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "md:col-span-7 flex md:justify-end items-end gap-px bg-border self-end", children: SECTOR_TABS.map((t) => /* @__PURE__ */ jsx("button", { onClick: () => setTab(t.id), className: `px-6 py-4 font-mono text-[11px] uppercase tracking-[0.2em] transition ${tab === t.id ? "bg-foreground text-background" : "bg-background text-muted-foreground hover:text-foreground"}`, children: t.title }, t.id)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-12 border-t border-border pt-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-7 space-y-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-3xl md:text-4xl font-display font-bold tracking-tight animate-fade-up", children: active.title }, active.title),
          /* @__PURE__ */ jsx("p", { className: "text-lg text-muted-foreground leading-relaxed max-w-[60ch] animate-fade-up", children: active.body }, active.body)
        ] }),
        /* @__PURE__ */ jsx("ul", { className: "md:col-span-5 space-y-px bg-border border border-border self-start", children: active.bullets.map((b) => /* @__PURE__ */ jsxs("li", { className: "bg-background px-6 py-4 flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] text-muted-foreground tracking-widest", children: "→" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm", children: b })
        ] }, b)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-6 py-32", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between mb-12 flex-wrap gap-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-3", children: "(Allocation Framework)" }),
          /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-display font-bold tracking-tight max-w-[40ch]", children: "Allocations are calibrated per mandate; no two families are alike." })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: "Specifics disclosed under engagement." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-6 gap-px bg-border border border-border", children: SECTORS.map((p) => /* @__PURE__ */ jsxs("div", { className: "bg-background p-6 min-h-[140px] flex flex-col justify-between", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest", children: p.t }),
        /* @__PURE__ */ jsx("span", { className: "font-display text-3xl font-extrabold tracking-tighter", children: "—" })
      ] }, p.code)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-foreground text-background py-32", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-end", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-7 space-y-8", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-background/60 uppercase tracking-[0.3em] block", children: "(Regulatory Notice)" }),
        /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed max-w-3xl text-background/80", children: "Jenkins Family Office GmbH provides advisory and ancillary services in connection with private family wealth. The firm expressly excludes activities requiring a license under Swiss financial market legislation, including those reserved to entities supervised by FINMA." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-5 space-y-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-3xl md:text-4xl font-display font-extrabold tracking-tight leading-[1.05]", children: "Begin under NDA." }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", className: "inline-flex items-center gap-3 bg-background text-foreground px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em]", children: "Request Introduction →" })
      ] })
    ] }) })
  ] });
}
export {
  InvestmentsPage as component
};
