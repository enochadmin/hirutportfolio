import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const TOP_WORDS = ["Residential", "Sacred Space", "Urban Form", "Daylight", "Thresholds"];
const BOTTOM_WORDS = ["Massing", "Courtyards", "Interiors", "Materiality", "Proportion"];

export default function KineticMarquee({ topWords = TOP_WORDS, bottomWords = BOTTOM_WORDS }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const shiftLeft = useTransform(smoothProgress, [0, 1], ["4%", "-24%"]);
  const shiftRight = useTransform(smoothProgress, [0, 1], ["-22%", "4%"]);

  return (
    <section
      ref={ref}
      className="kinetic-band"
      aria-label="Architectural themes"
    >
      <div className="kinetic-row-mask">
        <motion.div
          className="kinetic-track kinetic-track-serif"
          style={reduceMotion ? undefined : { x: shiftLeft }}
        >
          {[...topWords, ...topWords].map((word, index) => (
            <span
              key={`top-${index}`}
              className={`kinetic-word${index % 2 === 1 ? " is-outline" : ""}`}
              aria-hidden={index >= topWords.length}
            >
              {word}
              <i className="kinetic-sep" aria-hidden="true">/</i>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="kinetic-row-mask">
        <motion.div
          className="kinetic-track kinetic-track-mono"
          style={reduceMotion ? undefined : { x: shiftRight }}
        >
          {[...bottomWords, ...bottomWords].map((word, index) => (
            <span
              key={`bot-${index}`}
              className="kinetic-chip"
              aria-hidden={index >= bottomWords.length}
            >
              <span className="kinetic-num">{String((index % bottomWords.length) + 1).padStart(2, "0")}</span>
              <span>{word}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
