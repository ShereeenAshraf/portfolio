import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useState, type KeyboardEvent, type PointerEvent } from "react";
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
import { brands, tagIcons } from "../brand-marks.ts";
import { BrandIcon } from "./icons.tsx";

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

function tiltDevice(event: PointerEvent<HTMLDivElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = event.currentTarget.querySelector(".tilt-layer") as HTMLElement | null;
  if (!layer) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  layer.style.transform = `rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg)`;
}

export function Projects() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const visible = projects.filter((project) => filter === "All" || project.category === filter);
  const count = visible.length;
  const safe = count === 0 ? 0 : index % count;
  const project = visible[safe];

  const go = useCallback((step: number) => {
    if (count < 2) return;
    setDir(step > 0 ? 1 : -1);
    setIndex((current) => (current + step + count) % count);
  }, [count]);

  useEffect(() => {
    if (reduced || paused || count < 2) return;
    const timer = window.setInterval(() => go(1), 6000);
    return () => window.clearInterval(timer);
  }, [reduced, paused, count, go]);

  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };

  const current = String(safe + 1).padStart(2, "0");
  const total = String(count).padStart(2, "0");

  return (
    <section
      id="work"
      className="showcase"
      aria-labelledby="work-heading"
      tabIndex={0}
      onKeyDown={onKey}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="wrap showcase-head">
        <p className="kicker">Work</p>
        <h2 id="work-heading">Selected work</h2>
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
                setIndex(0);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {project ? (
        <div className="wrap slider">
          <div className="slider-stage">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.article
                key={project.id}
                className="stage-grid slider-slide"
                custom={dir}
                initial={reduced ? false : { opacity: 0, x: dir * 70, scale: 0.94, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                exit={reduced ? undefined : { opacity: 0, x: dir * -50, scale: 0.9, filter: "blur(12px)" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onPointerDown={(event) => {
                  event.currentTarget.dataset.x = String(event.clientX);
                }}
                onPointerUp={(event) => {
                  const start = Number(event.currentTarget.dataset.x || event.clientX);
                  const delta = event.clientX - start;
                  if (delta < -70) go(1);
                  if (delta > 70) go(-1);
                }}
              >
                <motion.div
                  className="stage-visual"
                  initial={reduced ? false : { x: dir * 48, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onPointerMove={tiltDevice}
                  onPointerLeave={(event) => {
                    const layer = event.currentTarget.querySelector(".tilt-layer") as HTMLElement | null;
                    if (layer) layer.style.transform = "";
                  }}
                >
                  <span className="device-glow" aria-hidden="true" />
                  <div className="stage-rig">
                    <div className="tilt-layer">
                      <Device project={project} priority={safe === 0} />
                    </div>
                  </div>
                </motion.div>
                <div className="stage-copy">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={current}
                      className="stage-num"
                      initial={reduced ? false : { y: 36, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -28, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      {current}
                    </motion.span>
                  </AnimatePresence>
                  <motion.h3
                    initial={reduced ? false : { y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 }}
                  >
                    {project.title}
                  </motion.h3>
                  <p className="stage-label">{project.label}</p>
                  <p>{project.line}</p>
                  <div className="stage-meta">
                    <Tags project={project} />
                    <Badges project={project} />
                  </div>
                  <ProjectLink project={project} />
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="slider-controls">
            <button type="button" className="slider-arrow" onClick={() => go(-1)} aria-label="Previous project">
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>
            <div className="slider-progress" aria-hidden="true">
              <span style={{ width: `${((safe + 1) / count) * 100}%` }} />
            </div>
            <p className="showcase-progress">
              <span>{current}</span>
              <span className="progress-slash">/</span>
              <span>{total}</span>
            </p>
            <button type="button" className="slider-arrow" onClick={() => go(1)} aria-label="Next project">
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
          <div className="slider-dots" role="tablist" aria-label="Project slides">
            {visible.map((item, dot) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={dot === safe}
                aria-label={item.title}
                className={dot === safe ? "is-on" : ""}
                onClick={() => {
                  setDir(dot > safe ? 1 : -1);
                  setIndex(dot);
                }}
              />
            ))}
          </div>
        </div>
      ) : null}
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
