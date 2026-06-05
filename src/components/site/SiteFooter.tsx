import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-border bg-[var(--ink)] text-[var(--ivory)]">
      <div className="mx-auto max-w-[1480px] px-6 py-24 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-[var(--gold)]">
              <span className="rule mr-3" /> Established MMXVII
            </p>
            <h2 className="display mt-6 text-5xl md:text-6xl">
              A house of <em className="italic font-light">enduring</em> stewardship.
            </h2>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-[var(--ivory)]/60">Office</p>
            <p className="mt-5 font-serif text-xl leading-snug">
              Narain Manzil<br />
              23 Barakhamba Road<br />
              New Delhi, India
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-[var(--ivory)]/60">Navigate</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-[var(--gold)]">The House</Link></li>
              <li><Link to="/philosophy" className="hover:text-[var(--gold)]">Philosophy</Link></li>
              <li><Link to="/portfolio" className="hover:text-[var(--gold)]">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-[var(--gold)]">Private Enquiry</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-6 border-t border-[var(--ivory)]/15 pt-8 text-xs uppercase tracking-[0.3em] text-[var(--ivory)]/50 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Dalmia Family Office Trust</span>
          <span>Confidential — by invitation</span>
        </div>
      </div>
    </footer>
  );
}
