import { motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/profile-cutout.png";
import { Constellation } from "./Constellation.tsx";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;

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
