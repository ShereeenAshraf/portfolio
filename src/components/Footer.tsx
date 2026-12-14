import { ArrowUp, Mail } from "lucide-react";
import { nav, profile } from "../content.ts";
import { brands } from "../brand-marks.ts";
import { BrandIcon } from "./icons.tsx";

const whatsapp = "https://wa.me/201006751795";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <span className="footer-mark">
            SA<span className="mono-dot">.</span>
          </span>
          <p className="footer-name">Shereen Ashraf</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {nav.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="footer-social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <BrandIcon icon={brands.github} size={18} />
            <span className="sr-only">GitHub (opens in a new tab)</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <BrandIcon icon={brands.linkedin} size={18} />
            <span className="sr-only">LinkedIn (opens in a new tab)</span>
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <BrandIcon icon={brands.whatsapp} size={18} />
            <span className="sr-only">WhatsApp (opens in a new tab)</span>
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail className="ui-icon" size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">Email</span>
          </a>
        </div>
        <div className="footer-base">
          <p>© 2026 Shereen Ashraf</p>
          <a className="footer-top" href="#top">
            Back to top <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
