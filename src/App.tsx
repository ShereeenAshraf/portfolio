import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About.tsx";
import { AiWorkflow } from "./components/AiWorkflow.tsx";
import { Atmosphere, StatusBar } from "./components/Atmosphere.tsx";
import { BackToTop } from "./components/BackToTop.tsx";
import { Contact } from "./components/Contact.tsx";
import { Cursor } from "./components/Cursor.tsx";
import { Experience } from "./components/Experience.tsx";
import { Flow } from "./components/Flow.tsx";
import { Footer } from "./components/Footer.tsx";
import { Hero } from "./components/Hero.tsx";
import { Intro } from "./components/Intro.tsx";
import { Nav } from "./components/Nav.tsx";
import { Projects } from "./components/Projects.tsx";
import { Skills } from "./components/Skills.tsx";
import { SmoothScroll } from "./components/SmoothScroll.tsx";

export default function App() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback((done: boolean) => setReady(done), []);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("palette");
    const themes: Record<string, string> = {
      "1": "navy",
      "2": "noir",
      "3": "emerald",
      "4": "mauve",
    };
    const theme = id ? themes[id] : undefined;
    if (theme) document.documentElement.dataset.theme = theme;
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Intro onDone={onDone} />
      <SmoothScroll />
      <Atmosphere />
      <Cursor />
      <Nav />
      <main id="main">
        <Flow hero>
          <Hero play={ready} />
        </Flow>
        <Flow>
          <About />
        </Flow>
        <Flow>
          <Projects />
        </Flow>
        <Flow>
          <Experience />
        </Flow>
        <Flow>
          <Skills />
        </Flow>
        <Flow>
          <AiWorkflow />
        </Flow>
        <Flow>
          <Contact />
        </Flow>
      </main>
      <Footer />
      <StatusBar />
      <BackToTop />
    </>
  );
}
