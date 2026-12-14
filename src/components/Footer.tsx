import { profile } from "../content.ts";
import { brands } from "../brand-marks.ts";
import { BrandIcon } from "./icons.tsx";

export function Footer() {
  return (
    <footer className="site-footer">
      <span className="monogram" aria-hidden="true">
        SA<span className="mono-dot">.</span>
      </span>
      <p>© 2026 Shereen Ashraf</p>
      <a className="footer-github" href={profile.github} target="_blank" rel="noopener noreferrer">
        <BrandIcon icon={brands.github} size={18} />
        <span className="sr-only">GitHub (opens in a new tab)</span>
      </a>
    </footer>
  );
}
