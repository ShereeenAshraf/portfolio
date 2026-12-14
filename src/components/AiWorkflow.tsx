import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Constellation } from "./Constellation.tsx";
import { brands } from "../brand-marks.ts";
import { BrandIcon } from "./icons.tsx";

gsap.registerPlugin(ScrollTrigger);

const prompt = "Design a login card with a soft gradient";

export function AiWorkflow() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [typed, setTyped] = useState(reduced ? prompt : "");
  const [progress, setProgress] = useState(reduced ? 1 : 0);

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 78%",
      end: "top 20%",
      scrub: 0.6,
      onUpdate: (self) => {
        const value = self.progress;
        setProgress(value);
        setTyped(prompt.slice(0, Math.floor(value * prompt.length * 1.35)));
      },
    });
    return () => trigger.kill();
  }, [reduced]);

  const show = (at: number) => progress >= at;

  return (
    <section id="ai" className="ai-flow" ref={ref} aria-labelledby="ai-heading">
      <Constellation variant="field" />
      <div className="wrap">
        <div className="ai-lead">
          <p className="kicker">AI workflow</p>
          <h2 id="ai-heading">From prompt to interface</h2>
        </div>
        <div className="ai-flow-stage">
          <div className="ai-prompt-col">
            <div className="prompt-card">
              <p>
                {typed || "\u00a0"}
                <span className="caret" aria-hidden="true" />
              </p>
              <span className={show(0.42) ? "generate is-on" : "generate"}>Generate</span>
            </div>
            <ul className="ai-chips" aria-label="Tools in this demo">
              <li>
                <BrandIcon icon={brands.figma} size={16} /> Figma
              </li>
              <li>
                <BrandIcon icon={brands.cursor} size={16} /> Cursor
              </li>
              <li>
                <BrandIcon icon={brands.react} size={16} /> React
              </li>
            </ul>
          </div>
          <div className={show(0.38) ? "ai-stream is-on" : "ai-stream"} aria-hidden="true">
            <svg viewBox="0 0 480 160" preserveAspectRatio="none">
              <defs>
                <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="rgba(242,184,204,0)" />
                  <stop offset="0.28" stopColor="#fff6f8" />
                  <stop offset="0.62" stopColor="#f2b8cc" />
                  <stop offset="1" stopColor="rgba(242,184,204,0)" />
                </linearGradient>
              </defs>
              <path className="ribbon-glow" d="M0,100 C70,110 110,18 210,36 C310,54 360,120 480,48" />
              <path className="ribbon-core" d="M0,100 C70,110 110,18 210,36 C310,54 360,120 480,48" />
              {reduced
                ? null
                : [0, 0.9, 1.7].map((begin) => (
                    <circle key={begin} r="6.5" fill="#fff">
                      <animateMotion
                        dur="2.7s"
                        begin={`${begin}s`}
                        repeatCount="indefinite"
                        path="M0,100 C70,110 110,18 210,36 C310,54 360,120 480,48"
                      />
                    </circle>
                  ))}
            </svg>
          </div>
          <article className="login-card" aria-hidden="true">
            <h3 className={show(0.48) ? "is-on" : ""}>Welcome Back</h3>
            <label className={show(0.58) ? "is-on" : ""}>Email Address</label>
            <label className={show(0.68) ? "is-on" : ""}>Password</label>
            <span className={show(0.78) ? "remember is-on" : "remember"}>Remember Me</span>
            <span className={show(0.88) ? "login-btn is-on" : "login-btn"}>Login</span>
          </article>
        </div>
      </div>
    </section>
  );
}
