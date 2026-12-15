import { Contact } from "./components/Contact.tsx";
import { AtmosphereMotion } from "./components/Motion.tsx";
import { Footer } from "./components/Footer.tsx";
import { Hero } from "./components/Hero.tsx";
import { Journey } from "./components/Journey.tsx";
import { Nav } from "./components/Nav.tsx";
import { Projects } from "./components/Projects.tsx";
import { Skills } from "./components/Skills.tsx";
import { useRevealAll } from "./components/useReveal.ts";

export default function App() {
  useRevealAll("page");

  return (
    <div id="top">
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <div className="bgfx" aria-hidden="true" />
      <div className="grid" aria-hidden="true" />
      <AtmosphereMotion />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
