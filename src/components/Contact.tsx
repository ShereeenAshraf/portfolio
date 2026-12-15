import { profile } from "../content.ts";
import { Wipe } from "./Motion.tsx";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="kick">06 — Contact</div>
        <Wipe text="Let’s build something thoughtful." />
        <p className="sub">Open to new projects and collaborations.</p>
        <a className="cbtn p" href="https://wa.me/201006751795" target="_blank" rel="noreferrer">
          WhatsApp
        </a>
        <a className="cbtn" href={`mailto:${profile.email}`}>
          Email
        </a>
        <a className="cbtn" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}
