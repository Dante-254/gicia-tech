import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../lib/motion";

const WORDS = ["Software", "Cloud", "Mobile"];

export default function RotatingWord() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setIndex((value) => (value + 1) % WORDS.length),
      2400,
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <span className="g-rotator">
      <span className="sr-only">Software, Cloud and Mobile</span>
      <span aria-hidden="true">
        {reduced ? (
          WORDS[0]
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={WORDS[index]}
              className="g-rotator-word"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {WORDS[index]}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
