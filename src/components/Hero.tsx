import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/profile-cutout.png";
import { Constellation } from "./Constellation.tsx";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      {children}
    </svg>
  );
}

const tools = [
  {
    label: "React",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="2.1" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(60 12 12)" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(120 12 12)" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </Icon>
    ),
  },
  {
    label: "React Native",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 4.2c2.4 1.6 4 4.4 4 7.8s-1.6 6.2-4 7.8c-2.4-1.6-4-4.4-4-7.8s1.6-6.2 4-7.8Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5 7.2c2.2 2.2 3.4 5 3.4 8.2 0 .4 0 .8-.1 1.2M19 7.2c-2.2 2.2-3.4 5-3.4 8.2 0 .4 0 .8.1 1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </Icon>
    ),
  },
  {
    label: "TypeScript",
    icon: (
      <Icon>
        <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 10.2h8M12 10.2V17M15.2 15.2c.5.7 1.2 1.1 2.1 1.1 1.2 0 1.9-.6 1.9-1.5s-.7-1.3-2-1.6l-.7-.2c-1.3-.3-2-.8-2-1.6 0-.9.8-1.5 1.9-1.5.8 0 1.5.3 2 .9" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </Icon>
    ),
  },
  {
    label: "Figma",
    icon: (
      <Icon>
        <circle cx="9" cy="7" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="15" cy="7" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="9" cy="12.2" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="9" cy="17.2" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12.4 14.8a2.6 2.6 0 1 0 2.6-2.6h-2.6v2.6Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </Icon>
    ),
  },
  {
    label: "Cursor",
    icon: (
      <Icon>
        <path d="M6 4.5 18 11.2 11.4 12.6 9.2 18.4 6 4.5Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </Icon>
    ),
  },
];

export function Hero({ play }: { play: boolean }) {
  const reduced = useReducedMotion();
  const shown = Boolean(play) || Boolean(reduced);

  return (
    <section className="hero" id="top" aria-labelledby="intro-heading">
      <div className="hero-glow hero-glow-portrait" aria-hidden="true" />
      <div className="hero-glow hero-glow-corner" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <Constellation variant="hero" />
      <div className="wrap hero-stage">
        <div className="hero-copy">
          <h1 id="intro-heading">
            <span className="name-mask">
              <motion.span
                className="name-line"
                initial={reduced ? false : { y: "110%" }}
                animate={shown ? { y: "0%" } : { y: "110%" }}
                transition={{ delay: 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Shereen
              </motion.span>
            </span>
            <span className="name-mask">
              <motion.span
                className="name-line"
                initial={reduced ? false : { y: "110%" }}
                animate={shown ? { y: "0%" } : { y: "110%" }}
                transition={{ delay: 0.24, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Ashraf
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="role-line"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.48, duration: 0.55 }}
          >
            React • React Native • AI
          </motion.p>
          <motion.span
            className="role-rule"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scaleX: 0 }}
            animate={shown ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
            transition={{ delay: 0.55, duration: 0.45 }}
          />
          <motion.p
            className="lede"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.62, duration: 0.55 }}
          >
            Crafting elegant digital experiences with code, creativity, and a touch of AI.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.76, duration: 0.5 }}
          >
            <a className="btn btn-outline" href="#work">
              View work <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link hero-cv" href={cvHref} download="Shereen-Ashraf-CV.pdf">
              Download CV
            </a>
          </motion.div>
          <motion.div
            className="tech-strip"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <p className="tech-kicker">Tools I build with</p>
            <ul>
              {tools.map((tool) => (
                <li key={tool.label}>
                  {tool.icon}
                  <span>{tool.label}</span>
                </li>
              ))}
            </ul>
            <p className="hero-now">
              <span className="status-dot" aria-hidden="true" />
              Currently: Software Engineer at Expertex
            </p>
          </motion.div>
        </div>

        <motion.figure
          className="portrait-frame"
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ delay: 0.28, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="frame-bracket frame-bracket-tl" aria-hidden="true" />
          <span className="frame-bracket frame-bracket-br" aria-hidden="true" />
          <img
            className="portrait-cutout"
            src={portrait}
            alt="Shereen Ashraf, a front-end developer, smiling in a professional portrait."
            width={1000}
            height={1000}
            fetchPriority="high"
            decoding="async"
          />
        </motion.figure>
      </div>
      <div className="hero-status">
        <p>
          <span className="status-dot" aria-hidden="true" />
          Available for freelance
        </p>
        <p className="hero-status-meta">
          <span>Based in Fayoum, Egypt</span>
          <span>© 2026</span>
        </p>
      </div>
    </section>
  );
}
