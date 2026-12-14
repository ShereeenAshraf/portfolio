import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import expertex from "../assets/projects/expertex.jpg";
import rocket from "../assets/projects/rocket.jpg";
import restaurant from "../assets/projects/restaurant.jpg";
import prayer from "../assets/projects/prayer.jpg";
import api from "../assets/projects/api.jpg";
import cafe from "../assets/projects/cafe.jpg";
import glowing from "../assets/projects/glowing.png";
import boutique from "../assets/projects/boutique.png";
import feane from "../assets/projects/feane.png";
import { filters, projects, type Project } from "../content.ts";
import { Constellation } from "./Constellation.tsx";
import { brands, tagIcons } from "../brand-marks.ts";
import { BrandIcon } from "./icons.tsx";

gsap.registerPlugin(ScrollTrigger);

const images: Record<string, string> = {
  expertex,
  rocket,
  restaurant,
  prayer,
  api,
  cafe,
  glowing,
  boutique,
  feane,
};

const alts: Record<string, string> = {
  expertex: "The public Expertex website, an AI platform for product photography and video ads.",
  rocket: "Rocket Breaker game art: a rocket and glowing rocks on a galaxy background.",
  restaurant: "The restaurant website hero, built with React and Bootstrap.",
  prayer: "The prayer times app showing salah times for Cairo.",
  api: "The Django REST browsable API listing products.",
  cafe: "The cake and coffee landing page hero.",
  glowing: "The Glowing skincare storefront, with a hero banner and product photography.",
  boutique: "A fashion catalog with product cards, prices, and add-to-cart buttons.",
  feane: "The Feane restaurant homepage, with a featured dish and an order button.",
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
    const update = () => {
      const rect = root.getBoundingClientRect();
      const overlap = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const next = overlap > window.innerHeight * 0.55;
      setInView((current) => (current === next ? current : next));
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const stages = gsap.utils.toArray<HTMLElement>("#work .stage");
      stages.forEach((stage, index) => {
        const rig = stage.querySelector(".stage-rig");
        if (!(rig instanceof HTMLElement)) return;
        const grid = stage.querySelector(".stage-grid");
        if (grid instanceof HTMLElement) {
          const fade = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          });
          fade
            .fromTo(
              grid,
              { autoAlpha: 0, filter: "blur(12px)", y: 72 },
              { autoAlpha: 1, filter: "blur(0px)", y: 0, duration: 0.34, ease: "none" },
            )
            .to(grid, { autoAlpha: 0, filter: "blur(14px)", y: -48, duration: 0.28, ease: "none" }, 0.72);
        }
        gsap.fromTo(
          rig,
          { y: 64, scale: 0.86, rotateX: 16, rotateY: 34 },
          {
            y: 22,
            scale: 1,
            rotateX: 10,
            rotateY: 26,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top bottom",
              end: "center center",
              scrub: 0.7,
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
        <div className={inView ? "showcase-meter is-on" : "showcase-meter"}>
          <p className="showcase-progress">
            <span aria-hidden="true">{current}</span>
            <span className="progress-slash" aria-hidden="true">
              /
            </span>
            <span aria-hidden="true">{total}</span>
            <span className="sr-only">
              Project {active + 1} of {visible.length}
            </span>
          </p>
          <div className="rail" aria-hidden="true">
            <span style={{ height: `${(Math.min(active + 1, visible.length) / visible.length) * 100}%` }} />
          </div>
        </div>
      ) : null}
      <div className="stages">
        {visible.map((project, index) => (
          <article className="stage" key={project.id}>
            <div className="stage-pin">
              <Constellation variant="stage" />
              <div className="wrap stage-grid">
                <div className="stage-visual">
                  <span className="device-glow" aria-hidden="true" />
                  <div className="stage-rig">
                    <Device project={project} priority={index === 0} />
                  </div>
                </div>
                <div className="stage-copy">
                  <span className="stage-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{project.title}</h3>
                  <p className="stage-label">{project.label}</p>
                  <p>{project.line}</p>
                  {project.summary !== project.line ? <p>{project.summary}</p> : null}
                  <div className="stage-meta">
                    <Tags project={project} />
                    <Badges project={project} />
                  </div>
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
  const laptop = project.frame === "laptop";
  const screen = <Screen project={project} priority={priority} />;

  return (
    <div className="device-stack">
      <div className={laptop ? "device device-laptop" : "device device-phone"}>
        <div className="device-screen">
          {screen}
          {laptop ? null : <span className="phone-gloss" aria-hidden="true" />}
        </div>
        {laptop ? <div className="device-base" aria-hidden="true" /> : null}
      </div>
      <div className="device-reflect" aria-hidden="true">
        <div className={laptop ? "device device-laptop" : "device device-phone"}>
          <div className="device-screen">
            <Screen project={project} priority={false} />
          </div>
          {laptop ? <div className="device-base" aria-hidden="true" /> : null}
        </div>
      </div>
    </div>
  );
}

function Screen({ project, priority }: { project: Project; priority: boolean }) {
  if (project.mock === "chat") return <ChatMock />;
  if (project.mock === "store") return <StoreMock />;
  if (project.panel === "api") return <ApiPanel />;

  const src = images[project.id];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={alts[project.id] ?? ""}
      width={1400}
      height={875}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

function ChatMock() {
  return (
    <div className="chat-app" aria-hidden="true">
      <header>
        <span className="chat-avatar" />
        <span>
          <strong>AI Assistant</strong>
          <em>Online</em>
        </span>
        <i className="online-dot" />
      </header>
      <div className="chat-thread">
        <p className="bubble ai">Hello. How can I help today?</p>
        <p className="bubble me">Plan a calm evening.</p>
        <p className="bubble ai">A short walk, then dinner at eight.</p>
        <p className="typing" aria-hidden="true">
          <i />
          <i />
          <i />
        </p>
      </div>
      <div className="chat-bar">
        <span>Message</span>
        <b>↑</b>
      </div>
    </div>
  );
}

function StoreMock() {
  const items = [
    ["Blush", "120"],
    ["Pearl", "86"],
    ["Ink", "140"],
    ["Rose", "98"],
  ];
  return (
    <div className="shop-app" aria-hidden="true">
      <header>
        <strong>Collection</strong>
        <span>♡</span>
      </header>
      <div className="shop-search">Search</div>
      <div className="shop-chips">
        <span>New</span>
        <span>Coats</span>
        <span>Dresses</span>
      </div>
      <div className="shop-grid">
        {items.map(([tone, price]) => (
          <article key={tone}>
            <i data-tone={tone} />
            <p>{tone}</p>
            <small>{price}</small>
            <span>♡</span>
          </article>
        ))}
      </div>
    </div>
  );
}

function ApiPanel() {
  return (
    <div className="api-screen" aria-hidden="true">
      <div className="api-route">
        <b>GET</b> /api/products/
      </div>
      <p>200 OK</p>
      <pre>{`{
  "products": [
    { "name": "Linen coat", "price": "240.00" },
    { "name": "Silk dress", "price": "180.00" }
  ]
}`}</pre>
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
      {project.tags.map((tag) => {
        const icon = tagIcons[tag];
        return (
          <li key={tag}>
            {icon ? <BrandIcon icon={icon} size={14} /> : null}
            {tag}
          </li>
        );
      })}
    </ul>
  );
}

function ProjectLink({ project }: { project: Project }) {
  if (!project.href || !project.linkLabel) return null;
  return (
    <div className="stage-links">
      <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
        {project.linkLabel}
        {project.linkLabel === "GitHub" ? (
          <BrandIcon icon={brands.github} size={14} />
        ) : (
          <ArrowUpRight className="ui-icon" size={14} strokeWidth={1.5} aria-hidden="true" />
        )}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {project.secondHref && project.secondLabel ? (
        <a className="text-link" href={project.secondHref} target="_blank" rel="noopener noreferrer">
          {project.secondLabel}
          {project.secondLabel === "GitHub" ? (
            <BrandIcon icon={brands.github} size={14} />
          ) : (
            <ArrowUpRight className="ui-icon" size={14} strokeWidth={1.5} aria-hidden="true" />
          )}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}
