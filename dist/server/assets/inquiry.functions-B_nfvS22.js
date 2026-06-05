import { T as TSS_SERVER_FUNCTION, a as createServerFn } from "./server-C1fFsqJt.js";
import { z } from "zod";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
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
const submitInquiry_createServerFn_handler = createServerRpc({
  id: "ea4a58c1fca796a329d2985f8406ba6b2bc550b67755cccb8af5f03a8e563c51",
  name: "submitInquiry",
  filename: "src/lib/inquiry.functions.ts"
}, (opts) => submitInquiry.__executeServer(opts));
const submitInquiry = createServerFn({
  method: "POST"
}).inputValidator((data) => InquirySchema.parse(data)).handler(submitInquiry_createServerFn_handler, async ({
  data
}) => {
  const elapsedMs = Date.now() - data.startedAt;
  if (elapsedMs < 2e3) {
    return {
      ok: false,
      error: "Submission discarded."
    };
  }
  if (data.website && data.website.length > 0) {
    return {
      ok: false,
      error: "Submission discarded."
    };
  }
  const ref = `JFO-${Date.now().toString(36).toUpperCase()}`;
  console.log(JSON.stringify({
    type: "inquiry.received",
    ref,
    receivedAt: (/* @__PURE__ */ new Date()).toISOString(),
    elapsedMs,
    name: data.name,
    organisation: data.organisation || null,
    email: data.email,
    phone: data.phone || null,
    jurisdiction: data.jurisdiction || null,
    interest: data.interest,
    message: data.message
  }));
  return {
    ok: true,
    ref
  };
});
export {
  submitInquiry_createServerFn_handler
};
