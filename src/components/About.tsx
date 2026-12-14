import { motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/profile-alt.jpg";
const stats = [
  { top: "20+", bottom: "Public repos" },
  { top: "Web &", bottom: "Mobile" },
  { top: "AI-assisted", bottom: "workflow" },
] as const;

const pills = ["IEEE", "Idea", "3sheades"] as const;

export function About() {
  const reduced = useReducedMotion();
  const rise = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.35 },
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section id="about" className="about-stage" aria-labelledby="about-heading">
      <div className="about-glow" aria-hidden="true" />
      <div className="about-layout">
        <motion.div className="about-copy" {...rise}>
          <p className="kicker">About</p>
          <h2 id="about-heading">
            <span>Designing interfaces</span>
            <span>that feel effortless.</span>
          </h2>
          <span className="about-rule" aria-hidden="true" />
          <p>
            I'm a Software Engineer building responsive web and mobile apps with React, React Native and AI tools, and I teach game development to kids.
          </p>
          <ul className="about-stats">
            {stats.map((stat) => (
              <li key={stat.bottom}>
                <strong>{stat.top}</strong>
                <span>{stat.bottom}</span>
              </li>
            ))}
          </ul>
          <div className="about-available">
            <span className="about-avail-rule" aria-hidden="true" />
            <p>
              Available for freelance
              <span className="status-dot" aria-hidden="true" />
            </p>
          </div>
        </motion.div>

        <motion.article
          className="about-card"
          {...rise}
          transition={reduced ? undefined : { duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 900 }}
          whileHover={reduced ? undefined : { y: -10, rotateX: 4, rotateY: -7 }}
        >
          <figure className="about-portrait">
            <img
              src={portrait}
              alt="Shereen Ashraf smiling in a professional portrait."
              width={899}
              height={1123}
            />
          </figure>
          <h3>Education</h3>
          <p>
            BSc Computer Science & AI,
            <br />
            Fayoum University, 2020–2024
          </p>
          <div className="about-lead">
            <h3>Leadership</h3>
            <ul>
              {pills.map((pill) => (
                <li key={pill}>{pill}</li>
              ))}
            </ul>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
