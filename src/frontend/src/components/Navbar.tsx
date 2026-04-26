import { Menu, Wind, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-ocid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-subtle"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between max-w-6xl">
        {/* Logo */}
        <button
          type="button"
          data-ocid="navbar.logo.link"
          className="flex items-center gap-2 transition-smooth hover:opacity-80"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Wind className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold text-lg tracking-tight text-foreground">
            AirWell
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              data-ocid={`navbar.${link.label.toLowerCase()}.link`}
              onClick={() => handleScroll(link.href)}
              className="text-sm font-display font-medium text-muted-foreground hover:text-foreground transition-smooth"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            data-ocid="navbar.buynow.button"
            onClick={() => handleScroll("#pricing")}
            className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-display font-semibold transition-smooth hover:opacity-90 shadow-subtle"
          >
            Buy Now
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          data-ocid="navbar.menu.toggle"
          className="md:hidden p-2 rounded-lg text-foreground transition-smooth hover:bg-muted"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          data-ocid="navbar.mobile_menu"
          className="md:hidden bg-card border-b border-border px-6 pb-6 pt-2 flex flex-col gap-4"
        >
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              data-ocid={`navbar.mobile.${link.label.toLowerCase()}.link`}
              onClick={() => handleScroll(link.href)}
              className="text-left text-base font-display font-medium text-foreground py-2 border-b border-border last:border-0"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="navbar.mobile.buynow.button"
            onClick={() => handleScroll("#pricing")}
            className="mt-2 w-full py-3 rounded-full bg-primary text-primary-foreground font-display font-semibold transition-smooth hover:opacity-90"
          >
            Buy Now
          </button>
        </div>
      )}
    </header>
  );
}
