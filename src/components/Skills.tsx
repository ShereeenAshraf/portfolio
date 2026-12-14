import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { languages, skillGroups } from "../content.ts";

const icons = ["◇", "▣", "✎", "✦", "♡", "Aa"] as const;

export function Skills() {
  const reduced = useReducedMotion();
  return (
    <section id="skills" className="band band-light" aria-labelledby="skills-heading">
      <div className="wrap">
        <p className="kicker kicker-dark">Skills</p>
        <h2 id="skills-heading">What I work with</h2>
        <LogoRow />
        <AiStage reduced={!!reduced} />
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              className="skill-card"
              initial={reduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              whileHover={reduced ? undefined : { y: -6 }}
              transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.05 }}
            >
              <span className="skill-icon" aria-hidden="true">
                {icons[index] ?? "·"}
              </span>
              <h3>{group.title}</h3>
              {group.note ? <p>{group.note}</p> : null}
              {group.items ? (
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </motion.article>
          ))}
          <motion.article
            className="skill-card"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={reduced ? undefined : { y: -6 }}
          >
            <span className="skill-icon" aria-hidden="true">
              Aa
            </span>
            <h3>Languages</h3>
            <ul className="language-list">
              {languages.map((language) => (
                <li key={language.name}>
                  <span>{language.name}</span>
                  <span>{language.level}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

const logos = ["React", "React Native", "TypeScript", "Python", "Django", "Figma", "Cursor"] as const;

function LogoRow() {
  return (
    <ul className="logo-row" aria-label="Technologies">
      {logos.map((name) => (
        <li key={name}>
          <span aria-hidden="true">{"{ }"}</span>
          {name}
        </li>
      ))}
    </ul>
  );
}

function AiStage({ reduced }: { reduced: boolean }) {
  const [built, setBuilt] = useState(reduced);
  const prompt = "Turn this design into a clean interface";

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setBuilt((value) => !value), 3200);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <article className="ai-stage">
      <p className="mono ai-kicker">AI-assisted development</p>
      <h3>Working with AI agents and Cursor to ship faster.</h3>
      <p>The craft stays in the code. The agents help me move from a design to a working interface.</p>
      <div className={built ? "ai-demo is-built" : "ai-demo"} aria-hidden="true">
        <p className="mono">{built ? "interface ready" : prompt}</p>
        <div className="ai-ui">
          <span />
          <span />
          <span />
        </div>
      </div>
    </article>
  );
}
