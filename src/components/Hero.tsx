import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import portrait from "../assets/profile-main.jpg";
import { roles } from "../content.ts";
import { Magnetic } from "./Magnetic.tsx";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;
const letters = "Shereen".split("");

export function Hero({ play }: { play: boolean }) {
  const reduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sx = useSpring(rotateX, { stiffness: 120, damping: 18 });
  const sy = useSpring(rotateY, { stiffness: 120, damping: 18 });

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((value) => (value + 1) % roles.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduced]);

  const reveal = reduced || !play ? { y: 0, opacity: 1 } : undefined;

  return (
    <section className="hero" id="top" aria-labelledby="intro-heading">
      <div className="aurora" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p
            className="kicker"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5 }}
          >
            Fayoum, Egypt
          </motion.p>
          <h1 id="intro-heading">
            <span className="name-line">
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  className="name-letter"
                  initial={reduced ? false : { y: "120%", opacity: 0 }}
                  animate={play || reduced ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }}
                  transition={{ delay: reduced ? 0 : 0.08 + index * 0.045, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            <motion.span
              className="name-line name-italic"
              initial={reduced ? false : { y: "120%", opacity: 0 }}
              animate={play || reduced ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }}
              transition={{ delay: reduced ? 0 : 0.42, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              Ashraf
            </motion.span>
          </h1>
          <div className="role-swap" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={roles[roleIndex]}
                initial={reduced ? false : { y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduced ? undefined : { y: -18, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          <motion.p
            className="lede"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.55, duration: 0.55 }}
            style={reveal}
          >
            I build responsive web and mobile apps, turn designs into clean interfaces, and teach teenagers to create with code.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.68, duration: 0.5 }}
          >
            <Magnetic>
              <a className="btn btn-primary" href="#experience">
                Experience
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-primary" href="#work">
                Projects
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#contact">
                Contact
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={cvHref} download="Shereen-Ashraf-CV.pdf">
                Download CV
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.figure
          className="portrait-wrap"
          style={{ rotateX: reduced ? 0 : sx, rotateY: reduced ? 0 : sy }}
          onMouseMove={(event) => {
            if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
            const box = event.currentTarget.getBoundingClientRect();
            const px = (event.clientX - box.left) / box.width - 0.5;
            const py = (event.clientY - box.top) / box.height - 0.5;
            rotateY.set(px * 10);
            rotateX.set(py * -8);
          }}
          onMouseLeave={() => {
            rotateX.set(0);
            rotateY.set(0);
          }}
          initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
          animate={play || reduced ? { opacity: 1, scale: 1, y: 0 } : undefined}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="portrait-glow" aria-hidden="true" />
          <span className="float-chip chip-a">React</span>
          <span className="float-chip chip-b">React Native</span>
          <img
            src={portrait}
            alt="Shereen Ashraf smiling in a professional portrait, wearing a patterned hijab and black blazer against a dusty pink background."
            width={1000}
            height={1000}
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>Fayoum, Egypt</figcaption>
        </motion.figure>
      </div>
      <a className="scroll-cue" href="#about">
        <span>Scroll</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}
