import { profile } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;

export function Contact() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section
      id="contact"
      className={reveal.className}
      ref={reveal.ref}
      aria-labelledby="contact-heading"
    >
      <p className="kicker">08</p>
      <h2 id="contact-heading">Contact</h2>
      <p className="section-intro">
        For a project, a collaboration, or a question about teaching, email is
        the best way to reach me.
      </p>
      <a className="email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <ul className="contact-links">
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer me">
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer me">
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <span>{profile.location}</span>
        </li>
      </ul>
      <a className="btn btn-secondary contact-cv" href={cvHref} download="Shereen-Ashraf-CV.pdf">
        Download CV
      </a>
    </section>
  );
}
