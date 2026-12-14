import { Mail } from "lucide-react";
import { profile } from "../content.ts";
import { Constellation } from "./Constellation.tsx";
import { brands } from "../brand-marks.ts";
import { BrandIcon } from "./icons.tsx";

const whatsapp = "https://wa.me/201006751795";

export function Contact() {
  return (
    <section id="contact" className="contact-stage" aria-labelledby="contact-heading">
      <Constellation variant="field" />
      <div className="contact-glass">
        <p className="kicker">Contact</p>
        <h2 id="contact-heading">
          Let's build
          <br />
          something beautiful.
        </h2>
        <p>Open to new projects and collaborations.</p>
        <div className="contact-actions">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <BrandIcon icon={brands.whatsapp} size={20} />
            Chat on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail className="ui-icon" size={20} strokeWidth={1.5} aria-hidden="true" />
            Email me
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <BrandIcon icon={brands.linkedin} size={20} />
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
