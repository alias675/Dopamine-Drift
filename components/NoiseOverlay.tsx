"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function NoiseOverlay() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="noise-root"
      animate={reduceMotion ? undefined : { opacity: [0.12, 0.22, 0.16, 0.2] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
    />
  );
}
