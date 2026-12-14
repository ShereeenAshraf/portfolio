import { useInView, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import portrait from "../assets/profile-alt.jpg";
import { facts, interests, strengths } from "../content.ts";

gsap.registerPlugin(ScrollTrigger);

const statement =
  "I build responsive web and mobile apps, turn designs into clean interfaces, and teach teenagers to create with code.";

export function About() {
  const reduced = useReducedMotion();
  const quoteRef = useRef<HTMLQuoteElement>(null);

  useEffect(() => {
    const quote = quoteRef.current;
    if (!quote || reduced) return;
    const words = quote.querySelectorAll("span");
    const tween = gsap.to(words, {
      color: "#0E0E0E",
      stagger: 0.08,
      ease: "none",
      scrollTrigger: {
        trigger: quote,
        start: "top 75%",
        end: "bottom 55%",
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  return (
    <section id="about" className="band band-light" aria-labelledby="about-heading">
      <div className="wrap">
        <p className="kicker kicker-dark">About</p>
        <h2 id="about-heading">A developer who likes helping people learn.</h2>
        <blockquote className="statement" ref={quoteRef}>
          {statement.split(" ").map((word, index) => (
            <span key={`${word}-${index}`}>{word} </span>
          ))}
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
          </figure>
          <div>
            <p>
              I’m Shereen Ashraf, a React and React Native developer in Fayoum, Egypt. I build responsive web and mobile apps in JavaScript and TypeScript, with Redux, Context API, Zustand, and modern UI libraries.
            </p>
            <p>
              The work I care about is the last careful step: taking a design and making it a clean, pixel-accurate, performant interface. Figma, including simple interface design, supports that. So do Cursor and AI coding agents.
            </p>
            <p>
              I also teach. At TechSeeds I teach a nine-month GameMaker track for ages 11 to 13, and programming and AI for secondary-school students.
            </p>
            <ul className="interest-row" aria-label="Interests">
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="fact-row">
          {facts.map((fact) => (
            <li key={fact.label}>
              <CountUp value={fact.value} />
              <span>{fact.label}</span>
            </li>
          ))}
        </ul>
        <ul className="strength-grid">
          {strengths.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CountUp({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    if (!inView || reduced) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 800);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);

  return <strong ref={ref}>{reduced || !inView ? value : current}</strong>;
}
