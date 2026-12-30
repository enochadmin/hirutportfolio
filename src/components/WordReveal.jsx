import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

function RevealToken({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span className="reveal-word" style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

export default function WordReveal({ text, className = "" }) {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 45%"],
  });

  const words = text.split(" ");

  if (reduceMotion) {
    return <p className={`word-reveal ${className}`}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={`word-reveal ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = Math.min(1, start + 1.6 / words.length);
          return (
            <RevealToken
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </span>
    </p>
  );
}
