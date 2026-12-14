import { useEffect, useRef } from "react";
import { Constellation } from "./Constellation.tsx";

export function Atmosphere() {
  const nebulaRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const nebula = nebulaRef.current;
    const pulse = pulseRef.current;
    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (nebula) {
        const blush = 18 + progress * 46;
        const mauve = 62 - progress * 28;
        nebula.style.setProperty("--nx1", `${72 - progress * 30}%`);
        nebula.style.setProperty("--ny1", `${28 + progress * 40}%`);
        nebula.style.setProperty("--nx2", `${18 + progress * 50}%`);
        nebula.style.setProperty("--ny2", `${70 - progress * 24}%`);
        nebula.style.setProperty("--glow", `${0.22 + Math.sin(progress * Math.PI) * 0.08}`);
        nebula.style.setProperty("--blush", `${blush}%`);
        nebula.style.setProperty("--mauve", `${mauve}%`);
      }
      if (pulse) pulse.style.top = `${progress * 100}%`;
    };
    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    return () => {
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
    };
  }, []);

  return (
    <div className="atmosphere" aria-hidden="true">
      <div className="nebula" ref={nebulaRef} />
      <Constellation />
      <div className="light-thread">
        <span ref={pulseRef} />
      </div>
    </div>
  );
}

export function StatusBar() {
  return (
    <div className="global-status">
      <p>
        <span className="status-dot" aria-hidden="true" />
        Available for freelance
      </p>
      <p>
        <span>Based in Fayoum, Egypt</span>
        <span>© 2026</span>
      </p>
    </div>
  );
}
