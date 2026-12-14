import { About } from "./components/About.tsx";
import { Contact } from "./components/Contact.tsx";
import { Education } from "./components/Education.tsx";
import { Experience } from "./components/Experience.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { Leadership } from "./components/Leadership.tsx";
import { Projects } from "./components/Projects.tsx";
import { Skills } from "./components/Skills.tsx";
import { Strengths } from "./components/Strengths.tsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div className="wrap" id="top">
          <Hero />
        </div>
        <Now />
        <div className="wrap">
          <About />
          <Strengths />
          <Skills />
          <Experience />
          <Projects />
          <Leadership />
          <Education />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

function Now() {
  return (
    <aside className="now" aria-label="Current roles">
      <div className="wrap now-inner">
        <p>Now</p>
        <ul>
          <li>
            <a href="#experience">
              <span className="current-dot" aria-hidden="true" />
              Software Engineer, Expertex
            </a>
          </li>
          <li>
            <a href="#experience">
              <span className="current-dot" aria-hidden="true" />
              Instructor, TechSeeds
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
