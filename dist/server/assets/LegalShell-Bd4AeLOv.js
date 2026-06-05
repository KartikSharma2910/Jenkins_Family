import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
function LegalShell({
  eyebrow,
  title,
  updated,
  children
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "bg-stone-surface border-b border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[1200px] mx-auto px-6 pt-28 pb-16 grid md:grid-cols-12 gap-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-8", children: [
        /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground", children: eyebrow }),
        /* @__PURE__ */ jsx("h1", { className: "mt-6 font-display text-5xl md:text-6xl font-extrabold tracking-tight text-brand leading-[1.0]", children: title }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: updated })
      ] }),
      /* @__PURE__ */ jsxs("nav", { className: "md:col-span-4 md:pt-4 flex flex-col gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-brand/70", children: [
        /* @__PURE__ */ jsx(Link, { to: "/privacy", className: "hover:text-brand", activeProps: { className: "text-brand" }, children: "→ Privacy Policy" }),
        /* @__PURE__ */ jsx(Link, { to: "/terms", className: "hover:text-brand", activeProps: { className: "text-brand" }, children: "→ Terms & Disclaimer" }),
        /* @__PURE__ */ jsx(Link, { to: "/cookies", className: "hover:text-brand", activeProps: { className: "text-brand" }, children: "→ Cookie Notice" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "max-w-[1200px] mx-auto px-6 py-12", children })
  ] });
}
export {
  LegalShell as L
};
