"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import GlitchText from "./GlitchText";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 900], [0, -110]);
  const eyeY = useTransform(scrollY, [0, 900], [0, 70]);

  return (
    <section className="relative min-h-screen overflow-hidden border-b border-white px-3 pb-8 pt-3 sm:px-5 lg:px-8">
      <div className="micro-type flex flex-wrap items-center justify-between gap-2 border-y border-white py-2 text-white">
        <span>NEURAL FILE / 000-DOPA</span>
        <span>REWARD SYSTEM OBSERVATION</span>
        <span>HIGH CONTRAST FIELD COPY</span>
      </div>

      <motion.div className="mega-wrap mt-4" style={{ y: reduceMotion ? 0 : titleY }}>
        <h1 className="mega-type hero-mega-type">
          <GlitchText text="DOPAMINE" active />
        </h1>
      </motion.div>

      <div className="mt-3 grid items-center gap-3 lg:grid-cols-[4.25rem_1fr]">
        <div className="hidden h-16 w-16 items-center justify-center border border-white lg:flex">
          <div className="relative h-14 w-14">
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white" />
            <span className="absolute inset-3 rotate-45 border border-white" />
            <span className="absolute inset-7 rounded-full bg-white" />
          </div>
        </div>
        <div className="label-box micro-type flex min-h-16 items-center justify-center px-5 py-2 text-center text-[0.7rem] sm:text-sm lg:px-7 lg:text-[0.82rem]">
          IT LETS YOUR BRAIN KNOW SOMETHING FEELS GOOD / LOVE, SEX, RISK, STATUS,
          SUGAR, NOVELTY, AND DRUGS CAN TRIGGER THIS HORMONE SIGNAL.
        </div>
      </div>

      <div className="mt-4">
        <motion.div
          className="bio-eye"
          style={{
            y: reduceMotion ? 0 : eyeY
          }}
        >
          <Image
            src="/images/hero-eye-xerox.png"
            alt="A degraded black and white macro photograph of a dilated human eye"
            fill
            priority
            sizes="100vw"
            className="hero-eye-image"
          />
        </motion.div>
      </div>
    </section>
  );
}
