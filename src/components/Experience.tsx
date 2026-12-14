import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { experience } from "../content.ts";

export function Experience() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20, mass: 0.4 });
  const scaleY = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <section id="experience" className="band band-dark" aria-labelledby="experience-heading">
      <div className="wrap">
        <p className="kicker">Experience</p>
        <h2 id="experience-heading">Two roles, both current.</h2>
        <p className="section-intro">
          Engineering on the Expertex team, and teaching at TechSeeds.
        </p>
        <ol className="timeline" ref={ref}>
          <div className="timeline-line" aria-hidden="true">
            <motion.span style={{ scaleY: reduced ? 1 : scaleY }} />
          </div>
          {experience.map((role, index) => (
            <motion.li
              key={role.id}
              className="role-item"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <span className={role.current ? "dot is-current" : "dot"} aria-hidden="true" />
              <motion.article className="role-card" whileHover={reduced ? undefined : { y: -4 }}>
                <div className="role-mark" aria-hidden="true">
                  {role.mark}
                </div>
                <div>
                  <p className="role-meta">
                    <span>{role.dates}</span>
                    {role.current ? (
                      <span className="current">
                        <span className="current-dot" aria-hidden="true" />
                        Current
                      </span>
                    ) : null}
                  </p>
                  <p className="role-kicker">{role.role}</p>
                  <h3>{role.org}</h3>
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
                </div>
              </motion.article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
