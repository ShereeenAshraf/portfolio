import { strengths } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function Strengths() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section
      id="strengths"
      className={reveal.className}
      ref={reveal.ref}
      aria-labelledby="strengths-heading"
    >
      <p className="kicker">02</p>
      <h2 id="strengths-heading">At a glance</h2>
      <p className="section-intro">
        Front-end engineering first. Design, teaching, and AI tools in support
        of that.
      </p>
      <ol className="strength-list">
        {strengths.map((item) => (
          <li key={item.number}>
            <span className="strength-no">{item.number}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
