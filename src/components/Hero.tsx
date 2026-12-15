import { useEffect, useRef, type ReactNode } from "react";
import portrait from "../assets/photo-main.png";

export function Hero() {
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const photo = photoRef.current;
    if (!photo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const onMove = (event: PointerEvent) => {
      const rect = photo.getBoundingClientRect();
      const dx = ((event.clientX - (rect.left + rect.width / 2)) / rect.width) * 14;
      const dy = ((event.clientY - (rect.top + rect.height / 2)) / rect.height) * 12;
      const x = Math.max(-7, Math.min(7, dx));
      const y = Math.max(-7, Math.min(7, dy));
      photo.style.setProperty("--dx", `${x.toFixed(2)}px`);
      photo.style.setProperty("--dy", `${y.toFixed(2)}px`);
    };
    const onLeave = () => {
      photo.style.setProperty("--dx", "0px");
      photo.style.setProperty("--dy", "0px");
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className="hero" id="about">
      <div className="wrap">
        <div>
          <div className="kick code">&lt;/&gt; hello, I’m</div>
          <h1>
            <span className="line">
              <span>Shereen</span>
            </span>
            <span className="line">
              <span>Ashraf</span>
            </span>
          </h1>
          <div className="tag">I build, I teach, and I never stop learning.</div>
          <p className="lead">
            Software Engineer at <b>Expertex</b>, crafting React, TypeScript and React Native interfaces — and an
            instructor at <b>TechSeeds</b>, teaching programming, AI and game development to teenagers. I pick up new
            tools quickly, and I love sharing what I learn.
          </p>
          <div className="chips">
            <Chip label="Code" icon={<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />} />
            <Chip label="Design" icon={<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />} />
            <Chip
              label="AI"
              icon={
                <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
              }
            />
            <Chip label="Teaching" icon={<path d="M2 9l10-5 10 5-10 5L2 9zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" />} />
            <Chip
              label="Learning"
              icon={
                <path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4V5zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6V5z" />
              }
            />
            <Chip
              label="Productivity"
              icon={
                <>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12.5l3 3 5-6" />
                </>
              }
            />
          </div>
          <div className="cta">
            <a className="btn p" href="#work">
              View projects <span className="nudge">↓</span>
            </a>
            <a className="btn g" href={`${import.meta.env.BASE_URL}cv.pdf`} download>
              Download CV
            </a>
          </div>
        </div>
        <div className="photo" ref={photoRef}>
          <div className="halo" />
          <div className="arch">
            <img src={portrait} alt="Shereen Ashraf" />
          </div>
          <div className="float now">
            <small>Now</small>
            <b>Software Engineer · Expertex</b>
          </div>
          <div className="float also">
            <small>Also</small>
            <b>Instructor · TechSeeds</b>
          </div>
          <div className="float studied">
            <small>Studied</small>
            <b>BSc Computer Science &amp; AI</b>
          </div>
        </div>
      </div>
    </section>
  );
}

function Chip({ label, icon }: { label: string; icon: ReactNode }) {
  return (
    <span className="chip">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icon}
      </svg>
      {label}
    </span>
  );
}
