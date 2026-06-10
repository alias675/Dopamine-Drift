"use client";

import { motion } from "framer-motion";
import { stimuli } from "@/data/stimuli";
import type { StimulusVisualKind } from "@/data/stimuli";
import GlitchText from "./GlitchText";
import StimulusVisual from "./StimulusVisual";

const featuredSpecimens: Array<{
  kind: StimulusVisualKind;
  label: string;
  title: string;
}> = [
  { kind: "brain", label: "REWARD CORTEX", title: "BRAIN / SIGNAL MAP" },
  { kind: "pill-bottle", label: "CHEMICAL INPUT", title: "PILLS / FAST SPIKE" },
  { kind: "feed-random", label: "VARIABLE REWARD", title: "FEED / RISK / RANDOM" }
];

export default function StimulusGrid() {
  return (
    <section id="stimulus-grid" className="border-b border-white px-3 py-10 sm:px-5 lg:px-8 lg:py-16">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="micro-type label-box mb-4 inline-flex px-3 py-2">STIMULUS GRID / FIELD INDEX</p>
          <h2 className="section-type">
            <GlitchText text="INPUTS THAT HIT" />
          </h2>
        </div>
        <p className="max-w-3xl self-end text-xl font-black uppercase leading-[0.95] text-white/80 sm:text-3xl">
          Each block is a black and white trigger specimen. Hover to invert the chemistry: more
          halftone, more border flicker, more visual pressure.
        </p>
      </div>

      <div className="specimen-strip mt-8">
        {featuredSpecimens.map((specimen, index) => (
          <motion.article
            key={specimen.kind}
            className="specimen-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ delay: index * 0.08, duration: 0.46, ease: "easeOut" }}
          >
            <StimulusVisual kind={specimen.kind} id={`featured-${specimen.kind}`} featured />
            <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white p-3">
              <span className="micro-type text-white/65">{specimen.label}</span>
              <span className="font-display text-3xl uppercase leading-none">{specimen.title}</span>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-120px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.055 } }
        }}
      >
        {stimuli.map((stimulus) => (
          <motion.article
            key={stimulus.slug}
            className="stimulus-card"
            variants={{
              hidden: { opacity: 0, y: 22 },
              show: { opacity: 1, y: 0 }
            }}
            whileHover={{ y: -4, filter: "invert(1) contrast(140%)" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <StimulusVisual kind={stimulus.visual} id={stimulus.slug} />
            <div className="relative z-10 grid gap-4 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="micro-type text-white/60">{stimulus.trigger}</p>
                  <h3 className="mt-1 font-display text-5xl uppercase leading-none sm:text-6xl">
                    {stimulus.title}
                  </h3>
                </div>
              </div>
              <p className="text-sm font-black uppercase leading-tight text-white/70">{stimulus.copy}</p>
              <div
                className="stimulus-meter"
                aria-label={`${stimulus.title} intensity ${stimulus.intensity} percent`}
              >
                <div className="stimulus-meter-fill" style={{ width: `${stimulus.intensity}%` }}>
                  <span>{stimulus.intensity}%</span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
