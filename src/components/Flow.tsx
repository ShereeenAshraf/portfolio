import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function Flow({ children, hero = false }: { children: ReactNode; hero?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: hero ? ["start start", "end start"] : ["start 0.9", "end 0.12"],
  });
  const opacity = useTransform(scrollYProgress, hero ? [0.55, 1] : [0, 0.18, 0.82, 1], hero ? [1, 0.35] : [0.25, 1, 1, 0.3]);
  const y = useTransform(scrollYProgress, hero ? [0.7, 1] : [0, 0.2], hero ? [0, -24] : [42, 0]);
  const filter = useTransform(scrollYProgress, (value) => {
    if (reduced) return "none";
    const edge = hero
      ? Math.max(0, (value - 0.72) / 0.28)
      : value < 0.16
        ? (0.16 - value) / 0.16
        : value > 0.84
          ? (value - 0.84) / 0.16
          : 0;
    return `blur(${(edge * 7).toFixed(2)}px)`;
  });

  if (reduced) return <div className={hero ? "flow flow-hero" : "flow"}>{children}</div>;

  return (
    <motion.div ref={ref} className={hero ? "flow flow-hero" : "flow"} style={{ opacity, y, filter }}>
      {children}
    </motion.div>
  );
}
