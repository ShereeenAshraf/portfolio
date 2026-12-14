import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { certificates, education, experience, leadership } from "../content.ts";
import { Constellation } from "./Constellation.tsx";

export function Experience() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.35 });
  const scaleY = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <section id="experience" className="journey" aria-labelledby="experience-heading">
      <Constellation variant="stage" />
      <div className="wrap journey-layout">
        <header className="journey-intro">
          <p className="kicker">Experience</p>
          <h2 id="experience-heading">Journey</h2>
          <p className="section-intro">Engineering on the Expertex team, and teaching at TechSeeds.</p>
        </header>
        <div className="journey-track" ref={ref}>
          <div className="journey-line" aria-hidden="true">
            <motion.span style={{ scaleY: reduced ? 1 : scaleY }} />
          </div>
          {experience.map((role) => (
            <article className={role.id === "expertex" ? "glass-card is-lead" : "glass-card"} key={role.id}>
              <span className={role.current ? "journey-dot is-current" : "journey-dot"} aria-hidden="true" />
              <div className="glass-top">
                <h3>{role.role}</h3>
                <p>
                  <span>{role.org}</span>
                  <span>{role.dates}</span>
                </p>
              </div>
              {role.current ? (
                <p className="current">
                  <span className="current-dot" aria-hidden="true" />
                  Current
                </p>
              ) : null}
              <p>{role.summary}</p>
              <ul className="tag-list" aria-label={`${role.org} technologies`}>
                {role.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {"href" in role && role.href ? (
                <a className="text-link" href={role.href} target="_blank" rel="noopener noreferrer">
                  {role.linkLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </article>
          ))}
          <article className="glass-card is-slim">
            <span className="journey-dot" aria-hidden="true" />
            <h3>
              {education.degree} — {education.school}
            </h3>
            <p>{education.years}</p>
          </article>
          {leadership.map((item) => (
            <article className="glass-card is-slim" key={`${item.org}-${item.role}`}>
              <span className="journey-dot" aria-hidden="true" />
              <h3>
                {item.role}, {item.org}
              </h3>
              <p>
                {item.detail}. {item.recognition}.
              </p>
              <p className="journey-years">{item.years}</p>
            </article>
          ))}
          <article className="glass-card is-slim">
            <span className="journey-dot" aria-hidden="true" />
            <h3>Certificates</h3>
            <ul className="certificate-list">
              {certificates.map((item) => (
                <li key={item.name}>
                  <p>{item.name}</p>
                  <p>{item.issuer}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
