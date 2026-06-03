import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitInquiry } from "@/lib/inquiry.functions";

type Status = "idle" | "submitting" | "ok" | "error";

const INTERESTS = [
  { v: "asset-advisory", l: "Asset Advisory" },
  { v: "family-office", l: "Family Office Services" },
  { v: "succession", l: "Succession & Transition" },
  { v: "co-investment", l: "Co-Investment" },
  { v: "media", l: "Media / Press" },
  { v: "other", l: "Other" },
] as const;

export function InquiryForm() {
  const submit = useServerFn(submitInquiry);
  const startedAt = useMemo(() => Date.now(), []);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      organisation: String(fd.get("organisation") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      jurisdiction: String(fd.get("jurisdiction") || ""),
      interest: String(fd.get("interest") || "asset-advisory") as
        (typeof INTERESTS)[number]["v"],
      message: String(fd.get("message") || ""),
      website: String(fd.get("website") || ""),
      startedAt,
    };

    // Client-side checks (mirror server schema)
    const next: Record<string, string> = {};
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
        (e.target as HTMLFormElement).reset();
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
    return (
      <div className="border border-border bg-background p-10 md:p-14">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">(Received)</div>
        <h3 className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-tight text-brand">
          Your message has reached the office.
        </h3>
        <p className="mt-5 text-foreground/80 leading-relaxed max-w-[60ch]">
          A principal will respond personally within two Swiss business days. All correspondence is held in confidence.
        </p>
        <div className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          Reference · <span className="text-brand">{reference}</span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-border bg-background p-8 md:p-10 space-y-6">
      {/* honeypot — kept out of tab order & off-screen for screen-readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Full name" name="name" required error={errors.name} autoComplete="name" />
        <Field label="Organisation" name="organisation" autoComplete="organization" />
        <Field label="Email" name="email" type="email" required error={errors.email} autoComplete="email" />
        <Field label="Telephone" name="phone" type="tel" autoComplete="tel" />
        <Field label="Jurisdiction" name="jurisdiction" placeholder="e.g. Switzerland, India, UAE" />
        <SelectField label="Nature of inquiry" name="interest" options={INTERESTS} />
      </div>

      <div className="space-y-2">
        <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground" htmlFor="message">
          Context
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={4000}
          className="w-full border border-border bg-background px-4 py-3 text-sm leading-relaxed focus:outline-none focus:border-brand"
          placeholder="A brief outline of your situation, mandate or the introduction made on your behalf."
        />
        {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
      </div>

      <div className="flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
        <input id="consent" name="consent" type="checkbox" required className="mt-1 accent-brand" />
        <label htmlFor="consent">
          I have read the <a className="underline text-brand" href="/privacy">Privacy Policy</a> and consent to Jenkins Family Office GmbH processing my personal data to respond to this inquiry. No marketing.
        </label>
      </div>

      {serverError && (
        <div className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">{serverError}</div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border">
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          TLS · Honeypot · Rate-limited
        </div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-3 bg-brand text-brand-foreground px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em] disabled:opacity-60"
        >
          {status === "submitting" ? "Transmitting…" : "Transmit Inquiry →"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brand"
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: readonly { v: string; l: string }[];
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brand"
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
    </div>
  );
}
