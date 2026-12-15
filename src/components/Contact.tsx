import { Mail } from "lucide-react";
import { siWhatsapp } from "simple-icons";
import { profile } from "../content.ts";
import { Wipe } from "./Motion.tsx";

// Current simple-icons no longer ships LinkedIn. This is the brand path it published.
const linkedInPath =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="kick">06 — Contact</div>
        <Wipe text="Let’s build something thoughtful." />
        <p className="sub">Open to new projects and collaborations.</p>
        <a className="cbtn p" href="https://wa.me/201006751795" target="_blank" rel="noreferrer">
          <BrandMark d={siWhatsapp.path} />
          WhatsApp
        </a>
        <a className="cbtn" href={`mailto:${profile.email}`}>
          <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
          Email
        </a>
        <a className="cbtn" href={profile.linkedin} target="_blank" rel="noreferrer">
          <BrandMark d={linkedInPath} />
          LinkedIn
        </a>
      </div>
    </section>
  );
}

function BrandMark({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path fill="currentColor" d={d} />
    </svg>
  );
}
