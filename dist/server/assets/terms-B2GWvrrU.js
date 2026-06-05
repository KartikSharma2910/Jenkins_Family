import { jsxs, jsx } from "react/jsx-runtime";
import { L as LegalShell } from "./LegalShell-Bd4AeLOv.js";
import "@tanstack/react-router";
function TermsPage() {
  return /* @__PURE__ */ jsxs(LegalShell, { eyebrow: "(Compliance · 02)", title: "Terms & Disclaimer", updated: "Effective 13 November 2025", children: [
    /* @__PURE__ */ jsx(Section, { n: "01", title: "Identification", children: /* @__PURE__ */ jsxs("p", { children: [
      "This website is published by ",
      /* @__PURE__ */ jsx("strong", { children: "Jenkins Family Office GmbH" }),
      ", a Swiss limited liability company (GmbH) registered in the Commercial Register of the Canton of Schwyz, with its registered office at Brügglistrasse 2, 8852 Altendorf, Switzerland."
    ] }) }),
    /* @__PURE__ */ jsx(Section, { n: "02", title: "Regulatory status", children: /* @__PURE__ */ jsx("p", { children: "Jenkins Family Office GmbH provides advisory and ancillary services in connection with the acquisition, management and disposal of private family wealth. The firm expressly excludes activities requiring a licence under Swiss financial-market legislation (FinSA, FinIA, CISA, BankA, AMLA), including any activity reserved to entities supervised by FINMA." }) }),
    /* @__PURE__ */ jsx(Section, { n: "03", title: "No offer or solicitation", children: /* @__PURE__ */ jsx("p", { children: "The content of this website is provided for information only. It does not constitute an offer, solicitation, recommendation, advice or invitation to enter into any transaction, to subscribe to any security or financial instrument, or to engage in any investment activity in any jurisdiction." }) }),
    /* @__PURE__ */ jsx(Section, { n: "04", title: "No client relationship", children: /* @__PURE__ */ jsx("p", { children: "Use of this website does not create a client relationship. A mandate exists only upon execution of a written engagement letter signed by both parties." }) }),
    /* @__PURE__ */ jsx(Section, { n: "05", title: "Forward-looking statements", children: /* @__PURE__ */ jsx("p", { children: "Statements regarding strategy, allocation, returns, holding horizon or portfolio composition are forward-looking and inherently uncertain. Past performance and prior engagements are not indicative of future results." }) }),
    /* @__PURE__ */ jsx(Section, { n: "06", title: "Intellectual property", children: /* @__PURE__ */ jsx("p", { children: "All text, layout, design elements, marks and images on this site are the property of Jenkins Family Office GmbH or its licensors and are protected under Swiss copyright and trademark law. Reproduction in whole or in part is prohibited without prior written consent." }) }),
    /* @__PURE__ */ jsx(Section, { n: "07", title: "Limitation of liability", children: /* @__PURE__ */ jsx("p", { children: "To the maximum extent permitted by Swiss law, Jenkins Family Office GmbH excludes liability for any direct, indirect or consequential loss arising from access to, reliance upon, or inability to access this website. Hyperlinks to third-party sites are provided for convenience and imply no endorsement." }) }),
    /* @__PURE__ */ jsx(Section, { n: "08", title: "Governing law & jurisdiction", children: /* @__PURE__ */ jsx("p", { children: "These terms are governed by Swiss substantive law, excluding conflict-of-law rules. Exclusive jurisdiction lies with the ordinary courts of the Canton of Schwyz, subject to any mandatory consumer-protection law of the user's domicile." }) })
  ] });
}
function Section({
  n,
  title,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-12 gap-8 py-10 border-t border-border", children: [
    /* @__PURE__ */ jsxs("div", { className: "md:col-span-3", children: [
      /* @__PURE__ */ jsxs("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: [
        "§ ",
        n
      ] }),
      /* @__PURE__ */ jsx("div", { className: "font-display text-xl font-extrabold tracking-tight text-brand mt-2", children: title })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "md:col-span-9 space-y-4 text-foreground/85 leading-relaxed", children })
  ] });
}
export {
  TermsPage as component
};
