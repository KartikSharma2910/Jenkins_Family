import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, notFound, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
const appCss = "/assets/styles-CKh1xf6j.css";
function SiteHeader() {
  return /* @__PURE__ */ jsx("nav", { className: "sticky top-0 z-50 w-full bg-background border-b border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-baseline gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "font-display font-extrabold tracking-tight text-2xl text-brand", children: "Jenkins" }),
      /* @__PURE__ */ jsx("span", { className: "font-display font-light text-[10px] text-brand/70 align-top", children: "®" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex gap-10 text-[11px] uppercase tracking-[0.22em] font-semibold text-brand/80", children: [
      /* @__PURE__ */ jsx(Link, { to: "/about", className: "hover:text-brand transition-colors", activeProps: { className: "text-brand" }, children: "About Us" }),
      /* @__PURE__ */ jsx(Link, { to: "/vision", className: "hover:text-brand transition-colors", activeProps: { className: "text-brand" }, children: "Vision" }),
      /* @__PURE__ */ jsx(Link, { to: "/investments", className: "hover:text-brand transition-colors", activeProps: { className: "text-brand" }, children: "Investments" }),
      /* @__PURE__ */ jsx(Link, { to: "/investments", className: "hover:text-brand transition-colors", activeProps: { className: "text-brand" }, children: "Asset Focus" }),
      /* @__PURE__ */ jsx(Link, { to: "/contact", className: "hover:text-brand transition-colors", activeProps: { className: "text-brand" }, children: "Engagement" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] font-medium text-brand/70", children: [
      /* @__PURE__ */ jsxs("a", { href: "mailto:inquiry@jenkins-fo.ch", className: "hidden md:inline-flex items-center gap-2 hover:text-brand", children: [
        /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-brand" }),
        "Client Login"
      ] }),
      /* @__PURE__ */ jsxs(Link, { to: "/contact", className: "hidden md:inline-flex items-center gap-2 hover:text-brand", children: [
        /* @__PURE__ */ jsx("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", children: /* @__PURE__ */ jsx("path", { d: "M2 3h8v6H2zM2 3l4 3 4-3", stroke: "currentColor", strokeWidth: "1.2" }) }),
        "Contact"
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "hidden md:inline-flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxs("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", children: [
          /* @__PURE__ */ jsx("circle", { cx: "6", cy: "6", r: "5", stroke: "currentColor", strokeWidth: "1" }),
          /* @__PURE__ */ jsx("path", { d: "M1 6h10M6 1c2 1.5 2 8.5 0 10M6 1c-2 1.5-2 8.5 0 10", stroke: "currentColor", strokeWidth: "1" })
        ] }),
        "EN"
      ] })
    ] })
  ] }) });
}
function SiteFooter() {
  return /* @__PURE__ */ jsx("footer", { className: "bg-background pt-32 pb-12 border-t border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-12 pb-24", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-6", children: [
        /* @__PURE__ */ jsx("h4", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-8", children: "Connect" }),
        /* @__PURE__ */ jsx(
          "a",
          {
            href: "mailto:inquiry@jenkins-fo.ch",
            className: "text-3xl md:text-4xl font-display font-bold tracking-tight hover:text-brand transition-colors underline underline-offset-8 decoration-border break-all",
            children: "inquiry@jenkins-fo.ch"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-3", children: [
        /* @__PURE__ */ jsx("h4", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-8", children: "Office" }),
        /* @__PURE__ */ jsxs("address", { className: "not-italic text-base leading-relaxed", children: [
          "Brügglistrasse 2",
          /* @__PURE__ */ jsx("br", {}),
          "8852 Altendorf",
          /* @__PURE__ */ jsx("br", {}),
          "Switzerland"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-3", children: [
        /* @__PURE__ */ jsx("h4", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-8", children: "Compliance" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-base", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/privacy", className: "hover:text-brand", children: "Privacy Policy" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/terms", className: "hover:text-brand", children: "Terms & Disclaimer" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/cookies", className: "hover:text-brand", children: "Cookie Notice" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/contact", className: "hover:text-brand", children: "Contact" }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "text-[10px] font-mono text-muted-foreground uppercase tracking-widest", children: "© 2025 Jenkins Family Office GmbH · Brügglistrasse 2, 8852 Altendorf · CHE-pending" }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-8 text-[10px] font-mono text-muted-foreground uppercase tracking-widest", children: [
        /* @__PURE__ */ jsx(Link, { to: "/privacy", className: "hover:text-foreground", children: "Privacy" }),
        /* @__PURE__ */ jsx(Link, { to: "/terms", className: "hover:text-foreground", children: "Terms" }),
        /* @__PURE__ */ jsx(Link, { to: "/cookies", className: "hover:text-foreground", children: "Cookies" })
      ] })
    ] })
  ] }) });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Jenkins Family Office GmbH — Altendorf, Switzerland" },
      { name: "description", content: "A Swiss family office providing discreet advisory services for the acquisition, management, and disposal of domestic and foreign assets." },
      { property: "og:title", content: "Jenkins Family Office GmbH" },
      { property: "og:description", content: "Disciplined Swiss asset management. Founded 2025 in Altendorf, Canton of Schwyz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen flex-col", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsx(Outlet, {}) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] }) });
}
const $$splitComponentImporter$8 = () => import("./vision-BHv-H0eS.js");
const Route$8 = createFileRoute("/vision")({
  head: () => ({
    meta: [{
      title: "Vision & Doctrine — Jenkins Family Office GmbH"
    }, {
      name: "description",
      content: "Our doctrine: bridging traditional Swiss wealth preservation with modern institutional agility. Bringing new ideas into operational reality."
    }, {
      property: "og:title",
      content: "Vision — Jenkins Family Office"
    }, {
      property: "og:description",
      content: "How we bring new ideas to life through disciplined Swiss capital."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./terms-B2GWvrrU.js");
const Route$7 = createFileRoute("/terms")({
  head: () => ({
    meta: [{
      title: "Terms & Disclaimer — Jenkins Family Office GmbH"
    }, {
      name: "description",
      content: "Terms of use, regulatory disclaimer and limitation of liability for the Jenkins Family Office GmbH website."
    }, {
      property: "og:title",
      content: "Terms & Disclaimer — Jenkins Family Office"
    }, {
      property: "og:description",
      content: "Terms of use and regulatory disclaimer."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./privacy-uDt4xXaC.js");
const Route$6 = createFileRoute("/privacy")({
  head: () => ({
    meta: [{
      title: "Privacy Policy — Jenkins Family Office GmbH"
    }, {
      name: "description",
      content: "How Jenkins Family Office GmbH collects, processes and protects personal data under Swiss FADP and EU GDPR."
    }, {
      property: "og:title",
      content: "Privacy Policy — Jenkins Family Office"
    }, {
      property: "og:description",
      content: "Personal data handling under Swiss FADP and EU GDPR."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./investments-3f11VRc4.js");
const Route$5 = createFileRoute("/investments")({
  head: () => ({
    meta: [{
      title: "Investment Focus — Jenkins Family Office GmbH"
    }, {
      name: "description",
      content: "Strategic asset advisory for domestic and foreign portfolios: acquisition, management, and disposal of all categories of assets under Swiss jurisdiction."
    }, {
      property: "og:title",
      content: "Investment Focus — Jenkins Family Office"
    }, {
      property: "og:description",
      content: "Acquisition, management, and disposal advisory across domestic and foreign assets."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./cookies-B9F92JG0.js");
const Route$4 = createFileRoute("/cookies")({
  head: () => ({
    meta: [{
      title: "Cookie Notice — Jenkins Family Office GmbH"
    }, {
      name: "description",
      content: "Cookie usage on the Jenkins Family Office GmbH website."
    }, {
      property: "og:title",
      content: "Cookie Notice — Jenkins Family Office"
    }, {
      property: "og:description",
      content: "Strictly necessary cookies only."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./contact-DoGcOsFT.js");
const Route$3 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — Jenkins Family Office GmbH"
    }, {
      name: "description",
      content: "Confidential inquiries to Jenkins Family Office GmbH. Brügglistrasse 2, 8852 Altendorf, Switzerland."
    }, {
      property: "og:title",
      content: "Contact — Jenkins Family Office"
    }, {
      property: "og:description",
      content: "Confidential inquiries — Brügglistrasse 2, 8852 Altendorf, Switzerland."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./about-Fu0DeY2W.js");
const Route$2 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About — Jenkins Family Office GmbH"
    }, {
      name: "description",
      content: "Founded November 2025 in Altendorf, Canton of Schwyz. A Swiss limited liability company providing private asset advisory."
    }, {
      property: "og:title",
      content: "About — Jenkins Family Office"
    }, {
      property: "og:description",
      content: "A Swiss GmbH founded in 2025, headquartered in Altendorf, Canton of Schwyz."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-Byom6nGV.js");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Jenkins Family Office GmbH — A Private Swiss Family Office"
    }, {
      name: "description",
      content: "Jenkins Family Office GmbH — a private Swiss family office in Altendorf, Schwyz. Patient capital, multi-generational stewardship, and the disciplined acquisition, management, and disposal of domestic and foreign assets."
    }, {
      property: "og:title",
      content: "Jenkins Family Office GmbH"
    }, {
      property: "og:description",
      content: "Patient capital. Multi-generational stewardship. A private Swiss family office in Altendorf."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const PORTFOLIO = [
  {
    slug: "operating-businesses",
    code: "01",
    sector: "Operating Businesses",
    title: "Operating Businesses",
    tagline: "Founder-led companies, held over decades — not fund cycles.",
    thesis: "Concentrated direct ownership in cash-generative, mid-market businesses where governance and patience compound faster than capital.",
    rationale: [
      "Permanent capital structure removes the exit clock that distorts founder behaviour.",
      "Sourcing through DJ Partners in India and operator networks in the DACH region produces proprietary, off-market flow.",
      "Governance bench installed at acquisition; quarterly written reviews against a ten-year operating plan."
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
      { name: "Obersee Hospitality", geography: "Lake Zürich, CH", stake: "Operating", vintage: "MMXXV", status: "Stewarded", note: "Single-asset hospitality operation held with Alpine Operating Group." }
    ],
    timeline: [
      { year: "2025 · Q4", event: "Mandate formation; DJ Partners (India) appointed as operating partner for the Indian sleeve." },
      { year: "2026 · H1", event: "First two Indian acquisitions targeted; Swiss succession buy-in closes." },
      { year: "2027–2030", event: "Operating phase: governance bench, capex programme, bolt-on roll-ups." },
      { year: "2035+", event: "Eligibility for partial transition: family succession, foundation gift or strategic sale." }
    ]
  },
  {
    slug: "real-assets",
    code: "02",
    sector: "Real Assets",
    title: "Real Assets",
    tagline: "Land, buildings and productive infrastructure — indexed, scarce, owned.",
    thesis: "Direct ownership of Swiss real estate, alpine land and infrastructure-adjacent assets selected for inflation linkage, cash yield and intergenerational durability.",
    rationale: [
      "Swiss domicile gives currency stability, low political risk and strong property-rights regime.",
      "Alpine land and rural holdings provide scarcity, optionality and a non-financial store of value.",
      "Held unlevered or with conservative LTV; rental income covenants reviewed annually."
    ],
    partners: ["Alpine Operating Group", "Helvetia Trust Counsel", "Schwyz Cantonal Counsel"],
    geography: "Switzerland (primary) · selective DACH",
    weightTarget: "22% (indicative)",
    horizon: "Generational",
    riskPosture: "Low leverage, yield-anchored",
    holdings: [
      { name: "Obersee Residential Block", geography: "Altendorf, CH", stake: "Freehold", vintage: "MMXXV", status: "Active", note: "Multi-tenant residential asset adjacent to the firm's registered office." },
      { name: "Schwyz Alpine Parcel", geography: "Canton Schwyz, CH", stake: "Freehold", vintage: "MMXXV", status: "Stewarded", note: "Held land parcel; no development pressure, long-horizon optionality." },
      { name: "Zürichsee Mixed-Use", geography: "Lake Zürich, CH", stake: "Co-investment", vintage: "MMXXVI", status: "Pipeline", note: "Mixed-use asset under exclusivity with Obersee Capital Bench." }
    ],
    timeline: [
      { year: "2025 · Q4", event: "First Swiss freehold acquisition completed; long-form mandate signed with Alpine Operating Group." },
      { year: "2026", event: "Build out of two further freehold assets and one alpine parcel." },
      { year: "2027+", event: "Annual re-underwriting; selective recycling of lower-conviction assets." }
    ]
  },
  {
    slug: "private-credit",
    code: "03",
    sector: "Private Credit",
    title: "Private Credit",
    tagline: "Senior, secured, relationship-priced. Patient, not opportunistic.",
    thesis: "Direct lending to known counterparties — founders, operators and adjacent families — at the senior and unitranche of the capital stack across CHF, EUR, USD and INR.",
    rationale: [
      "Yield is captured by underwriting and structure, not by leverage or beta.",
      "All credit is named, covenanted and quarterly reviewed; no blind-pool exposure.",
      "Cross-border execution coordinated with Helvetia Trust Counsel and DJ Partners for Indian transactions."
    ],
    partners: ["Helvetia Trust Counsel", "DJ Partners (India)", "Schwyz Cantonal Counsel"],
    geography: "Switzerland · EU · India",
    weightTarget: "14% (indicative)",
    horizon: "3–7 years per facility",
    riskPosture: "Senior secured, covenanted",
    holdings: [
      { name: "Facility I — Industrial", geography: "DE", stake: "Senior secured", vintage: "MMXXV", status: "Active", note: "Unitranche loan to a German industrial counterparty introduced through the operating network." },
      { name: "Facility II — Consumer", geography: "IN (INR)", stake: "Mezzanine", vintage: "MMXXVI", status: "Pipeline", note: "Rupee-denominated structured facility sourced with DJ Partners." }
    ],
    timeline: [
      { year: "2025 · Q4", event: "First senior facility funded; documentation standardised under Swiss law where possible." },
      { year: "2026", event: "Selective expansion in DACH and India; FX hedging policy formalised." },
      { year: "Ongoing", event: "Quarterly covenant review; facility-by-facility extension or amortisation." }
    ]
  },
  {
    slug: "public-markets",
    code: "04",
    sector: "Public Markets",
    title: "Public Markets",
    tagline: "Concentrated quality. Index when honest, conviction when paid.",
    thesis: "A concentrated portfolio of listed equity and sovereign credit — held for compounders, defensive sovereigns and tactical liquidity, with no benchmark fetish.",
    rationale: [
      "Equity sleeve is a short list of high-quality global compounders selected on durable return-on-capital.",
      "Duration and sovereign credit calibrated against the firm's reserve policy, not against a benchmark.",
      "Cash and short-duration paper held as optionality, not as a residual."
    ],
    partners: ["Internal investment committee", "Independent custodian (Swiss)"],
    geography: "Global",
    weightTarget: "18% (indicative)",
    horizon: "5–15 years (core)",
    riskPosture: "Concentrated, low turnover",
    holdings: [
      { name: "Quality Compounder Sleeve", geography: "Global", vintage: "MMXXV", status: "Active", note: "Short list of high-ROIC franchises; weights re-underwritten annually." },
      { name: "Sovereign Duration", geography: "CH · US · DE", vintage: "MMXXV", status: "Active", note: "Defensive duration alongside the strategic reserve." }
    ],
    timeline: [
      { year: "2025 · Q4", event: "Concentrated equity sleeve initiated; custodian onboarded under Swiss law." },
      { year: "Annual", event: "Letter to principals; written re-underwriting of each name held." }
    ]
  },
  {
    slug: "venture-growth",
    code: "05",
    sector: "Venture & Growth",
    title: "Venture & Growth",
    tagline: "Selective early-stage exposure via IC Combinator.",
    thesis: "A small, ring-fenced allocation to early-stage and growth companies, sourced through our association with IC Combinator and from operator-led primary rounds.",
    rationale: [
      "Access to founder-led primary rounds via the IC Combinator cohort programme.",
      "Underwriting discipline applied to founder, market and capital efficiency — no sectoral fashion.",
      "Position-sized for asymmetry; total sleeve capped to protect the wider estate."
    ],
    partners: ["IC Combinator (Zürich · Singapore)", "Select angel co-investors", "DJ Partners (India)"],
    geography: "Switzerland · India · Singapore · selective US",
    weightTarget: "10% (indicative cap)",
    horizon: "7–12 years",
    riskPosture: "Asymmetric, position-capped",
    holdings: [
      { name: "IC Combinator Cohort — Series A pack", geography: "Multi", vintage: "MMXXV", status: "Active", note: "Pro-rata participation across selected cohort companies." },
      { name: "Direct: Indian SaaS primary", geography: "Bengaluru, IN", vintage: "MMXXVI", status: "Pipeline", note: "Co-led with DJ Partners; founder-led Series A under exclusivity." },
      { name: "Direct: Swiss deep-tech", geography: "Zürich, CH", vintage: "MMXXVI", status: "Pipeline", note: "Spin-out from a Swiss research institute, primary cheque." }
    ],
    timeline: [
      { year: "2025 · Q4", event: "Venture association with IC Combinator activated; first cohort allocation drawn." },
      { year: "2026", event: "2–4 direct primary cheques alongside IC Combinator and DJ Partners." },
      { year: "2030+", event: "Selective secondary liquidity; reinvestment ring-fenced to the same cap." }
    ]
  },
  {
    slug: "strategic-reserve",
    code: "06",
    sector: "Strategic Reserve",
    title: "Strategic Reserve",
    tagline: "Held not to optimise, but to remain free to act.",
    thesis: "A liquid reserve in CHF, USD and gold designed for optionality during dislocation and to underwrite the family's standing obligations regardless of the cycle.",
    rationale: [
      "Cash and short-duration sovereigns held with a Swiss custodian, multi-bank diversified.",
      "Physical gold component held in allocated, segregated Swiss vaulting.",
      "Reserve is the source of dry powder for special situations; never funded from credit lines."
    ],
    partners: ["Swiss custodian network", "Allocated Swiss vaulting partner"],
    geography: "Switzerland (custody)",
    weightTarget: "8% (floor; flex on dislocation)",
    horizon: "Perpetual",
    riskPosture: "Liquidity-first",
    holdings: [
      { name: "CHF Reserve", geography: "Switzerland", vintage: "MMXXV", status: "Active", note: "Multi-bank, on-shore CHF cash and short-bills." },
      { name: "USD Reserve", geography: "Switzerland", vintage: "MMXXV", status: "Active", note: "Short-duration T-bills; FX-natural for USD opportunities." },
      { name: "Allocated Gold", geography: "Switzerland", vintage: "MMXXV", status: "Stewarded", note: "Allocated, segregated bullion; audited annually." }
    ],
    timeline: [
      { year: "2025 · Q4", event: "Reserve policy ratified; custodian and vaulting partners onboarded." },
      { year: "Annual", event: "Liquidity, custody and counterparty review by the principals." }
    ]
  }
];
function getCaseBySlug(slug) {
  return PORTFOLIO.find((c) => c.slug === slug);
}
const $$splitComponentImporter = () => import("./investments._slug-CgjaqyQI.js");
const $$splitErrorComponentImporter = () => import("./investments._slug-ov-HSWJp.js");
const $$splitNotFoundComponentImporter = () => import("./investments._slug-CbC2f3UC.js");
const Route = createFileRoute("/investments/$slug")({
  loader: ({
    params
  }) => {
    const c = getCaseBySlug(params.slug);
    if (!c) throw notFound();
    return {
      case: c
    };
  },
  head: ({
    loaderData
  }) => ({
    meta: loaderData ? [{
      title: `${loaderData.case.title} — Investment Case · Jenkins Family Office`
    }, {
      name: "description",
      content: loaderData.case.tagline
    }, {
      property: "og:title",
      content: `${loaderData.case.title} — Jenkins Family Office`
    }, {
      property: "og:description",
      content: loaderData.case.tagline
    }] : []
  }),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const VisionRoute = Route$8.update({
  id: "/vision",
  path: "/vision",
  getParentRoute: () => Route$9
});
const TermsRoute = Route$7.update({
  id: "/terms",
  path: "/terms",
  getParentRoute: () => Route$9
});
const PrivacyRoute = Route$6.update({
  id: "/privacy",
  path: "/privacy",
  getParentRoute: () => Route$9
});
const InvestmentsRoute = Route$5.update({
  id: "/investments",
  path: "/investments",
  getParentRoute: () => Route$9
});
const CookiesRoute = Route$4.update({
  id: "/cookies",
  path: "/cookies",
  getParentRoute: () => Route$9
});
const ContactRoute = Route$3.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$9
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const InvestmentsSlugRoute = Route.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => InvestmentsRoute
});
const InvestmentsRouteChildren = {
  InvestmentsSlugRoute
};
const InvestmentsRouteWithChildren = InvestmentsRoute._addFileChildren(
  InvestmentsRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  ContactRoute,
  CookiesRoute,
  InvestmentsRoute: InvestmentsRouteWithChildren,
  PrivacyRoute,
  TermsRoute,
  VisionRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  PORTFOLIO as P,
  Route as R,
  router as r
};
