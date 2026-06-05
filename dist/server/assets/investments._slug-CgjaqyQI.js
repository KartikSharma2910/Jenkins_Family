import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { R as Route, P as PORTFOLIO } from "./router-CN1f3Lwt.js";
import "@tanstack/react-query";
const STATUS_TONE = {
  Active: "bg-emerald-600 text-white",
  Stewarded: "bg-brand text-brand-foreground",
  Pipeline: "bg-amber-600 text-white",
  Realised: "bg-slate-600 text-white"
};
function CasePage() {
  const {
    case: c
  } = Route.useLoaderData();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "bg-foreground text-background border-b border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6 pt-24 pb-28", children: [
      /* @__PURE__ */ jsx(Link, { to: "/investments", className: "font-mono text-[10px] uppercase tracking-[0.3em] text-background/60 hover:text-background", children: "← Investment Focus" }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 grid md:grid-cols-12 gap-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-8 space-y-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "font-mono text-[11px] uppercase tracking-[0.35em] text-background/60", children: [
            "(Sleeve · ",
            c.code,
            ") · ",
            c.sector
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95]", children: [
            c.title,
            "."
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-xl md:text-2xl font-display font-light text-background/80 leading-snug max-w-[40ch]", children: c.tagline })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "md:col-span-4 md:pt-4 grid grid-cols-2 md:grid-cols-1 gap-6 self-end", children: [
          /* @__PURE__ */ jsx(Meta, { k: "Geography", v: c.geography }),
          /* @__PURE__ */ jsx(Meta, { k: "Target weight", v: c.weightTarget }),
          /* @__PURE__ */ jsx(Meta, { k: "Horizon", v: c.horizon }),
          /* @__PURE__ */ jsx(Meta, { k: "Risk posture", v: c.riskPosture })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-32 grid md:grid-cols-12 gap-12", children: [
      /* @__PURE__ */ jsx("div", { className: "md:col-span-4", children: /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground", children: "(Thesis)" }) }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-8 space-y-8", children: [
        /* @__PURE__ */ jsx("p", { className: "text-2xl md:text-3xl font-display font-bold tracking-tight leading-[1.2] text-balance", children: c.thesis }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-4 border-t border-border pt-6", children: c.rationale.map((r, i) => /* @__PURE__ */ jsxs("li", { className: "grid grid-cols-[auto_1fr] gap-6 items-baseline", children: [
          /* @__PURE__ */ jsxs("span", { className: "font-mono text-[10px] text-muted-foreground tracking-widest", children: [
            "0",
            i + 1
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-foreground/85 leading-relaxed", children: r })
        ] }, i)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-stone-surface border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-28", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between mb-12 flex-wrap gap-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground", children: "(Representative Holdings)" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-3xl md:text-5xl font-extrabold tracking-tight text-brand", children: "Named, governed, on the record." })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground", children: "Disclosed under engagement · indicative" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "border border-border bg-background", children: [
        /* @__PURE__ */ jsxs("div", { className: "hidden md:grid grid-cols-12 gap-6 px-6 py-4 border-b border-border font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground", children: [
          /* @__PURE__ */ jsx("div", { className: "col-span-4", children: "Holding" }),
          /* @__PURE__ */ jsx("div", { className: "col-span-2", children: "Geography" }),
          /* @__PURE__ */ jsx("div", { className: "col-span-2", children: "Stake" }),
          /* @__PURE__ */ jsx("div", { className: "col-span-1", children: "Vintage" }),
          /* @__PURE__ */ jsx("div", { className: "col-span-1", children: "Status" }),
          /* @__PURE__ */ jsx("div", { className: "col-span-2", children: "Note" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "divide-y divide-border", children: c.holdings.map((h) => /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-5 hover:bg-stone-surface/40 transition-colors", children: [
          /* @__PURE__ */ jsx("div", { className: "md:col-span-4 font-display text-lg font-extrabold tracking-tight text-brand", children: h.name }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-2 text-sm text-foreground/75", children: h.geography }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-2 text-sm text-foreground/75", children: h.stake ?? "—" }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-1 font-mono text-[11px] text-muted-foreground", children: h.vintage }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-1", children: /* @__PURE__ */ jsx("span", { className: `px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] ${STATUS_TONE[h.status]}`, children: h.status }) }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-2 text-xs text-foreground/70 leading-relaxed", children: h.note })
        ] }, h.name)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-24 md:py-28 grid md:grid-cols-12 gap-12", children: [
      /* @__PURE__ */ jsx("div", { className: "md:col-span-4", children: /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground", children: "(Partners on this sleeve)" }) }),
      /* @__PURE__ */ jsx("div", { className: "md:col-span-8 grid sm:grid-cols-2 gap-px bg-border border border-border", children: c.partners.map((p) => /* @__PURE__ */ jsx("div", { className: "bg-background p-6", children: /* @__PURE__ */ jsx("div", { className: "font-display text-xl font-extrabold tracking-tight text-brand", children: p }) }, p)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-foreground text-background py-24 md:py-32", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-12 mb-12", children: [
        /* @__PURE__ */ jsx("div", { className: "md:col-span-4", children: /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.3em] text-background/60", children: "(Timeline)" }) }),
        /* @__PURE__ */ jsx("div", { className: "md:col-span-8", children: /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.05]", children: "A long arc, marked by quiet milestones." }) })
      ] }),
      /* @__PURE__ */ jsx("ol", { className: "border-t border-background/15", children: c.timeline.map((m) => /* @__PURE__ */ jsxs("li", { className: "grid md:grid-cols-12 gap-6 py-8 border-b border-background/15", children: [
        /* @__PURE__ */ jsx("div", { className: "md:col-span-3 font-mono text-[11px] uppercase tracking-[0.25em] text-background/60", children: m.year }),
        /* @__PURE__ */ jsx("div", { className: "md:col-span-9 text-lg text-background/90 leading-relaxed", children: m.event })
      ] }, m.year + m.event)) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-[1400px] mx-auto px-6 py-24", children: [
      /* @__PURE__ */ jsx("div", { className: "font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-8", children: "(Other Sleeves)" }),
      /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border", children: PORTFOLIO.filter((p) => p.slug !== c.slug).map((p) => /* @__PURE__ */ jsxs(Link, { to: "/investments/$slug", params: {
        slug: p.slug
      }, className: "group bg-background p-6 hover:bg-stone-surface/40 transition-colors", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-baseline justify-between", children: [
          /* @__PURE__ */ jsxs("span", { className: "font-display text-3xl font-extrabold tracking-tighter text-brand", children: [
            p.code,
            "."
          ] }),
          /* @__PURE__ */ jsx("span", { className: "font-mono text-[10px] uppercase tracking-widest text-muted-foreground group-hover:text-brand", children: "→" })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "mt-4 font-display text-lg font-bold tracking-tight", children: p.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs text-muted-foreground leading-relaxed", children: p.tagline })
      ] }, p.slug)) })
    ] })
  ] });
}
function Meta({
  k,
  v
}) {
  return /* @__PURE__ */ jsxs("div", { className: "border-t border-background/15 pt-3", children: [
    /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-background/60", children: k }),
    /* @__PURE__ */ jsx("div", { className: "mt-1 font-display text-base font-bold tracking-tight", children: v })
  ] });
}
export {
  CasePage as component
};
