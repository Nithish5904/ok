import Link from "next/link";
import { Building2, Github, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-gradient-to-b from-background to-muted/30 mt-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      <div className="container py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500 to-gold-300">
                <Building2 className="h-5 w-5 text-black" strokeWidth={2.5} />
              </div>
              <div className="leading-none">
                <div className="font-display text-lg font-bold">InfyNest</div>
                <div className="text-[10px] tracking-[0.2em] text-muted-foreground">
                  LUXURY · AI · REAL ESTATE
                </div>
              </div>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-md">
              The next-generation AI-powered real estate platform. Discover,
              valuate and invest in premium properties across India with
              data-driven insights and luxury-grade experience.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border bg-background hover:bg-accent transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/properties" className="hover:text-foreground">Browse Properties</Link></li>
              <li><Link href="/valuation" className="hover:text-foreground">AI Valuation</Link></li>
              <li><Link href="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
              <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
              <li><Link href="#" className="hover:text-foreground">Privacy</Link></li>
              <li><Link href="#" className="hover:text-foreground">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} InfyNest. Crafted with precision.</p>
          <p>Made for serious property investors.</p>
        </div>
      </div>
    </footer>
  );
}
