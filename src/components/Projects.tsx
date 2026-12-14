import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import expertex from "../assets/projects/expertex.jpg";
import rocket from "../assets/projects/rocket.jpg";
import restaurant from "../assets/projects/restaurant.jpg";
import prayer from "../assets/projects/prayer.jpg";
import api from "../assets/projects/api.jpg";
import cafe from "../assets/projects/cafe.jpg";
import { filters, projects, type Project } from "../content.ts";
import { Constellation } from "./Constellation.tsx";

gsap.registerPlugin(ScrollTrigger);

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
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  useEffect(() => {
    const root = document.getElementById("work");
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const stages = gsap.utils.toArray<HTMLElement>("#work .stage");
      stages.forEach((stage, index) => {
        const rig = stage.querySelector(".stage-rig");
        if (!(rig instanceof HTMLElement)) return;
        const flip = index % 2 === 1;
        gsap.fromTo(
          rig,
          { y: 100, scale: 0.76, rotateX: 18, rotateY: flip ? -36 : 36 },
          {
            y: 0,
            scale: 1,
            rotateX: 3,
            rotateY: flip ? -7 : 7,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 88%",
              end: "bottom bottom",
              scrub: 0.65,
            },
          },
        );
        ScrollTrigger.create({
          trigger: stage,
          start: "top 58%",
          end: "bottom 42%",
          onToggle: (self) => {
            if (self.isActive) setActive(index);
          },
        });
      });
      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, [filter, reduced]);

  const current = String(Math.min(active + 1, visible.length) || 1).padStart(2, "0");
  const total = String(visible.length).padStart(2, "0");

  return (
    <section id="work" className="showcase" aria-labelledby="work-heading">
      <div className="wrap showcase-head">
        <h2 id="work-heading" className="showcase-label">
          Selected work
        </h2>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={filter === item ? "is-on" : ""}
              onClick={() => {
                setFilter(item);
                setActive(0);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {visible.length > 0 ? (
        <p className={inView ? "showcase-progress is-on" : "showcase-progress"}>
          <span aria-hidden="true">{current}</span>
          <span className="progress-slash" aria-hidden="true">
            /
          </span>
          <span aria-hidden="true">{total}</span>
          <span className="sr-only">
            Project {active + 1} of {visible.length}
          </span>
        </p>
      ) : null}
      <div className="stages">
        {visible.map((project, index) => (
          <article className={index % 2 ? "stage is-flip" : "stage"} key={project.id}>
            <div className="stage-pin">
              <Constellation faint />
              <div className="wrap stage-grid">
                <div className="stage-visual">
                  <span className="device-glow" aria-hidden="true" />
                  <div className="stage-rig">
                    <Device project={project} priority={index === 0} />
                  </div>
                </div>
                <div className="stage-copy">
                  <span className="stage-num">{String(index + 1).padStart(2, "0")}</span>
                  <Badges project={project} />
                  <h3>{project.title}</h3>
                  <p>{project.line}</p>
                  <Tags project={project} />
                  <ProjectLink project={project} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Device({ project, priority }: { project: Project; priority: boolean }) {
  if (project.confidential) {
    return (
      <div className="device device-phone" aria-hidden="true">
        <div className="device-screen">
          <div className="secret-ui">
            <span />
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
