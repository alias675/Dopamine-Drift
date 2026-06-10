"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import GlitchText from "./GlitchText";

const overloadNotes = [
  "More signal does not guarantee more pleasure.",
  "The baseline can flatten while seeking behavior gets louder.",
  "A fast cue can feel like relief before it becomes a demand.",
  "The loop learns timing, place, texture, and anticipation."
];

export default function OverloadSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const x = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]);
  const skewY = useTransform(scrollYProgress, [0, 0.5, 1], ["-1.2deg", "0deg", "1.2deg"]);
  const filter = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["contrast(130%)", "contrast(230%)", "contrast(160%)"]
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-white px-3 py-10 sm:px-5 lg:px-8 lg:py-20"
    >
      <motion.div
        className="overload-panel p-4 sm:p-6 lg:p-8"
        style={{
          x: reduceMotion ? 0 : x,
          skewY: reduceMotion ? "0deg" : skewY,
          filter: reduceMotion ? "none" : filter
        }}
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="micro-type label-box mb-4 inline-flex px-3 py-2">ADDICTION / OVERLOAD LOG</p>
            <h2 className="section-type jitter">
              <GlitchText text="TOO MUCH SIGNAL" active />
            </h2>
            <p className="mt-6 max-w-4xl text-xl font-black uppercase leading-[0.95] text-white/80 sm:text-3xl">
              The reward system can become less sensitive while the search for the spike becomes
              more aggressive. What used to feel like pleasure starts behaving like voltage debt.
            </p>
          </div>

          <div className="grid gap-3">
            {overloadNotes.map((note, index) => (
              <motion.div
                key={note}
                className="thin-box p-4"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.42 }}
              >
                <div className="micro-type flex items-center justify-between border-b border-white pb-2">
                  <span>LOAD NOTE</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 font-display text-4xl uppercase leading-none">{note}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-4">
          {["RECEPTOR NOISE", "BASELINE DROP", "CUE LOCK", "SEARCH MODE"].map((item) => (
            <div key={item} className="border border-white bg-black p-4">
              <p className="micro-type text-white/60">SYSTEM WARNING</p>
              <p className="mt-2 font-display text-4xl uppercase leading-none">{item}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
