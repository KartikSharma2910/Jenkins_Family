import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-background pt-32 pb-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 pb-24">
          <div className="md:col-span-6">
            <h4 className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-8">Connect</h4>
            <a
              href="mailto:inquiry@jenkins-fo.ch"
              className="text-3xl md:text-4xl font-display font-bold tracking-tight hover:text-brand transition-colors underline underline-offset-8 decoration-border break-all"
            >
              inquiry@jenkins-fo.ch
            </a>
          </div>
          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-8">Office</h4>
            <address className="not-italic text-base leading-relaxed">
              Brügglistrasse 2<br />
              8852 Altendorf<br />
              Switzerland
            </address>
          </div>
          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.3em] mb-8">Compliance</h4>
            <ul className="space-y-3 text-base">
              <li><Link to="/privacy" className="hover:text-brand">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand">Terms & Disclaimer</Link></li>
              <li><Link to="/cookies" className="hover:text-brand">Cookie Notice</Link></li>
              <li><Link to="/contact" className="hover:text-brand">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            © 2025 Jenkins Family Office GmbH · Brügglistrasse 2, 8852 Altendorf · CHE-pending
          </div>
          <div className="flex gap-8 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
            <Link to="/cookies" className="hover:text-foreground">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
