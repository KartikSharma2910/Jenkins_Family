import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function LegalShell({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-stone-surface border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 pt-28 pb-16 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted-foreground">{eyebrow}</span>
            <h1 className="mt-6 font-display text-5xl md:text-6xl font-extrabold tracking-tight text-brand leading-[1.0]">
              {title}
            </h1>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{updated}</p>
          </div>
          <nav className="md:col-span-4 md:pt-4 flex flex-col gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-brand/70">
            <Link to="/privacy" className="hover:text-brand" activeProps={{ className: "text-brand" }}>→ Privacy Policy</Link>
            <Link to="/terms" className="hover:text-brand" activeProps={{ className: "text-brand" }}>→ Terms & Disclaimer</Link>
            <Link to="/cookies" className="hover:text-brand" activeProps={{ className: "text-brand" }}>→ Cookie Notice</Link>
          </nav>
        </div>
      </section>
      <section className="max-w-[1200px] mx-auto px-6 py-12">{children}</section>
    </>
  );
}
