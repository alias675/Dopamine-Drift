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
          <svg
            aria-hidden="true"
            className="h-14 w-14 text-white"
            viewBox="0 0 64 64"
            focusable="false"
          >
            <path
              d="M32 4c3 17 8 21 24 9-12 13-10 18 7 19-17 2-21 6-10 22-14-12-18-9-21 7-3-16-7-20-22-8 11-15 8-19-8-21 16-2 20-6 8-21 15 11 19 10 22-7Z"
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
            <path
              d="M32 12c2 11 6 14 17 7-8 8-7 12 5 13-12 1-15 4-8 15-9-8-12-6-14 5-2-11-5-13-15-5 7-10 5-13-6-15 11-1 14-4 6-14 10 7 13 6 15-6Z"
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="1.2"
            />
            <path d="M32 0v64M0 32h64M9 9l46 46M55 9 9 55" stroke="currentColor" strokeOpacity="0.72" />
            <circle cx="32" cy="32" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="1.9" fill="currentColor" />
          </svg>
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
