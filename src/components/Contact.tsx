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
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 13.92c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38.86-.38h.62c.2 0 .46-.07.72.55.28.66.94 2.28 1.02 2.45.08.16.12.36.02.56-.1.2-.14.32-.28.5-.14.16-.3.37-.42.5-.14.14-.28.28-.12.55.16.26.72 1.18 1.54 1.91 1.06.94 1.95 1.24 2.22 1.38.28.14.44.12.6-.08.16-.2.7-.82.88-1.1.18-.28.38-.22.64-.14.26.08 1.64.77 1.92.92.28.14.46.2.52.32.08.12.08.68-.16 1.36Z" />
            </svg>
            Chat on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${profile.email}`}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d="M3 5.5h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm9 7.2 8.2-5.2H3.8L12 12.7Zm0 1.6L3.4 8.8V17.5h17.2V8.8L12 14.3Z" />
            </svg>
            Email me
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d="M6.5 9H4V20h2.5V9ZM5.2 4A1.6 1.6 0 1 0 5.2 7.2 1.6 1.6 0 0 0 5.2 4ZM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20H11V9h2.4v1.5c.4-.7 1.3-1.8 3.2-1.8 2.3 0 4 1.5 4 4.8V20Z" />
            </svg>
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
