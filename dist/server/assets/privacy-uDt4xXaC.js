import { jsxs, jsx } from "react/jsx-runtime";
import { L as LegalShell } from "./LegalShell-Bd4AeLOv.js";
import "@tanstack/react-router";
function PrivacyPage() {
  return /* @__PURE__ */ jsxs(LegalShell, { eyebrow: "(Compliance · 01)", title: "Privacy Policy", updated: "Effective 13 November 2025", children: [
    /* @__PURE__ */ jsx(Section, { n: "01", title: "Controller", children: /* @__PURE__ */ jsxs("p", { children: [
      "The controller responsible for the processing of personal data on this site is ",
      /* @__PURE__ */ jsx("strong", { children: "Jenkins Family Office GmbH" }),
      ", Brügglistrasse 2, 8852 Altendorf, Canton of Schwyz, Switzerland. Inquiries: ",
      /* @__PURE__ */ jsx("a", { href: "mailto:inquiry@jenkins-fo.ch", className: "underline", children: "inquiry@jenkins-fo.ch" }),
      "."
    ] }) }),
    /* @__PURE__ */ jsx(Section, { n: "02", title: "Legal basis", children: /* @__PURE__ */ jsx("p", { children: "We process personal data in accordance with the Swiss Federal Act on Data Protection (FADP, revised 2023) and, where applicable, the EU General Data Protection Regulation (GDPR), Articles 6(1)(a)–(f). Processing is grounded in consent, contractual performance, legal obligation or our legitimate interest in running a discreet family-office practice." }) }),
    /* @__PURE__ */ jsx(Section, { n: "03", title: "Data we collect", children: /* @__PURE__ */ jsxs("ul", { children: [
      /* @__PURE__ */ jsx("li", { children: "Identification data voluntarily submitted via the inquiry form (name, organisation, email, phone, message)." }),
      /* @__PURE__ */ jsx("li", { children: "Technical log data automatically transmitted by your browser (IP, timestamp, user-agent), retained for 30 days for security purposes." }),
      /* @__PURE__ */ jsx("li", { children: "Correspondence held under our confidentiality protocol, retained for the duration of any subsequent engagement plus ten years (Swiss CO Art. 958f)." })
    ] }) }),
    /* @__PURE__ */ jsx(Section, { n: "04", title: "Purpose", children: /* @__PURE__ */ jsx("p", { children: "Personal data is processed solely to (a) respond to inquiries, (b) onboard mandates under engagement letter, (c) discharge regulatory obligations including anti-money-laundering due diligence, and (d) maintain operational security." }) }),
    /* @__PURE__ */ jsx(Section, { n: "05", title: "Transfer & hosting", children: /* @__PURE__ */ jsx("p", { children: "Data is hosted within Switzerland and the European Economic Area. Limited operational processors (email transmission, CRM, cloud infrastructure) are bound by data-processing agreements compliant with Swiss FADP Art. 16 and GDPR Art. 28. We do not transfer personal data to jurisdictions without adequate protection without contractual safeguards." }) }),
    /* @__PURE__ */ jsx(Section, { n: "06", title: "Your rights", children: /* @__PURE__ */ jsx("p", { children: "You may request access, rectification, deletion, restriction or portability of your personal data at any time. You may also withdraw consent and lodge a complaint with the Swiss Federal Data Protection and Information Commissioner (FDPIC) or your local supervisory authority." }) }),
    /* @__PURE__ */ jsx(Section, { n: "07", title: "Retention", children: /* @__PURE__ */ jsx("p", { children: "We retain personal data only as long as required to fulfil the purpose for which it was collected, or as required by Swiss commercial, fiscal and AML law." }) }),
    /* @__PURE__ */ jsx(Section, { n: "08", title: "Contact", children: /* @__PURE__ */ jsxs("p", { children: [
      "Data-protection inquiries: ",
      /* @__PURE__ */ jsx("a", { href: "mailto:privacy@jenkins-fo.ch", className: "underline", children: "privacy@jenkins-fo.ch" }),
      "."
    ] }) })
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
    /* @__PURE__ */ jsx("div", { className: "md:col-span-9 space-y-4 text-foreground/85 leading-relaxed [&_a]:text-brand [&_ul]:list-disc [&_ul]:pl-5 [&_ul_li]:my-2", children })
  ] });
}
export {
  PrivacyPage as component
};
