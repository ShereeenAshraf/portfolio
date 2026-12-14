import { ArrowUpRight, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import portrait from "../assets/profile-cutout.png";
import { brands } from "../brand-marks.ts";
import { BrandIcon, ReactNativeIcon } from "./icons.tsx";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;

const tools = [
  { label: "React", icon: <BrandIcon icon={brands.react} size={24} /> },
  { label: "React Native", icon: <ReactNativeIcon size={24} /> },
  { label: "TypeScript", icon: <BrandIcon icon={brands.typescript} size={24} /> },
  { label: "Figma", icon: <BrandIcon icon={brands.figma} size={24} /> },
  { label: "Cursor", icon: <BrandIcon icon={brands.cursor} size={24} /> },
];

export function Hero({ play }: { play: boolean }) {
  const reduced = useReducedMotion();
  const shown = Boolean(play) || Boolean(reduced);
  const frameRef = useRef<HTMLElement>(null);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    const frame = frameRef.current;
    if (!frame || reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `perspective(1100px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  };

  return (
    <section
      className="hero"
      id="top"
      aria-labelledby="intro-heading"
      onPointerMove={tilt}
      onPointerLeave={() => {
        if (frameRef.current) frameRef.current.style.transform = "";
      }}
    >
      <div className="hero-glow hero-glow-portrait" aria-hidden="true" />
      <div className="hero-glow hero-glow-corner" aria-hidden="true" />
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
              View work <ArrowUpRight className="ui-icon" size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a className="text-link hero-cv" href={cvHref} download="Shereen-Ashraf-CV.pdf">
              <Download className="ui-icon" size={16} strokeWidth={1.5} aria-hidden="true" />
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
                  <span className="tech-chip">{tool.icon}</span>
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
          ref={frameRef}
          className="portrait-frame portrait-breathe"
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
    </section>
  );
}
