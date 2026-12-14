import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import expertex from "../assets/projects/expertex.jpg";
import rocket from "../assets/projects/rocket.jpg";
import restaurant from "../assets/projects/restaurant.jpg";
import prayer from "../assets/projects/prayer.jpg";
import api from "../assets/projects/api.jpg";
import cafe from "../assets/projects/cafe.jpg";
import { filters, projects, type Project } from "../content.ts";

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
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  useEffect(() => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px)", () => {
      const track = document.querySelector<HTMLElement>(".work-track");
      const pin = document.querySelector<HTMLElement>(".work-pin");
      if (!track || !pin) return;
      const tween = gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -(track.scrollWidth - window.innerWidth + 32),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 1)}`,
            pin: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>(".h-card").forEach((card) => {
        gsap.fromTo(
          card,
          { scale: 0.94 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: "left 80%",
              end: "left 40%",
              scrub: true,
            },
          },
        );
      });
    });
    return () => mm.revert();
  }, [reduced, filter]);

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="work-pin">
        <div className="wrap work-head">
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
        </div>
        <div className="work-track" key={filter}>
          {visible.map((project, index) => (
            <Tilt key={project.id} disabled={!!reduced}>
              <article className={project.featured ? "h-card is-feature" : "h-card"}>
                <span className="h-num">{String(index + 1).padStart(2, "0")}</span>
                <Visual project={project} priority={index === 0} />
                <div className="project-copy">
                  <Badges project={project} />
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <Tags project={project} />
                  <ProjectLink project={project} />
                </div>
              </article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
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
