import { useCallback, useState } from "react";
import { About } from "./components/About.tsx";
import { BackToTop } from "./components/BackToTop.tsx";
import { Contact } from "./components/Contact.tsx";
import { Cursor } from "./components/Cursor.tsx";
import { Experience } from "./components/Experience.tsx";
import { Footer } from "./components/Footer.tsx";
import { Hero } from "./components/Hero.tsx";
import { Intro } from "./components/Intro.tsx";
import { Marquee } from "./components/Marquee.tsx";
import { Nav } from "./components/Nav.tsx";
import { Projects } from "./components/Projects.tsx";
import { Skills } from "./components/Skills.tsx";
import { SmoothScroll } from "./components/SmoothScroll.tsx";
import { Story } from "./components/Story.tsx";

export default function App() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback((done: boolean) => setReady(done), []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Intro onDone={onDone} />
      <SmoothScroll />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero play={ready} />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Story />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
