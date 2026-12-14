import { certificates, education } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function Education() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section
      id="education"
      className={reveal.className}
      ref={reveal.ref}
      aria-labelledby="education-heading"
    >
      <p className="kicker">07</p>
      <h2 id="education-heading">Education and certificates</h2>
      <div className="edu-layout">
        <article className="degree">
          <p className="years">{education.years}</p>
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
        </article>
        <ul className="certificate-list">
          {certificates.map((item) => (
            <li key={item.name}>
              <p>{item.name}</p>
              <p>{item.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
