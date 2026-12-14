import portrait from "../assets/profile-alt.jpg";
import { interests } from "../content.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function About() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section id="about" className={reveal.className} ref={reveal.ref} aria-labelledby="about-heading">
      <p className="kicker">01</p>
      <h2 id="about-heading">About</h2>
      <blockquote className="pull">
        <p>
          Ambitious, passionate, creative, and determined. Happiest when the
          work helps someone else learn, or ship.
        </p>
      </blockquote>

      <div className="about-grid">
        <figure className="about-photo">
          <img
            src={portrait}
            alt="Shereen Ashraf smiling in a casual indoor portrait, wearing a patterned hijab and black blazer."
            width={899}
            height={1123}
            loading="lazy"
            decoding="async"
          />
          <figcaption>Still learning. Still teaching.</figcaption>
        </figure>

        <div className="about-copy">
          <p>
            I’m a React and React Native developer with hands-on experience
            building responsive web and mobile apps. I work in JavaScript and
            TypeScript, with state management in Redux, Context API, and
            Zustand, and with modern UI libraries.
          </p>
          <p>
            What I care about in the front end is the last careful step: taking
            a design and making it a clean, pixel-accurate, performant
            interface. Figma, including simple interface design, supports that
            work. So do AI coding tools. I use Cursor and AI agents to build
            and ship faster, while the craft stays in the code.
          </p>
          <p>
            I also teach. At TechSeeds I teach a nine-month GameMaker track for
            ages 11 to 13, and programming and AI for secondary-school
            students. Helping someone else understand a thing is part of why I
            like this work. I’m based in Fayoum, Egypt.
          </p>
          <ul className="interest-row" aria-label="Interests">
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
