import { Fragment, useEffect, type CSSProperties } from "react";

export function AtmosphereMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce) return;
    const root = document.documentElement;

    const onScroll = () => {
      root.style.setProperty("--gs", `${(window.scrollY * 0.045).toFixed(1)}px`);
    };
    const onMove = (event: PointerEvent) => {
      if (!fine) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 14;
      root.style.setProperty("--gx", `${x.toFixed(1)}px`);
      root.style.setProperty("--gy", `${y.toFixed(1)}px`);
      root.style.setProperty("--cx", `${event.clientX}px`);
      root.style.setProperty("--cy", `${event.clientY}px`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div className="cursor-glow" aria-hidden="true" />;
}

export function Wipe({ text, as = "h2" }: { text: string; as?: "h2" | "h3" }) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className="wipe">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="word">
            <span style={{ "--d": index * 90 } as CSSProperties}>{word}</span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
