import { leadership } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function Leadership() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section
      id="leadership"
      className={reveal.className}
      ref={reveal.ref}
      aria-labelledby="leadership-heading"
    >
      <p className="kicker">06</p>
      <h2 id="leadership-heading">Leadership and volunteering</h2>
      <p className="section-intro">
        Creative teams, community work, and a habit of showing up for people.
      </p>
      <ol className="leadership-list">
        {leadership.map((item) => (
          <li key={item.org}>
            <p className="years">{item.years}</p>
            <h3>
              {item.role}, {item.org}
            </h3>
            <p>{item.detail}</p>
            <p className="recognition">{item.recognition}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
