import { Mail } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { profile } from "../content.ts";
import { brands } from "../brand-marks.ts";
import { BrandIcon } from "./icons.tsx";

const whatsapp = "https://wa.me/201006751795";

export function Contact() {
  const actionsRef = useRef<HTMLDivElement>(null);
  const magnet = (event: PointerEvent<HTMLDivElement>) => {
    const buttons = actionsRef.current?.querySelectorAll("a");
    buttons?.forEach((button) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(x, y);
      if (dist < 140) {
        button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
      } else {
        button.style.transform = "";
      }
    });
  };
  return (
    <section id="contact" className="contact-stage" aria-labelledby="contact-heading">
      <div className="contact-glass">
        <p className="kicker">Contact</p>
        <h2 id="contact-heading">
          Let's build
          <br />
          something beautiful.
        </h2>
        <p>Open to new projects and collaborations.</p>
        <div className="contact-actions" ref={actionsRef} onPointerMove={magnet} onPointerLeave={() => {
          actionsRef.current?.querySelectorAll("a").forEach((button) => {
            button.style.transform = "";
          });
        }}>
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
