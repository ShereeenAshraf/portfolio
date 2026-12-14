import { profile } from "../content.ts";
import { Constellation } from "./Constellation.tsx";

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
            <span aria-hidden="true">✆</span> Chat on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${profile.email}`}>
            <span aria-hidden="true">✉</span> Email me
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">in</span> LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <a className="contact-github" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
