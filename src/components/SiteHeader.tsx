import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-baseline gap-1.5">
          <span className="font-display font-extrabold tracking-tight text-2xl text-brand">Jenkins</span>
          <span className="font-display font-light text-[10px] text-brand/70 align-top">®</span>
        </Link>
        <div className="hidden lg:flex gap-10 text-[11px] uppercase tracking-[0.22em] font-semibold text-brand/80">
          <Link to="/about" className="hover:text-brand transition-colors" activeProps={{ className: "text-brand" }}>About Us</Link>
          <Link to="/vision" className="hover:text-brand transition-colors" activeProps={{ className: "text-brand" }}>Vision</Link>
          <Link to="/investments" className="hover:text-brand transition-colors" activeProps={{ className: "text-brand" }}>Investments</Link>
          <Link to="/investments" className="hover:text-brand transition-colors" activeProps={{ className: "text-brand" }}>Asset Focus</Link>
          <Link to="/contact" className="hover:text-brand transition-colors" activeProps={{ className: "text-brand" }}>Engagement</Link>
        </div>
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] font-medium text-brand/70">
          <a href="mailto:inquiry@jenkins-fo.ch" className="hidden md:inline-flex items-center gap-2 hover:text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Client Login
          </a>
          <Link to="/contact" className="hidden md:inline-flex items-center gap-2 hover:text-brand">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 3h8v6H2zM2 3l4 3 4-3" stroke="currentColor" strokeWidth="1.2"/></svg>
            Contact
          </Link>
          <span className="hidden md:inline-flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1"/><path d="M1 6h10M6 1c2 1.5 2 8.5 0 10M6 1c-2 1.5-2 8.5 0 10" stroke="currentColor" strokeWidth="1"/></svg>
            EN
          </span>
        </div>
      </div>
    </nav>
  );
}
