import { useReducedMotion, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function Cursor() {
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 28, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 350, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)");
    const enable = () => setOn(fine.matches);
    enable();
    fine.addEventListener("change", enable);
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => {
      fine.removeEventListener("change", enable);
      window.removeEventListener("pointermove", move);
    };
  }, [reduced, x, y]);

  if (reduced || !on) return null;

  return (
    <motion.div
      className="cursor-ring"
      style={{ left: sx, top: sy }}
      aria-hidden="true"
    />
  );
}
