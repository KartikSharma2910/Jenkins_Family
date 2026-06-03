import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm } from "@/components/InquiryForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Jenkins Family Office GmbH" },
      { name: "description", content: "Confidential inquiries to Jenkins Family Office GmbH. Brügglistrasse 2, 8852 Altendorf, Switzerland." },
      { property: "og:title", content: "Contact — Jenkins Family Office" },
      { property: "og:description", content: "Confidential inquiries — Brügglistrasse 2, 8852 Altendorf, Switzerland." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-32 pb-20 animate-fade-up">
        <div className="max-w-[850px] space-y-10">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em]">
            (Engagement)
          </span>
          <h1 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-[1.0] text-balance">
            Inquiries are received in confidence.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty max-w-[60ch]">
            We respond personally to every approach. Submit a short context below — a principal will respond within two Swiss business days.
          </p>
        </div>
      </section>

      <section className="bg-stone-surface py-24 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <h2 className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-6">
              Private Inquiry
            </h2>
            <InquiryForm />
          </div>

          <div className="md:col-span-5 md:border-l md:border-border md:pl-12 space-y-10">
            <div>
              <h2 className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-6">
                Secure Channel
              </h2>
              <a
                href="mailto:inquiry@jenkins-fo.ch"
                className="text-2xl md:text-3xl font-display font-extrabold tracking-tight underline underline-offset-8 decoration-border hover:text-brand transition-colors break-all"
              >
                inquiry@jenkins-fo.ch
              </a>
            </div>
            <div>
              <h2 className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-6">
                Registered Office
              </h2>
              <address className="not-italic text-xl md:text-2xl font-display font-bold tracking-tight leading-snug">
                Brügglistrasse 2<br />
                8852 Altendorf<br />
                Canton of Schwyz, Switzerland
              </address>
            </div>
            <div>
              <h3 className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-4">
                Engagement Protocol
              </h3>
              <ol className="space-y-4 text-muted-foreground">
                <li className="flex gap-4"><span className="font-mono text-foreground text-sm">01</span><span>Initial inquiry by introduction or referral.</span></li>
                <li className="flex gap-4"><span className="font-mono text-foreground text-sm">02</span><span>Mutual acquaintance call under NDA.</span></li>
                <li className="flex gap-4"><span className="font-mono text-foreground text-sm">03</span><span>Mandate scoping at our Altendorf office.</span></li>
                <li className="flex gap-4"><span className="font-mono text-foreground text-sm">04</span><span>Engagement letter and onboarding.</span></li>
              </ol>
            </div>
            <div className="border-t border-border pt-6 text-xs text-muted-foreground leading-relaxed">
              All correspondence is treated as confidential and processed in accordance with our <a href="/privacy" className="underline text-brand">Privacy Policy</a>. We do not market, sell or share inquiry data.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
