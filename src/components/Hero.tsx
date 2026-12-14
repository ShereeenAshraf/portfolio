import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import portrait from "../assets/profile-cutout.png";
import { Constellation } from "./Constellation.tsx";

const snippet = `import { motion } from "framer-motion";

export function Portrait() {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9 }}
    >
      <img alt="Shereen Ashraf" />
      // blush glow behind the frame
    </motion.figure>
  );
}`;

const keywords = new Set(["import", "from", "export", "function", "return", "const"]);

function highlight(source: string) {
  const parts = source.split(
    /(\/\/[^\n]*|"[^"]*"|'[^']*'|\b(?:import|from|export|function|return|const)\b|[{}()[\],.;:=<>|]|\s+)/,
  );
  return parts
    .filter((part) => part !== "")
    .map((part, index) => {
      let cls = "tok";
      if (part.startsWith("//")) cls = "tok tok-comment";
      else if (part.startsWith('"') || part.startsWith("'")) cls = "tok tok-str";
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
  const shown = Boolean(play) || Boolean(reduced);
  const code = useTypedSnippet(snippet, Boolean(play) && !reduced);
  const lines = code.split("\n");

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

        <motion.div
          className="editor"
          initial={reduced ? false : { opacity: 0, y: 36 }}
          animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ delay: 0.92, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-label="A React component typed in a code editor"
        >
          <div className="editor-top" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>index.tsx</span>
          </div>
          <div className="editor-body">
            <aside className="editor-tree" aria-hidden="true">
              <p>src</p>
              <p className="is-on">index.tsx</p>
              <p>App.tsx</p>
              <p>components</p>
              <p>styles</p>
            </aside>
            <pre>
              <span className="editor-gutter" aria-hidden="true">
                {lines.map((_, index) => (
                  <span key={index}>{index + 1}</span>
                ))}
              </span>
              <code>{highlight(code)}</code>
            </pre>
          </div>
        </motion.div>
      </div>
      <div className="hero-status">
        <p>
          <span className="status-dot" aria-hidden="true" />
          Available for freelance
        </p>
        <p>Based in Fayoum, Egypt <span aria-hidden="true">|</span> © 2026</p>
      </div>
    </section>
  );
}

function useTypedSnippet(snippet: string, animate: boolean) {
  const [text, setText] = useState(animate ? "" : snippet);

  useEffect(() => {
    if (!animate) return;
    let i = 0;
    let timer = 0;
    const step = () => {
      i += 4;
      if (i >= snippet.length) {
        setText(snippet);
        return;
      }
      setText(snippet.slice(0, i));
      timer = window.setTimeout(step, 16);
    };
    timer = window.setTimeout(step, 700);
    return () => window.clearTimeout(timer);
  }, [animate, snippet]);

  return text;
}
