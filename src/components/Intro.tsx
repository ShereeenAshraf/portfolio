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
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [reduced, onDone]);

  const visible = show && reduced !== true;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
          role="presentation"
        >
          <motion.p
            className="intro-mark"
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            SA
          </motion.p>
          <motion.p
            className="intro-name"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            Shereen Ashraf
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
