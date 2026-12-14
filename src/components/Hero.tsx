import portrait from "../assets/profile-main.jpg";

const cvHref = `${import.meta.env.BASE_URL}cv.pdf`;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro-heading">
      <div className="hero-intro">
        <p className="kicker">Fayoum, Egypt</p>
        <h1 id="intro-heading">
          <span className="name">Shereen</span>
          <span className="name name-italic">Ashraf</span>
          <span className="job-title">
            Front-End Developer
            <br />
            React & React Native
          </span>
        </h1>
        <p className="aka">
          <span className="sr-only">Known as </span>Sherry
        </p>
      </div>

      <figure className="hero-photo">
        <img
          src={portrait}
          alt="Shereen Ashraf smiling in a professional portrait, wearing a patterned hijab and black blazer against a dusty pink background."
          width={1000}
          height={1000}
          fetchPriority="high"
          decoding="async"
        />
        <figcaption>Fayoum, Egypt</figcaption>
      </figure>

      <div className="hero-rest">
        <p className="lede">
          I build responsive web and mobile apps, turn designs into clean
          interfaces, and teach teenagers to create with code.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            View Projects
          </a>
          <a className="btn btn-secondary" href="#contact">
            Contact
          </a>
          <a className="btn btn-secondary" href={cvHref} download="Shereen-Ashraf-CV.pdf">
            Download CV
          </a>
        </div>
        <p className="hero-meta">Arabic, native · English, intermediate</p>
      </div>
    </section>
  );
}
