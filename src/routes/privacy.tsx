import { createFileRoute } from "@tanstack/react-router";
import { LegalShell } from "@/components/LegalShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Jenkins Family Office GmbH" },
      { name: "description", content: "How Jenkins Family Office GmbH collects, processes and protects personal data under Swiss FADP and EU GDPR." },
      { property: "og:title", content: "Privacy Policy — Jenkins Family Office" },
      { property: "og:description", content: "Personal data handling under Swiss FADP and EU GDPR." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalShell eyebrow="(Compliance · 01)" title="Privacy Policy" updated="Effective 13 November 2025">
      <Section n="01" title="Controller">
        <p>
          The controller responsible for the processing of personal data on this site is <strong>Jenkins Family Office GmbH</strong>, Brügglistrasse 2, 8852 Altendorf, Canton of Schwyz, Switzerland. Inquiries: <a href="mailto:inquiry@jenkins-fo.ch" className="underline">inquiry@jenkins-fo.ch</a>.
        </p>
      </Section>

      <Section n="02" title="Legal basis">
        <p>
          We process personal data in accordance with the Swiss Federal Act on Data Protection (FADP, revised 2023) and, where applicable, the EU General Data Protection Regulation (GDPR), Articles 6(1)(a)–(f). Processing is grounded in consent, contractual performance, legal obligation or our legitimate interest in running a discreet family-office practice.
        </p>
      </Section>

      <Section n="03" title="Data we collect">
        <ul>
          <li>Identification data voluntarily submitted via the inquiry form (name, organisation, email, phone, message).</li>
          <li>Technical log data automatically transmitted by your browser (IP, timestamp, user-agent), retained for 30 days for security purposes.</li>
          <li>Correspondence held under our confidentiality protocol, retained for the duration of any subsequent engagement plus ten years (Swiss CO Art. 958f).</li>
        </ul>
      </Section>

      <Section n="04" title="Purpose">
        <p>
          Personal data is processed solely to (a) respond to inquiries, (b) onboard mandates under engagement letter, (c) discharge regulatory obligations including anti-money-laundering due diligence, and (d) maintain operational security.
        </p>
      </Section>

      <Section n="05" title="Transfer & hosting">
        <p>
          Data is hosted within Switzerland and the European Economic Area. Limited operational processors (email transmission, CRM, cloud infrastructure) are bound by data-processing agreements compliant with Swiss FADP Art. 16 and GDPR Art. 28. We do not transfer personal data to jurisdictions without adequate protection without contractual safeguards.
        </p>
      </Section>

      <Section n="06" title="Your rights">
        <p>
          You may request access, rectification, deletion, restriction or portability of your personal data at any time. You may also withdraw consent and lodge a complaint with the Swiss Federal Data Protection and Information Commissioner (FDPIC) or your local supervisory authority.
        </p>
      </Section>

      <Section n="07" title="Retention">
        <p>
          We retain personal data only as long as required to fulfil the purpose for which it was collected, or as required by Swiss commercial, fiscal and AML law.
        </p>
      </Section>

      <Section n="08" title="Contact">
        <p>
          Data-protection inquiries: <a href="mailto:privacy@jenkins-fo.ch" className="underline">privacy@jenkins-fo.ch</a>.
        </p>
      </Section>
    </LegalShell>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-12 gap-8 py-10 border-t border-border">
      <div className="md:col-span-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">§ {n}</div>
        <div className="font-display text-xl font-extrabold tracking-tight text-brand mt-2">{title}</div>
      </div>
      <div className="md:col-span-9 space-y-4 text-foreground/85 leading-relaxed [&_a]:text-brand [&_ul]:list-disc [&_ul]:pl-5 [&_ul_li]:my-2">
        {children}
      </div>
    </div>
  );
}
