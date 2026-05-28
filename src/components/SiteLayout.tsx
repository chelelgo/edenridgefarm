import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import logoMark from "@/assets/logo-mark.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Our Story" },
  { to: "/shop", label: "Shop" },
  { to: "/tokenization", label: "Sponsor" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-cream/85 backdrop-blur-md">
      <div className="container-edge flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logoMark} alt="Edenridge Farm" className="h-12 w-12 rounded-full object-contain bg-cream ring-1 ring-border" />
          <div className="hidden sm:block leading-tight">
            <div className="font-serif text-lg text-forest tracking-tight">Edenridge Farm</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-amber">A Farm of Abundance</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-charcoal/80 transition hover:text-forest"
              activeProps={{ className: "text-forest" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer"
             className="text-sm font-medium text-forest hover:text-amber transition">WhatsApp</a>
          <Link to="/shop"
            className="inline-flex items-center rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-forest-deep">
            Shop Seedlings
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-forest" aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-cream">
          <div className="container-edge py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
                className="py-3 px-2 text-base text-charcoal/80 hover:text-forest border-b border-border/50">
                {n.label}
              </Link>
            ))}
            <Link to="/shop" onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-medium text-cream">
              Shop Seedlings
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-32 bg-forest-deep text-cream">
      <div className="container-edge py-20 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2 max-w-md">
          <div className="flex items-center gap-3">
            <img src={logoMark} alt="" className="h-14 w-14 rounded-full bg-cream object-contain" />
            <div>
              <div className="font-serif text-2xl">Edenridge Farm</div>
              <div className="text-xs uppercase tracking-[0.25em] text-amber">A Farm of Abundance</div>
            </div>
          </div>
          <p className="mt-6 text-cream/70 leading-relaxed">
            A family-driven agricultural ecosystem in Eldoret, Kenya — growing fruits,
            raising livestock, harvesting honey, and cultivating community through
            education and sustainable land stewardship.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex max-w-sm gap-2">
            <input type="email" required placeholder="Your email"
              className="flex-1 rounded-full bg-cream/10 border border-cream/15 px-4 py-3 text-sm placeholder:text-cream/40 focus:outline-none focus:ring-2 focus:ring-amber" />
            <button className="rounded-full bg-amber px-5 py-3 text-sm font-medium text-forest-deep hover:brightness-110 transition">
              Join
            </button>
          </form>
          <p className="mt-2 text-xs text-cream/40">Seasonal harvest updates & farming tips. No spam.</p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-amber mb-5">Explore</div>
          <ul className="space-y-3 text-sm text-cream/70">
            <li><Link to="/about" className="hover:text-cream">Our Story</Link></li>
            <li><Link to="/shop" className="hover:text-cream">Shop</Link></li>
            <li><Link to="/tokenization" className="hover:text-cream">Sponsor a Tree</Link></li>
            <li><Link to="/blog" className="hover:text-cream">Journal</Link></li>
            <li><Link to="/contact" className="hover:text-cream">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-amber mb-5">Visit Us</div>
          <ul className="space-y-3 text-sm text-cream/70">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-amber" /> Eldoret, Kenya</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-amber" /> +254 700 000 000</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-amber" /> hello@edenridgefarm.co.ke</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href="#" className="h-9 w-9 grid place-items-center rounded-full border border-cream/20 hover:bg-amber hover:text-forest-deep hover:border-amber transition"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="h-9 w-9 grid place-items-center rounded-full border border-cream/20 hover:bg-amber hover:text-forest-deep hover:border-amber transition"><Facebook className="h-4 w-4" /></a>
            <a href="#" className="h-9 w-9 grid place-items-center rounded-full border border-cream/20 hover:bg-amber hover:text-forest-deep hover:border-amber transition"><Twitter className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-edge py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <div>© {new Date().getFullYear()} Edenridge Farm. All rights reserved.</div>
          <div className="font-serif italic text-amber/70">Growing abundance. Sharing knowledge.</div>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}