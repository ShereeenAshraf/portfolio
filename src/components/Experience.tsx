import { experience } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function Experience() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      className={reveal.className}
      ref={reveal.ref}
      aria-labelledby="experience-heading"
    >
      <p className="kicker">04</p>
      <h2 id="experience-heading">Experience</h2>
      <p className="section-intro">
        Two current roles: engineering on the Expertex team, and teaching at
        TechSeeds.
      </p>
      <div className="experience-list">
        {experience.map((role) => (
          <article
            key={role.id}
            className={role.featured ? "role role-featured" : "role"}
          >
            <p className="role-dates">
              <span>{role.dates}</span>
              {role.current ? (
                <span className="current">
                  <span className="current-dot" aria-hidden="true" />
                  Current
                </span>
              ) : null}
            </p>
            <div className="role-body">
              <p className="role-kicker">{role.role}</p>
              <h3>{role.org}</h3>
              <p>{role.summary}</p>
              <ul className="tag-list" aria-label={`${role.org} technologies`}>
                {role.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {"href" in role && role.href ? (
                <a className="text-link" href={role.href} target="_blank" rel="noopener noreferrer">
                  {role.linkLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <Arrow />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="arrow">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
