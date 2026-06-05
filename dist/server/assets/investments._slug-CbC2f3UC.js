import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
const SplitNotFoundComponent = () => /* @__PURE__ */ jsxs("section", { className: "max-w-4xl mx-auto px-6 py-32 text-center", children: [
  /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: "(404)" }),
  /* @__PURE__ */ jsx("h1", { className: "mt-4 font-display text-4xl font-extrabold tracking-tight text-brand", children: "Case not found." }),
  /* @__PURE__ */ jsx(Link, { to: "/investments", className: "mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.25em] text-brand underline", children: "Back to Investment Focus →" })
] });
export {
  SplitNotFoundComponent as notFoundComponent
};
