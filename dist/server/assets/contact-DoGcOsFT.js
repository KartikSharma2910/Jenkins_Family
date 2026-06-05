import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import * as React from "react";
import { useMemo, useState } from "react";
import { useRouter, isRedirect } from "@tanstack/react-router";
import { T as TSS_SERVER_FUNCTION, g as getServerFnById, a as createServerFn } from "./server-C1fFsqJt.js";
import { z } from "zod";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
function useServerFn(serverFn) {
  const router = useRouter();
  return React.useCallback(async (...args) => {
    try {
      const res = await serverFn(...args);
      if (isRedirect(res)) throw res;
      return res;
    } catch (err) {
      if (isRedirect(err)) {
        err.options._fromLocation = router.stores.location.get();
        return router.navigate(router.resolveRedirect(err).options);
      }
      throw err;
    }
  }, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const InquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(120),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("A valid email is required.").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  jurisdiction: z.string().trim().max(80).optional().or(z.literal("")),
  interest: z.enum(["asset-advisory", "family-office", "succession", "co-investment", "media", "other"]),
  message: z.string().trim().min(20, "Please add a short context (20+ chars).").max(4e3),
  // Spam protection
  website: z.string().max(0, "Bot detected.").optional().or(z.literal("")),
  // honeypot
  startedAt: z.number()
});
const submitInquiry = createServerFn({
  method: "POST"
}).inputValidator((data) => InquirySchema.parse(data)).handler(createSsrRpc("ea4a58c1fca796a329d2985f8406ba6b2bc550b67755cccb8af5f03a8e563c51"));
const INTERESTS = [
  { v: "asset-advisory", l: "Asset Advisory" },
  { v: "family-office", l: "Family Office Services" },
  { v: "succession", l: "Succession & Transition" },
  { v: "co-investment", l: "Co-Investment" },
  { v: "media", l: "Media / Press" },
  { v: "other", l: "Other" }
];
function InquiryForm() {
  const submit = useServerFn(submitInquiry);
  const startedAt = useMemo(() => Date.now(), []);
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const [reference, setReference] = useState(null);
  const [serverError, setServerError] = useState(null);
  async function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      organisation: String(fd.get("organisation") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      jurisdiction: String(fd.get("jurisdiction") || ""),
      interest: String(fd.get("interest") || "asset-advisory"),
      message: String(fd.get("message") || ""),
      website: String(fd.get("website") || ""),
      startedAt
    };
    const next = {};
    if (payload.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)) next.email = "Valid email required.";
    if (payload.message.trim().length < 20) next.message = "Please add a short context (20+ chars).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStatus("submitting");
    setServerError(null);
    try {
      const res = await submit({ data: payload });
      if (res.ok) {
        setReference(res.ref);
        setStatus("ok");
        e.target.reset();
      } else {
        setServerError(res.error);
        setStatus("error");
      }
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Unexpected error.");
      setStatus("error");
    }
  }
  if (status === "ok" && reference) {
    return /* @__PURE__ */ jsxs("div", { className: "border border-border bg-background p-10 md:p-14", children: [
      /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: "(Received)" }),
      /* @__PURE__ */ jsx("h3", { className: "mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-tight text-brand", children: "Your message has reached the office." }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 text-foreground/80 leading-relaxed max-w-[60ch]", children: "A principal will respond personally within two Swiss business days. All correspondence is held in confidence." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground", children: [
        "Reference · ",
        /* @__PURE__ */ jsx("span", { className: "text-brand", children: reference })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "border border-border bg-background p-8 md:p-10 space-y-6", children: [
    /* @__PURE__ */ jsx("div", { "aria-hidden": "true", className: "absolute -left-[9999px] h-0 w-0 overflow-hidden", children: /* @__PURE__ */ jsxs("label", { children: [
      "Website",
      /* @__PURE__ */ jsx("input", { type: "text", name: "website", tabIndex: -1, autoComplete: "off" })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsx(Field, { label: "Full name", name: "name", required: true, error: errors.name, autoComplete: "name" }),
      /* @__PURE__ */ jsx(Field, { label: "Organisation", name: "organisation", autoComplete: "organization" }),
      /* @__PURE__ */ jsx(Field, { label: "Email", name: "email", type: "email", required: true, error: errors.email, autoComplete: "email" }),
      /* @__PURE__ */ jsx(Field, { label: "Telephone", name: "phone", type: "tel", autoComplete: "tel" }),
      /* @__PURE__ */ jsx(Field, { label: "Jurisdiction", name: "jurisdiction", placeholder: "e.g. Switzerland, India, UAE" }),
      /* @__PURE__ */ jsx(SelectField, { label: "Nature of inquiry", name: "interest", options: INTERESTS })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsx("label", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", htmlFor: "message", children: "Context" }),
      /* @__PURE__ */ jsx(
        "textarea",
        {
          id: "message",
          name: "message",
          rows: 6,
          required: true,
          maxLength: 4e3,
          className: "w-full border border-border bg-background px-4 py-3 text-sm leading-relaxed focus:outline-none focus:border-brand",
          placeholder: "A brief outline of your situation, mandate or the introduction made on your behalf."
        }
      ),
      errors.message && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: errors.message })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3 text-xs text-muted-foreground leading-relaxed", children: [
      /* @__PURE__ */ jsx("input", { id: "consent", name: "consent", type: "checkbox", required: true, className: "mt-1 accent-brand" }),
      /* @__PURE__ */ jsxs("label", { htmlFor: "consent", children: [
        "I have read the ",
        /* @__PURE__ */ jsx("a", { className: "underline text-brand", href: "/privacy", children: "Privacy Policy" }),
        " and consent to Jenkins Family Office GmbH processing my personal data to respond to this inquiry. No marketing."
      ] })
    ] }),
    serverError && /* @__PURE__ */ jsx("div", { className: "border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive", children: serverError }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border", children: [
      /* @__PURE__ */ jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground", children: "TLS · Honeypot · Rate-limited" }),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "submit",
          disabled: status === "submitting",
          className: "inline-flex items-center gap-3 bg-brand text-brand-foreground px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em] disabled:opacity-60",
          children: status === "submitting" ? "Transmitting…" : "Transmit Inquiry →"
        }
      )
    ] })
  ] });
}
function Field({
  label,
  name,
  type = "text",
  required,
  error,
  placeholder,
  autoComplete
}) {
  return /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxs("label", { htmlFor: name, className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: [
      label,
      " ",
      required && /* @__PURE__ */ jsx("span", { className: "text-brand", children: "*" })
    ] }),
    /* @__PURE__ */ jsx(
      "input",
      {
        id: name,
        name,
        type,
        required,
        placeholder,
        autoComplete,
        className: "w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brand"
      }
    ),
    error && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: error })
  ] });
}
function SelectField({
  label,
  name,
  options
}) {
  return /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsx("label", { htmlFor: name, className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: label }),
    /* @__PURE__ */ jsx(
      "select",
      {
        id: name,
        name,
        className: "w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brand",
        children: options.map((o) => /* @__PURE__ */ jsx("option", { value: o.v, children: o.l }, o.v))
      }
    )
  ] });
}
function ContactPage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("section", { className: "max-w-7xl mx-auto px-6 pt-32 pb-20 animate-fade-up", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[850px] space-y-10", children: [
      /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]", children: "(Engagement)" }),
      /* @__PURE__ */ jsx("h1", { className: "text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.0] text-balance", children: "Inquiries are received in confidence." }),
      /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty max-w-[60ch]", children: "We respond personally to every approach. Submit a short context below — a principal will respond within two Swiss business days." })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-stone-surface py-24 border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-7", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-6", children: "Private Inquiry" }),
        /* @__PURE__ */ jsx(InquiryForm, {})
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-5 md:border-l md:border-border md:pl-12 space-y-10", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-6", children: "Secure Channel" }),
          /* @__PURE__ */ jsx("a", { href: "mailto:inquiry@jenkins-fo.ch", className: "text-2xl md:text-3xl font-display font-extrabold tracking-tight underline underline-offset-8 decoration-border hover:text-brand transition-colors break-all", children: "inquiry@jenkins-fo.ch" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-6", children: "Registered Office" }),
          /* @__PURE__ */ jsxs("address", { className: "not-italic text-xl md:text-2xl font-display font-bold tracking-tight leading-snug", children: [
            "Brügglistrasse 2",
            /* @__PURE__ */ jsx("br", {}),
            "8852 Altendorf",
            /* @__PURE__ */ jsx("br", {}),
            "Canton of Schwyz, Switzerland"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-4", children: "Engagement Protocol" }),
          /* @__PURE__ */ jsxs("ol", { className: "space-y-4 text-muted-foreground", children: [
            /* @__PURE__ */ jsxs("li", { className: "flex gap-4", children: [
              /* @__PURE__ */ jsx("span", { className: "font-mono text-foreground text-sm", children: "01" }),
              /* @__PURE__ */ jsx("span", { children: "Initial inquiry by introduction or referral." })
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex gap-4", children: [
              /* @__PURE__ */ jsx("span", { className: "font-mono text-foreground text-sm", children: "02" }),
              /* @__PURE__ */ jsx("span", { children: "Mutual acquaintance call under NDA." })
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex gap-4", children: [
              /* @__PURE__ */ jsx("span", { className: "font-mono text-foreground text-sm", children: "03" }),
              /* @__PURE__ */ jsx("span", { children: "Mandate scoping at our Altendorf office." })
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex gap-4", children: [
              /* @__PURE__ */ jsx("span", { className: "font-mono text-foreground text-sm", children: "04" }),
              /* @__PURE__ */ jsx("span", { children: "Engagement letter and onboarding." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-t border-border pt-6 text-xs text-muted-foreground leading-relaxed", children: [
          "All correspondence is treated as confidential and processed in accordance with our ",
          /* @__PURE__ */ jsx("a", { href: "/privacy", className: "underline text-brand", children: "Privacy Policy" }),
          ". We do not market, sell or share inquiry data."
        ] })
      ] })
    ] }) })
  ] });
}
export {
  ContactPage as component
};
