import { motion, useReducedMotion } from "framer-motion";
import { certificates, education, leadership } from "../content.ts";

export function Story() {
  const reduced = useReducedMotion();
  return (
    <section id="path" className="band band-dark" aria-labelledby="path-heading">
      <div className="wrap">
        <p className="kicker">Leadership and study</p>
        <h2 id="path-heading">Teams, a degree, and certificates.</h2>
        <ul className="lead-grid">
          {leadership.map((item, index) => (
            <motion.li
              key={item.org}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduced ? 0 : index * 0.06 }}
            >
              <p className="years">{item.years}</p>
              <h3>
                {item.role}, {item.org}
              </h3>
              <p>{item.detail}</p>
              <p className="recognition">{item.recognition}</p>
            </motion.li>
          ))}
        </ul>
        <div className="edu-layout">
          <article className="degree">
            <p className="years">{education.years}</p>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
          </article>
          <ul className="certificate-list">
            {certificates.map((item) => (
              <li key={item.name}>
                <p>{item.name}</p>
                <p>{item.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
