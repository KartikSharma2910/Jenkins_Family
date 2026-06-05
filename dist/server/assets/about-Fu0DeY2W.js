import { jsxs, Fragment, jsx } from "react/jsx-runtime";
const facts = [["Legal Form", "Gesellschaft mit beschränkter Haftung (GmbH)"], ["Founded", "13 November 2025"], ["Jurisdiction", "Canton of Schwyz, Switzerland"], ["Registered Office", "Brügglistrasse 2, 8852 Altendorf"], ["Mandate", "Private family asset advisory"], ["Licensing", "Excludes activities requiring FINMA license"]];
function AboutPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "max-w-7xl mx-auto px-6 pt-32 pb-24 animate-fade-up", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[850px] space-y-10", children: [
      /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]", children: "(About the Firm)" }),
      /* @__PURE__ */ jsx("h1", { className: "text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.0] text-balance", children: "A new Swiss firm with an old Swiss temperament." }),
      /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty max-w-[60ch]", children: "Established in late 2025, Jenkins Family Office GmbH was formed to serve a single purpose: the careful stewardship of family capital across generations and geographies." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-stone-surface py-24 md:py-32 border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]", children: "(Profile)" }),
        /* @__PURE__ */ jsx("p", { className: "text-lg leading-relaxed", children: "Jenkins Family Office GmbH operates under the rigorous standards of Swiss limited liability company law. The firm provides advisory and ancillary services related to the acquisition, management, and disposal of all categories of assets — domestic and foreign." }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Based in Altendorf, the firm serves as a private vehicle for the oversight of multi-asset family holdings, bridging traditional wealth preservation with modern institutional agility." }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground leading-relaxed", children: "The Swiss commercial register records our establishment on 13 November 2025. We are, by design, at the beginning of a long arc — and we measure ourselves accordingly." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "border-l border-border pl-8 md:pl-12 flex flex-col justify-center space-y-10", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-5xl md:text-6xl font-display font-extrabold tracking-tighter", children: "2025" }),
          /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase text-muted-foreground tracking-widest mt-2", children: "Founding Year" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-5xl md:text-6xl font-display font-extrabold tracking-tighter", children: "Altendorf" }),
          /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase text-muted-foreground tracking-widest mt-2", children: "Jurisdiction: SZ, CH" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-5xl md:text-6xl font-display font-extrabold tracking-tighter", children: "GmbH" }),
          /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase text-muted-foreground tracking-widest mt-2", children: "Legal Structure" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "max-w-7xl mx-auto px-6 py-32", children: [
      /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] block mb-12", children: "(Registry Facts)" }),
      /* @__PURE__ */ jsx("dl", { className: "divide-y divide-border border-y border-border", children: facts.map(([k, v]) => /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-4 py-6", children: [
        /* @__PURE__ */ jsx("dt", { className: "md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground", children: k }),
        /* @__PURE__ */ jsx("dd", { className: "md:col-span-8 text-lg", children: v })
      ] }, k)) })
    ] })
  ] });
}
export {
  AboutPage as component
};
