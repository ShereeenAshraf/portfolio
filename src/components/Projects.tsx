import { Art } from "./Art.tsx";
import { projects } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function Projects() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section id="work" className={reveal.className} ref={reveal.ref} aria-labelledby="work-heading">
      <p className="kicker">05</p>
      <h2 id="work-heading">Selected work</h2>
      <p className="section-intro">
        Team product work, and personal projects in public. Two mobile apps are
        client work: the titles are generic, and there are no screenshots or
        repositories.
      </p>
      <div className="work-grid">
        {projects.map((project) => (
          <article
            key={project.id}
            className={project.featured ? "project project-featured" : "project"}
          >
            <div className="project-art">
              <Art id={project.id} />
            </div>
            <div className="project-body">
              {project.badges ? (
                <ul className="badge-row" aria-label="Project notes">
                  {project.badges.map((badge) => (
                    <li key={badge}>{badge}</li>
                  ))}
                </ul>
              ) : null}
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tag-list" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {project.href && project.linkLabel ? (
                <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.linkLabel}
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
