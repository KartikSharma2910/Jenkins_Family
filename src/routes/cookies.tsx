import { createFileRoute } from "@tanstack/react-router";
import { LegalShell } from "@/components/LegalShell";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Notice — Jenkins Family Office GmbH" },
      { name: "description", content: "Cookie usage on the Jenkins Family Office GmbH website." },
      { property: "og:title", content: "Cookie Notice — Jenkins Family Office" },
      { property: "og:description", content: "Strictly necessary cookies only." },
    ],
  }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <LegalShell eyebrow="(Compliance · 03)" title="Cookie Notice" updated="Effective 13 November 2025">
      <Section n="01" title="Position">
        <p>
          Jenkins Family Office GmbH operates this website with restraint. We do not deploy advertising, behavioural-tracking or third-party analytics cookies. We use only what is strictly necessary to render the site and protect it against abuse.
        </p>
      </Section>

      <Section n="02" title="Categories in use">
        <table className="w-full text-sm border border-border">
          <thead className="bg-stone-surface text-left">
            <tr>
              <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em]">Cookie</th>
              <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em]">Purpose</th>
              <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em]">Duration</th>
            </tr>
          </thead>
          <tbody className="[&_td]:px-4 [&_td]:py-3 [&_td]:border-t [&_td]:border-border [&_td]:align-top">
            <tr>
              <td className="font-mono text-[11px]">jfo_session</td>
              <td>Strictly necessary — maintains the security and integrity of the session.</td>
              <td>Session</td>
            </tr>
            <tr>
              <td className="font-mono text-[11px]">jfo_csrf</td>
              <td>Strictly necessary — protects form submissions against cross-site forgery.</td>
              <td>30 min</td>
            </tr>
            <tr>
              <td className="font-mono text-[11px]">jfo_consent</td>
              <td>Stores your acknowledgement of this notice so it is not shown again.</td>
              <td>12 months</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n="03" title="No tracking">
        <p>
          We do not use Google Analytics, Meta Pixel, advertising IDs, fingerprinting or cross-site trackers. Server logs are retained for 30 days for security purposes only and are not used for profiling.
        </p>
      </Section>

      <Section n="04" title="Managing cookies">
        <p>
          All major browsers allow you to refuse, delete or be notified of cookies via their settings. Refusing strictly-necessary cookies may impair site functionality but not the security of your data.
        </p>
      </Section>

      <Section n="05" title="Updates">
        <p>
          This notice may be updated to reflect changes in technology or law. The effective date is shown at the top of this page.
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
