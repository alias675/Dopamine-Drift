"use client";

import { motion } from "framer-motion";
import GlitchText from "./GlitchText";

export default function FinalSection() {
  return (
    <section className="relative min-h-[82vh] overflow-hidden px-3 py-10 sm:px-5 lg:px-8 lg:py-16">
      <div className="absolute inset-0 -z-10 opacity-50">
        <div className="h-full w-full bg-[radial-gradient(circle_at_50%_45%,white_0_1px,transparent_1.4px)] [background-size:6px_6px]" />
      </div>

      <div className="micro-type flex flex-wrap items-center justify-between gap-2 border-y border-white py-2">
        <span>FINAL FIELD RECORD</span>
        <span>DO NOT BEAUTIFY THE WARNING</span>
        <span>THE LOOP RETURNS</span>
      </div>

      <motion.div
        className="mega-wrap mt-10"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-180px" }}
        transition={{ duration: 0.72, ease: "easeOut" }}
      >
        <h2 className="mega-type">
          <GlitchText text="THE SYSTEM REMEMBERS THE SPIKE" active />
        </h2>
      </motion.div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_24rem]">
        <p className="max-w-5xl text-2xl font-black uppercase leading-[0.95] text-white/80 sm:text-4xl">
          The cue is archived. The peak is indexed. The next ordinary moment is compared against a
          flash that was never meant to become the standard.
        </p>
        <div className="grid gap-4">
          <div className="final-stamp px-5 py-4 text-center text-4xl leading-none sm:text-5xl">
            SYSTEM LOG SEALED
          </div>
          <div className="thin-box p-4">
            <p className="micro-type text-white/60">CTA / EXPERIMENTAL RECORD</p>
            <p className="mt-3 font-display text-5xl uppercase leading-none">BREAK THE LOOP</p>
          </div>
        </div>
      </div>

      <div className="micro-type mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/70 pt-3 text-white/55">
        <span>DOPAMINE DRIFT / FRONTEND POSTER STUDY</span>
        <a
          href="https://kr.pinterest.com/pin/734509020513683493/"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-white/35 underline-offset-4 hover:text-white"
        >
          VISUAL REFERENCE / PINTEREST ARCHIVE
        </a>
      </div>
    </section>
  );
}
