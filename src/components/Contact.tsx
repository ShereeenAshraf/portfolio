import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../content.ts";
import { Magnetic } from "./Magnetic.tsx";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;

export function Contact() {
  const reduced = useReducedMotion();
  return (
    <section id="contact" className="band band-deep" aria-labelledby="contact-heading">
      <div className="wrap contact-panel">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="kicker">Contact</p>
          <h2 id="contact-heading">Write to me.</h2>
          <p className="section-intro">
            For a project, a collaboration, or a question about teaching, email is the best way to reach me.
          </p>
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="contact-links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>{profile.location}</li>
          </ul>
          <Magnetic>
            <a className="btn btn-primary" href={cvHref} download="Shereen-Ashraf-CV.pdf">
              Download CV
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
