import { jsxs, jsx } from "react/jsx-runtime";
import { L as LegalShell } from "./LegalShell-Bd4AeLOv.js";
import "@tanstack/react-router";
function CookiesPage() {
  return /* @__PURE__ */ jsxs(LegalShell, { eyebrow: "(Compliance · 03)", title: "Cookie Notice", updated: "Effective 13 November 2025", children: [
    /* @__PURE__ */ jsx(Section, { n: "01", title: "Position", children: /* @__PURE__ */ jsx("p", { children: "Jenkins Family Office GmbH operates this website with restraint. We do not deploy advertising, behavioural-tracking or third-party analytics cookies. We use only what is strictly necessary to render the site and protect it against abuse." }) }),
    /* @__PURE__ */ jsx(Section, { n: "02", title: "Categories in use", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm border border-border", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-stone-surface text-left", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em]", children: "Cookie" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em]", children: "Purpose" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em]", children: "Duration" })
      ] }) }),
      /* @__PURE__ */ jsxs("tbody", { className: "[&_td]:px-4 [&_td]:py-3 [&_td]:border-t [&_td]:border-border [&_td]:align-top", children: [
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { className: "font-mono text-[11px]", children: "jfo_session" }),
          /* @__PURE__ */ jsx("td", { children: "Strictly necessary — maintains the security and integrity of the session." }),
          /* @__PURE__ */ jsx("td", { children: "Session" })
        ] }),
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { className: "font-mono text-[11px]", children: "jfo_csrf" }),
          /* @__PURE__ */ jsx("td", { children: "Strictly necessary — protects form submissions against cross-site forgery." }),
          /* @__PURE__ */ jsx("td", { children: "30 min" })
        ] }),
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { className: "font-mono text-[11px]", children: "jfo_consent" }),
          /* @__PURE__ */ jsx("td", { children: "Stores your acknowledgement of this notice so it is not shown again." }),
          /* @__PURE__ */ jsx("td", { children: "12 months" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(Section, { n: "03", title: "No tracking", children: /* @__PURE__ */ jsx("p", { children: "We do not use Google Analytics, Meta Pixel, advertising IDs, fingerprinting or cross-site trackers. Server logs are retained for 30 days for security purposes only and are not used for profiling." }) }),
    /* @__PURE__ */ jsx(Section, { n: "04", title: "Managing cookies", children: /* @__PURE__ */ jsx("p", { children: "All major browsers allow you to refuse, delete or be notified of cookies via their settings. Refusing strictly-necessary cookies may impair site functionality but not the security of your data." }) }),
    /* @__PURE__ */ jsx(Section, { n: "05", title: "Updates", children: /* @__PURE__ */ jsx("p", { children: "This notice may be updated to reflect changes in technology or law. The effective date is shown at the top of this page." }) })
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
  CookiesPage as component
};
