import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useState, type MouseEvent, type ReactNode } from "react";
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
  const featured = visible.find((project) => project.featured) ?? visible[0];
  const rest = featured ? visible.filter((project) => project.id !== featured.id) : visible;

  return (
    <section id="work" className="band band-deep" aria-labelledby="work-heading">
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

        {featured ? <Featured project={featured} reduced={!!reduced} /> : null}

        <div className="project-grid" key={filter}>
          {rest.map((project, index) => (
            <Tilt key={project.id} disabled={!!reduced}>
              <motion.article
                className="project-card"
                initial={reduced ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.06 }}
              >
                <Visual project={project} />
                <div className="project-copy">
                  <Badges project={project} />
                  <h3>{project.title}</h3>
                  <p className="extra">{project.summary}</p>
                  <Tags project={project} />
                  <ProjectLink project={project} />
                </div>
              </motion.article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}

function Featured({ project, reduced }: { project: Project; reduced: boolean }) {
  return (
    <motion.article
      className="featured"
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6 }}
    >
      <Visual project={project} priority />
      <div className="featured-copy">
        <Badges project={project} />
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <Tags project={project} />
        <ProjectLink project={project} />
      </div>
    </motion.article>
  );
}

function Visual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.confidential && project.mock) {
    return (
      <div className={`mock mock-${project.mock}`} aria-hidden="true">
        <div className="phone">
          <div className="phone-screen">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    );
  }
  const src = images[project.id];
  if (!src) return null;
  return (
    <div className="shot">
      <img
        src={src}
        alt={alts[project.id] ?? ""}
        width={1400}
        height={875}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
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

function Tilt({ children, disabled }: { children: ReactNode; disabled: boolean }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sy = useSpring(ry, { stiffness: 180, damping: 18 });

  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled || !window.matchMedia("(pointer: fine)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    ry.set(px * 7);
    rx.set(py * -7);
  };

  return (
    <motion.div
      className="tilt"
      style={{ rotateX: disabled ? 0 : sx, rotateY: disabled ? 0 : sy }}
      onMouseMove={move}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
