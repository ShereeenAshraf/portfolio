import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function Intro({ onDone }: { onDone: (done: boolean) => void }) {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduced === null) return;
    if (reduced) {
      onDone(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setShow(false);
      onDone(true);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [reduced, onDone]);

  const visible = show && reduced !== true;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="intro"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          role="presentation"
        >
          <motion.span
            className="intro-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.p
            className="intro-mark"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6, ease: "easeOut" }}
          >
            SA
          </motion.p>
          <motion.p
            className="intro-name"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.5 }}
          >
            Shereen Ashraf
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
