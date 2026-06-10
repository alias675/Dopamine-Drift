"use client";

import { Fragment, useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import GlitchText from "./GlitchText";

const loopSteps = [
  {
    index: "01",
    title: "STIMULUS",
    tag: "CUE ENTERS",
    pressure: 36,
    x: 8,
    y: 66,
    copy: "A signal appears: image, taste, risk, touch, score, notification, memory."
  },
  {
    index: "02",
    title: "DOPAMINE SPIKE",
    tag: "PREDICTION LIFT",
    pressure: 88,
    x: 24,
    y: 18,
    copy: "The system marks the input as worth attention and prepares the body to move."
  },
  {
    index: "03",
    title: "CRAVING",
    tag: "SEEKING MODE",
    pressure: 74,
    x: 42,
    y: 30,
    copy: "The cue becomes a route. Attention narrows around the fastest way back."
  },
  {
    index: "04",
    title: "TOLERANCE",
    tag: "BASELINE SHIFT",
    pressure: 54,
    x: 60,
    y: 48,
    copy: "Repeated peaks can make the same hit feel smaller and the gap feel louder."
  },
  {
    index: "05",
    title: "CRASH",
    tag: "AFTERIMAGE",
    pressure: 25,
    x: 77,
    y: 76,
    copy: "The spike fades. The contrast between high and ordinary becomes the message."
  },
  {
    index: "06",
    title: "REPEAT",
    tag: "CLOSED CIRCUIT",
    pressure: 96,
    x: 92,
    y: 22,
    copy: "The remembered peak trains the next search before the decision feels conscious."
  }
];

export default function RewardLoop() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const waveDrift = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const scanDrift = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={sectionRef} className="reward-section overflow-hidden border-b border-white px-3 py-10 sm:px-5 lg:px-8 lg:py-16">
      <div className="reward-shell">
        <div className="reward-head">
          <p className="micro-type label-box inline-flex px-3 py-2">REWARD LOOP / CLOSED TEST</p>
          <h2 className="section-type reward-title">
            <GlitchText text="STIMULUS -> SPIKE -> CRASH" />
          </h2>
          <p className="reward-lede">
            Not a clean diagram. A loop printed like a lab sheet after the copier is too hot. The arrows are behavioral,
            chemical, environmental, and remembered.
          </p>
        </div>

        <motion.div
          className="reward-lab"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-140px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } }
          }}
        >
          <motion.aside
            className="reward-command"
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="reward-state-grid">
              {["CUE", "SEEK", "LOW"].map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <div className="reward-printout">
              <span className="micro-type">FIELD NOTE / 0609</span>
              <p>THE SPIKE DOES NOT END WHEN THE SIGNAL ENDS. IT LEAVES A MAP.</p>
            </div>
            <div className="reward-baseline">
              <span>BASELINE</span>
              <strong>SHIFT</strong>
              <small>ordinary reward feels quieter after repeated peaks</small>
            </div>
          </motion.aside>

          <motion.div
            className="reward-scope"
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="reward-scope-head micro-type">
              <span>NEURAL PRESSURE TRACE</span>
              <span>CLOSED CIRCUIT / HUMAN OBSERVATION</span>
            </div>

            <motion.div className="reward-scanline" style={{ x: scanDrift }} />
            <motion.div className="reward-wave-layer" style={{ x: waveDrift }}>
              <svg className="reward-wave" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path className="reward-wave-shadow" d="M 3 68 C 10 66, 14 60, 18 43 C 22 18, 25 8, 30 20 C 35 36, 39 28, 44 30 C 52 34, 56 42, 61 49 C 68 58, 70 72, 77 76 C 84 80, 86 44, 92 22 C 95 12, 98 18, 100 16" />
                <path className="reward-wave-main" d="M 3 68 C 10 66, 14 60, 18 43 C 22 18, 25 8, 30 20 C 35 36, 39 28, 44 30 C 52 34, 56 42, 61 49 C 68 58, 70 72, 77 76 C 84 80, 86 44, 92 22 C 95 12, 98 18, 100 16" />
                <path className="reward-baseline-line" d="M 0 58 H 100" />
              </svg>
            </motion.div>

            <div className="reward-scope-word" aria-hidden="true">SPIKE</div>
            <ol className="reward-node-field" aria-label="Reward loop pressure points">
              {loopSteps.map((step) => (
                <motion.li
                  key={step.index}
                  className={`reward-node ${step.x > 74 ? "is-right" : ""} ${step.y > 70 ? "is-low" : ""}`}
                  style={
                    {
                      "--node-x": `${step.x}%`,
                      "--node-y": `${step.y}%`,
                      "--pressure": `${step.pressure}%`
                    } as CSSProperties
                  }
                  variants={{ hidden: { opacity: 0, scale: 0.86 }, show: { opacity: 1, scale: 1 } }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <span className="reward-node-pin" />
                  <span className="reward-node-plate">
                    <b>{step.index}</b>
                    <em>{step.title}</em>
                    <i>{step.pressure}</i>
                  </span>
                </motion.li>
              ))}
            </ol>
          </motion.div>

          <motion.div
            className="reward-logbook"
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="reward-logbook-head micro-type">
              <span>OBSERVED PRESSURE</span>
              <span>REPORT // NOT LINEAR</span>
            </div>
            <ol>
              {loopSteps.map((step) => (
                <Fragment key={step.index}>
                  <li
                    className={`reward-log-row ${step.index === "02" || step.index === "05" ? "is-wide" : ""}`}
                    style={{ "--pressure": `${step.pressure}%` } as CSSProperties}
                  >
                    <span className="reward-log-index">{step.index}</span>
                    <div className="reward-log-copy">
                      <span>{step.tag}</span>
                      <strong>{step.title}</strong>
                      <p>{step.copy}</p>
                    </div>
                    <div className="reward-log-meter" aria-label={`${step.title} pressure ${step.pressure} out of 100`}>
                      <span />
                      <b>{step.pressure}</b>
                    </div>
                  </li>
                  {step.index === "04" ? (
                    <li className="reward-null-field" aria-hidden="true">
                      <span className="micro-type">SIGNAL LOSS / RECEPTOR NOISE</span>
                      <strong>NULL FIELD</strong>
                      <small>scan gap 04B / baseline overexposed</small>
                    </li>
                  ) : null}
                </Fragment>
              ))}
            </ol>
          </motion.div>
        </motion.div>

        <div className="reward-footer-strip micro-type">
          <span>STIMULUS</span>
          <span>DOPAMINE SPIKE</span>
          <span>CRAVING</span>
          <span>TOLERANCE</span>
          <span>CRASH</span>
          <span>REPEAT</span>
        </div>
      </div>
    </section>
  );
}
