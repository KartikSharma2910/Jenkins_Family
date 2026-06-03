import { createFileRoute } from "@tanstack/react-router";
import { LegalShell } from "@/components/LegalShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Disclaimer — Jenkins Family Office GmbH" },
      { name: "description", content: "Terms of use, regulatory disclaimer and limitation of liability for the Jenkins Family Office GmbH website." },
      { property: "og:title", content: "Terms & Disclaimer — Jenkins Family Office" },
      { property: "og:description", content: "Terms of use and regulatory disclaimer." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalShell eyebrow="(Compliance · 02)" title="Terms & Disclaimer" updated="Effective 13 November 2025">
      <Section n="01" title="Identification">
        <p>
          This website is published by <strong>Jenkins Family Office GmbH</strong>, a Swiss limited liability company (GmbH) registered in the Commercial Register of the Canton of Schwyz, with its registered office at Brügglistrasse 2, 8852 Altendorf, Switzerland.
        </p>
      </Section>

      <Section n="02" title="Regulatory status">
        <p>
          Jenkins Family Office GmbH provides advisory and ancillary services in connection with the acquisition, management and disposal of private family wealth. The firm expressly excludes activities requiring a licence under Swiss financial-market legislation (FinSA, FinIA, CISA, BankA, AMLA), including any activity reserved to entities supervised by FINMA.
        </p>
      </Section>

      <Section n="03" title="No offer or solicitation">
        <p>
          The content of this website is provided for information only. It does not constitute an offer, solicitation, recommendation, advice or invitation to enter into any transaction, to subscribe to any security or financial instrument, or to engage in any investment activity in any jurisdiction.
        </p>
      </Section>

      <Section n="04" title="No client relationship">
        <p>
          Use of this website does not create a client relationship. A mandate exists only upon execution of a written engagement letter signed by both parties.
        </p>
      </Section>

      <Section n="05" title="Forward-looking statements">
        <p>
          Statements regarding strategy, allocation, returns, holding horizon or portfolio composition are forward-looking and inherently uncertain. Past performance and prior engagements are not indicative of future results.
        </p>
      </Section>

      <Section n="06" title="Intellectual property">
        <p>
          All text, layout, design elements, marks and images on this site are the property of Jenkins Family Office GmbH or its licensors and are protected under Swiss copyright and trademark law. Reproduction in whole or in part is prohibited without prior written consent.
        </p>
      </Section>

      <Section n="07" title="Limitation of liability">
        <p>
          To the maximum extent permitted by Swiss law, Jenkins Family Office GmbH excludes liability for any direct, indirect or consequential loss arising from access to, reliance upon, or inability to access this website. Hyperlinks to third-party sites are provided for convenience and imply no endorsement.
        </p>
      </Section>

      <Section n="08" title="Governing law & jurisdiction">
        <p>
          These terms are governed by Swiss substantive law, excluding conflict-of-law rules. Exclusive jurisdiction lies with the ordinary courts of the Canton of Schwyz, subject to any mandatory consumer-protection law of the user's domicile.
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
      <div className="md:col-span-9 space-y-4 text-foreground/85 leading-relaxed">{children}</div>
    </div>
  );
}
