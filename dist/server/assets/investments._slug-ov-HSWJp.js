import { jsxs, jsx } from "react/jsx-runtime";
const SplitErrorComponent = ({
  error,
  reset
}) => /* @__PURE__ */ jsxs("section", { className: "max-w-4xl mx-auto px-6 py-32 text-center", children: [
  /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl font-bold text-destructive", children: "Something went wrong" }),
  /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: error.message }),
  /* @__PURE__ */ jsx("button", { onClick: reset, className: "mt-6 font-mono text-[11px] uppercase tracking-[0.25em] underline", children: "Retry" })
] });
export {
  SplitErrorComponent as errorComponent
};
