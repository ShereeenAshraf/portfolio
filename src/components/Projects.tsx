import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import expertex from "../assets/projects/expertex.jpg";
import rocket from "../assets/projects/rocket.jpg";
import restaurant from "../assets/projects/restaurant.jpg";
import prayer from "../assets/projects/prayer.jpg";
import api from "../assets/projects/api.jpg";
import cafe from "../assets/projects/cafe.jpg";
import { filters, projects, type Project } from "../content.ts";

const images: Record<string, string> = {
  expertex,
  rocket,
  restaurant,
  prayer,
  api,
  cafe,
};

const alts: Record<string, string> = {
  expertex: "The public Expertex website, an AI platform for product photography and video ads.",
  rocket: "RocketBreaker game art: a rocket and glowing rocks on the galaxy background from the project.",
  restaurant: "The restaurant website hero, built with React and Bootstrap.",
  prayer: "The prayer times app showing salah times for Cairo.",
  api: "The Django REST browsable API listing products.",
  cafe: "The cake and coffee landing page hero.",
};

export function Projects() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <section id="work" className="band" aria-labelledby="work-heading">
      <div className="wrap">
        <p className="kicker">Selected work</p>
        <h2 id="work-heading">Projects</h2>
        <p className="section-intro">
          Team product work, and personal projects in public. Two mobile apps are client work: the titles are generic, and there are no screenshots or repositories.
        </p>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={filter === item ? "is-on" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="case-list">
          {visible.map((project, index) => (
            <article className="case" key={project.id}>
              <motion.div
                className="case-visual"
                initial={reduced ? false : { opacity: 0, x: index % 2 ? 28 : -28, scale: 0.97 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className="device-lift"
                  whileHover={reduced ? undefined : { y: -8, rotate: index % 2 ? -0.5 : 0.5 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Device project={project} priority={index === 0} />
                </motion.div>
              </motion.div>
              <motion.div
                className="case-copy"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.65, delay: reduced ? 0 : 0.08 }}
              >
                <span className="case-num">{String(index + 1).padStart(2, "0")}</span>
                <Badges project={project} />
                <h3>{project.title}</h3>
                <p>{project.line}</p>
                <Tags project={project} />
                <ProjectLink project={project} />
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Device({ project, priority }: { project: Project; priority: boolean }) {
  if (project.confidential) {
    return (
      <div className="device device-phone" aria-hidden="true">
        <div className="device-screen device-screen-blur">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  const src = images[project.id];
  if (!src) return null;
  const laptop = project.frame === "laptop";

  return (
    <div className={laptop ? "device device-laptop" : "device device-phone"}>
      <div className="device-screen">
        <img
          src={src}
          alt={alts[project.id] ?? ""}
          width={1400}
          height={875}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      {laptop ? <div className="device-base" aria-hidden="true" /> : null}
    </div>
  );
}

function Badges({ project }: { project: Project }) {
  if (!project.badges?.length) return null;
  return (
    <ul className="badge-row" aria-label="Project notes">
      {project.badges.map((badge) => (
        <li key={badge}>{badge}</li>
      ))}
    </ul>
  );
}

function Tags({ project }: { project: Project }) {
  return (
    <ul className="tag-list" aria-label={`${project.title} technologies`}>
      {project.tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

function ProjectLink({ project }: { project: Project }) {
  if (!project.href || !project.linkLabel) return null;
  return (
    <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
      {project.linkLabel}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
