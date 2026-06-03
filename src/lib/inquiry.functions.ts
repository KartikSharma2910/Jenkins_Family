import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const InquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(120),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("A valid email is required.").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  jurisdiction: z.string().trim().max(80).optional().or(z.literal("")),
  interest: z.enum([
    "asset-advisory",
    "family-office",
    "succession",
    "co-investment",
    "media",
    "other",
  ]),
  message: z.string().trim().min(20, "Please add a short context (20+ chars).").max(4000),
  // Spam protection
  website: z.string().max(0, "Bot detected.").optional().or(z.literal("")), // honeypot
  startedAt: z.number(),
});

export type InquiryInput = z.input<typeof InquirySchema>;

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => InquirySchema.parse(data))
  .handler(async ({ data }) => {
    // Time-trap: real users take >2 seconds to fill the form.
    const elapsedMs = Date.now() - data.startedAt;
    if (elapsedMs < 2000) {
      return { ok: false as const, error: "Submission discarded." };
    }
    // Honeypot
    if (data.website && data.website.length > 0) {
      return { ok: false as const, error: "Submission discarded." };
    }

    const ref = `JFO-${Date.now().toString(36).toUpperCase()}`;

    // Structured server log — surfaced via server-function-logs.
    // When Lovable Cloud / Lovable Emails / a CRM connector (HubSpot, Brevo,
    // Resend, etc.) is enabled, dispatch the same payload there.
    console.log(
      JSON.stringify({
        type: "inquiry.received",
        ref,
        receivedAt: new Date().toISOString(),
        elapsedMs,
        name: data.name,
        organisation: data.organisation || null,
        email: data.email,
        phone: data.phone || null,
        jurisdiction: data.jurisdiction || null,
        interest: data.interest,
        message: data.message,
      }),
    );

    return { ok: true as const, ref };
  });
