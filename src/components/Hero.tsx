import gsap from "gsap";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import portrait from "../assets/profile-cutout.png";
import { roles } from "../content.ts";
import { Constellation } from "./Constellation.tsx";
import { Magnetic } from "./Magnetic.tsx";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;
const letters = "Shereen".split("");
const snippet = `type Build = "web" | "mobile";

export function Studio() {
  const stack: Build[] = ["web", "mobile"];
  return <Canvas stack={stack} glow="blush" />;
}`;
const keywords = new Set(["const", "let", "type", "export", "function", "return"]);

function highlight(source: string) {
  const parts = source.split(/("[^"]*"|'[^']*'|\b(?:const|let|type|export|function|return)\b|[{}()[\],.;:=<>|]|\s+)/);
  return parts
    .filter((part) => part !== "")
    .map((part, index) => {
      let cls = "tok";
      if (part.startsWith('"') || part.startsWith("'")) cls = "tok tok-str";
      else if (keywords.has(part)) cls = "tok tok-key";
      else if (/^[A-Z]/.test(part)) cls = "tok tok-type";
      else if (/^[{}()[\],.;:=<>|]$/.test(part)) cls = "tok tok-punct";
      return (
        <span key={`${index}-${part}`} className={cls}>
          {part}
        </span>
      );
    });
}

export function Hero({ play }: { play: boolean }) {
  const reduced = useReducedMotion();
  const typedRole = useTypewriter(roles, Boolean(play) && !reduced);
  const code = useTypedSnippet(snippet, !reduced);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const shiftX = useSpring(rotateX, { stiffness: 80, damping: 20 });
  const shiftY = useSpring(rotateY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (!play || reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".portrait-cutout",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power3.out" },
      );
    });
    return () => ctx.revert();
  }, [play, reduced]);

  return (
    <section className="hero" id="top" aria-labelledby="intro-heading">
      <div className="hero-light" aria-hidden="true" />
      <Constellation />
      <div
        className="wrap hero-grid"
        onMouseMove={(event) => {
          if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
          const box = event.currentTarget.getBoundingClientRect();
          const px = (event.clientX - box.left) / box.width - 0.5;
          const py = (event.clientY - box.top) / box.height - 0.5;
          rotateY.set(px * 14);
          rotateX.set(py * 10);
        }}
        onMouseLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
        }}
      >
        <div className="hero-copy">
          <motion.p
            className="kicker"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6 }}
          >
            Fayoum, Egypt
          </motion.p>
          <h1 id="intro-heading">
            <span className="name-mask">
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  className="name-letter"
                  initial={reduced ? false : { y: "110%" }}
                  animate={play || reduced ? { y: "0%" } : { y: "110%" }}
                  transition={{ delay: reduced ? 0 : 0.05 + index * 0.04, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            <span className="name-mask">
              <motion.span
                className="name-line name-italic"
                initial={reduced ? false : { y: "110%" }}
                animate={play || reduced ? { y: "0%" } : { y: "110%" }}
                transition={{ delay: reduced ? 0 : 0.4, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                Ashraf
              </motion.span>
            </span>
          </h1>
          <p className="role-swap" aria-live="polite">
            <span className="mono">{typedRole}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <motion.p
            className="lede"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            I build responsive web and mobile apps, turn designs into clean interfaces, and teach teenagers to create with code.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.7, duration: 0.55 }}
          >
            <Magnetic>
              <a className="btn btn-primary" href="#work">
                View work
              </a>
            </Magnetic>
            <a className="text-link hero-cv" href={cvHref} download="Shereen-Ashraf-CV.pdf">
              Download CV
            </a>
          </motion.div>
          <motion.pre
            className="terminal"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={play || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            aria-label="A short description of Shereen Ashraf in code"
          >
            <span className="terminal-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              Studio.tsx
            </span>
            <code>{highlight(code)}</code>
          </motion.pre>
        </div>

        <motion.figure className="portrait-wrap" style={{ x: reduced ? 0 : shiftY, y: reduced ? 0 : shiftX }}>
          <span className="portrait-light" aria-hidden="true" />
          <span className="portrait-arch" aria-hidden="true" />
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
      <a className="scroll-cue" href="#about">
        <span>Scroll</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}

function useTypedSnippet(snippet: string, animate: boolean) {
  const [text, setText] = useState(snippet);

  useEffect(() => {
    if (!animate) return;
    let i = 0;
    let timer = 0;
    const step = () => {
      i += 6;
      if (i >= snippet.length) {
        setText(snippet);
        return;
      }
      setText(snippet.slice(0, i));
      timer = window.setTimeout(step, 8);
    };
    timer = window.setTimeout(step, 40);
    return () => window.clearTimeout(timer);
  }, [animate, snippet]);

  return text;
}

function useTypewriter(words: readonly string[], enabled: boolean, speed = 62, loop = true) {
  const [text, setText] = useState(enabled ? "" : words[0] ?? "");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const word = words[index] ?? "";
    if (!enabled) return;
    let i = 0;
    let timer = 0;
    const type = () => {
      i += 1;
      setText(word.slice(0, i));
      if (i < word.length) {
        timer = window.setTimeout(type, speed);
      } else if (loop) {
        timer = window.setTimeout(erase, 1300);
      }
    };
    const erase = () => {
      i -= 1;
      setText(word.slice(0, Math.max(0, i)));
      if (i > 0) timer = window.setTimeout(erase, 28);
      else setIndex((value) => (value + 1) % words.length);
    };
    timer = window.setTimeout(type, 280);
    return () => window.clearTimeout(timer);
  }, [enabled, index, loop, speed, words]);

  return enabled ? text : (words[0] ?? "");
}
