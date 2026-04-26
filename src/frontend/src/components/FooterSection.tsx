import { Linkedin, Mail, Phone, Wind } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const FOOTER_LINKS = {
  Product: ["Features", "Benefits", "Pricing", "Showcase"],
  Support: ["FAQ", "Warranty", "Returns", "Contact Us"],
  Company: ["About AirWell", "Press", "Careers", "Blog"],
};

export default function FooterSection() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  )}`;

  const scrollTo = (id: string) => {
    const sections: Record<string, string> = {
      Features: "#features",
      Benefits: "#benefits",
      Pricing: "#pricing",
      Showcase: "#showcase",
    };
    if (sections[id]) {
      document
        .querySelector(sections[id])
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      data-ocid="footer.section"
      className="bg-card border-t border-border"
    >
      <div className="container mx-auto px-6 max-w-6xl py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Wind className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                AirWell
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-body italic leading-relaxed max-w-xs mb-6">
              Blade-Free Smart Cooling for modern homes. Safer air, quieter
              nights, smarter living.
            </p>

            {/* Contact */}
            <div className="space-y-2 mb-6">
              <a
                href="mailto:hello@airwell.in"
                data-ocid="footer.email.link"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth group"
              >
                <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-smooth" />
                hello@airwell.in
              </a>
              <a
                href="tel:+918000000000"
                data-ocid="footer.phone.link"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth group"
              >
                <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-smooth" />
                +91 80000 00000
              </a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: SiX, href: "#", label: "X / Twitter" },
                { icon: SiFacebook, href: "#", label: "Facebook" },
                { icon: SiInstagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  data-ocid={`footer.${label.toLowerCase().replace(/\s/g, "_")}.link`}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-smooth"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-display font-semibold tracking-widest uppercase text-foreground mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      data-ocid={`footer.${link.toLowerCase().replace(/\s/g, "_")}.link`}
                      onClick={() => scrollTo(link)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-smooth font-body"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground font-body">
            © {year} AirWell Technologies. All rights reserved.
          </p>
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-smooth font-body"
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
