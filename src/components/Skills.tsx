import { languages, skillGroups } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function Skills() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section id="skills" className={reveal.className} ref={reveal.ref} aria-labelledby="skills-heading">
      <p className="kicker">03</p>
      <h2 id="skills-heading">Skills</h2>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            {group.note ? <p>{group.note}</p> : null}
            {group.items ? (
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
        <article className="skill-group">
          <h3>Languages</h3>
          <ul className="language-list">
            {languages.map((language) => (
              <li key={language.name}>
                <span>{language.name}</span>
                <span>{language.level}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
