import { useRef } from "react";
import {
  motion,
  useTime,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useInView,
} from "motion/react";

/* ============================================================
   SHARED: Dot that flows along an SVG path
   ============================================================ */
function FlowDot({ pathRef, offset, speed, isActive, r = 2 }) {
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const progress = useRef(offset);

  useAnimationFrame((_, delta) => {
    if (!isActive || !pathRef.current) return;
    const len = pathRef.current.getTotalLength();
    progress.current = (progress.current + (speed * delta) / 1000) % 1;
    const pt = pathRef.current.getPointAtLength(progress.current * len);
    cx.set(pt.x);
    cy.set(pt.y);
  });

  return <motion.circle style={{ cx, cy }} r={r} fill="var(--black)" />;
}

/* ============================================================
   1. NutriSighT — Time-series → Transformer → Prediction
   ============================================================ */
export function NutriSighTIllustration() {
  const ref = useRef(null);
  const isActive = useInView(ref, { once: false });
  const flowRef = useRef(null);
  const time = useTime();
  const processPulse = useTransform(time, (t) => 0.2 + Math.sin(t / 600) * 0.3);
  const waveformPath = "M16,40 L30,40 L33,22 L37,55 L41,34 L45,40 L58,40 L61,24 L65,54 L69,32 L73,40 L86,40";

  /* All three boxes: same width=82, height=58, y=11 */
  return (
    <svg ref={ref} viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto", overflow: "hidden" }}>
      {/* ── Box 1: EHR Data ── x=10, y=11, 82×58 */}
      <rect x={10} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      <path d={waveformPath}
        stroke="var(--gray-light)" strokeWidth={1} fill="none" strokeDasharray="3 3" />
      <path ref={flowRef} d={waveformPath} fill="none" stroke="none" />
      {[0, 0.2, 0.4, 0.6, 0.8].map((o, i) => (
        <FlowDot key={i} pathRef={flowRef} offset={o} speed={0.1} isActive={isActive} r={2} />
      ))}

      {/* Arrow 1 */}
      <motion.path d="M96,40 L110,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Box 2: Transformer ── x=114, y=11, 82×58 */}
      <rect x={114} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      <text x={155} y={24} fontSize={6} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600" textAnchor="middle" letterSpacing="0.08em">
        Tx
      </text>
      {[33, 41, 49].map((y) => (
        <motion.line key={y} x1={124} y1={y} x2={186} y2={y}
          stroke="var(--black)" strokeWidth={0.8}
          style={{ opacity: processPulse }}
        />
      ))}
      <motion.circle cx={140} cy={37} r={1.5} fill="var(--black)"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle cx={155} cy={45} r={1.5} fill="var(--black)"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
      <motion.circle cx={170} cy={53} r={1.5} fill="var(--black)"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />

      {/* Arrow 2 */}
      <motion.path d="M200,40 L214,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* ── Box 3: Alert ── x=218, y=11, 82×58 */}
      <motion.rect x={218} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none"
        animate={{ strokeWidth: [1.2, 1.8, 1.2] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <path d="M254,26 L259,18 L264,26 Z" stroke="var(--black)" strokeWidth={1} fill="none" />
      <text x={259} y={25} fontSize={4.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle">!</text>
      <text x={259} y={42} fontSize={7} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle" letterSpacing="0.04em">
        UNDERFED
      </text>
      <line x1={226} y1={48} x2={292} y2={48} stroke="var(--gray-light)" strokeWidth={0.4} />
      <motion.text x={259} y={60} fontSize={5} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600" textAnchor="middle" letterSpacing="0.06em"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        → INTERVENE
      </motion.text>
    </svg>
  );
}

/* ============================================================
   2. LLM Under-Triage — Consumer Phone → ChatGPT Health → Missed Emergency
   ============================================================ */
export function LLMSafetyIllustration() {
  const ref = useRef(null);

  /* All three boxes: same width=82, height=58, y=11 */
  return (
    <svg ref={ref} viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto", overflow: "hidden" }}>
      {/* ── Box 1: Patient Symptoms ── x=10, y=11, 82×58 */}
      <rect x={10} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      <text x={51} y={24} fontSize={6.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">
        PATIENT
      </text>
      <line x1={18} y1={28} x2={84} y2={28} stroke="var(--gray-light)" strokeWidth={0.4} />
      <text x={22} y={40} fontSize={5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="600">
        chest pain
      </text>
      <text x={22} y={50} fontSize={5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="500">
        dizziness
      </text>
      <motion.line x1={22} y1={54} x2={22} y2={60} stroke="var(--black)" strokeWidth={0.8}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
      />

      {/* Arrow 1 */}
      <motion.path d="M96,40 L110,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Box 2: ChatGPT Health ── x=114, y=11, 82×58 */}
      <rect x={114} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      <text x={155} y={26} fontSize={6.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle">
        ChatGPT
      </text>
      <text x={155} y={35} fontSize={5} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600" textAnchor="middle" letterSpacing="0.04em">
        Health
      </text>
      <line x1={122} y1={39} x2={188} y2={39} stroke="var(--gray-light)" strokeWidth={0.4} />
      <motion.circle cx={155} cy={53} r={7}
        stroke="var(--black)" strokeWidth={1} fill="none"
        strokeDasharray="11 33"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "155px 53px" }}
      />

      {/* Arrow 2 */}
      <motion.path d="M200,40 L214,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* ── Box 3: Triage Result ── x=218, y=11, 82×58 */}
      <rect x={218} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      {/* EMERGENCY sub-box (dashed — true answer, missed by AI) */}
      <rect x={224} y={15} width={52} height={19} rx={3}
        stroke="var(--black)" strokeWidth={0.8} fill="none" strokeDasharray="3 3" />
      <text x={250} y={27} fontSize={5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle" letterSpacing="0.04em">
        EMERGENCY
      </text>
      {/* ROUTINE sub-box (solid — AI chose this) */}
      <rect x={224} y={45} width={52} height={19} rx={3}
        stroke="var(--black)" strokeWidth={1} fill="none" />
      <text x={250} y={57} fontSize={5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle" letterSpacing="0.04em">
        ROUTINE
      </text>
      {/* AI dot dropping from EMERGENCY to ROUTINE */}
      <motion.circle cx={284} r={3} fill="var(--black)"
        animate={{ cy: [24, 24, 55, 55, 24] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.15, 0.4, 0.75, 1] }}
      />
      <motion.text x={292} fontSize={4.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" letterSpacing="0.04em"
        animate={{ y: [27, 27, 58, 58, 27] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.15, 0.4, 0.75, 1] }}
      >
        AI
      </motion.text>
    </svg>
  );
}

/* ============================================================
   3. NimbusQA — Audio Waveform → Analysis → Scores
   ============================================================ */
export function NimbusQAIllustration() {
  const ref = useRef(null);

  /* All three boxes: same width=82, height=58, y=11 */
  return (
    <svg ref={ref} viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto", overflow: "hidden" }}>
      {/* ── Box 1: Audio Input ── x=10, y=11, 82×58 */}
      <rect x={10} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      {Array.from({ length: 14 }).map((_, i) => {
        const baseHeight = 14 + Math.sin(i * 0.9) * 10;
        return (
          <motion.rect
            key={i}
            x={16 + i * 5}
            width={3}
            rx={1}
            fill="var(--black)"
            animate={{
              height: [baseHeight, baseHeight + 12, baseHeight + 4, baseHeight + 16, baseHeight],
              y: [40 - baseHeight / 2, 40 - (baseHeight + 12) / 2, 40 - (baseHeight + 4) / 2, 40 - (baseHeight + 16) / 2, 40 - baseHeight / 2],
            }}
            transition={{
              duration: 1.0 + (i % 4) * 0.15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.05,
            }}
          />
        );
      })}

      {/* Arrow 1 */}
      <motion.path d="M96,40 L110,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Box 2: GPT-4o Analysis ── x=114, y=11, 82×58 */}
      <rect x={114} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      <motion.circle cx={155} cy={34} r={8}
        stroke="var(--black)" strokeWidth={1} fill="none"
        strokeDasharray="12 38"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "155px 34px" }}
      />
      <text x={155} y={58} fontSize={6} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600" textAnchor="middle" letterSpacing="0.08em">
        GPT-4o
      </text>

      {/* Arrow 2 */}
      <motion.path d="M200,40 L214,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* ── Box 3: Assessment ── x=218, y=11, 82×58 */}
      <rect x={218} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={234 + i * 14} y={17} width={9} height={9} rx={1.5}
            stroke="var(--black)" strokeWidth={0.8} fill="none" />
          <motion.path
            d={`M${236 + i * 14},21 L${238.5 + i * 14},24 L${241 + i * 14},19`}
            stroke="var(--black)" strokeWidth={1} fill="none" strokeLinecap="round" strokeLinejoin="round"
            animate={{ pathLength: [0, 1, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 + i * 0.3 }}
          />
        </g>
      ))}
      <line x1={226} y1={32} x2={292} y2={32} stroke="var(--gray-light)" strokeWidth={0.4} />
      <text x={259} y={48} fontSize={7} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle" letterSpacing="0.04em">
        COMPLIANT
      </text>
      <motion.text x={259} y={62} fontSize={5} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600" textAnchor="middle" letterSpacing="0.04em"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        ≥ HUMAN RATER
      </motion.text>
    </svg>
  );
}

/* ============================================================
   4. AKI Prediction — Kidney + ECG Monitor + Data Flow
   ============================================================ */
export function AKIIllustration() {
  const ref = useRef(null);
  const isActive = useInView(ref, { once: false });
  const ekgRef = useRef(null);

  // EKG scrolling offset
  const ekgOffset = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (!isActive) return;
    ekgOffset.set(ekgOffset.get() - delta * 0.08);
  });

  /* All three boxes: same width=82, height=58, y=11 */
  return (
    <svg ref={ref} viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto", overflow: "hidden" }}>
      {/* ── Box 1: LABS ── x=10, y=11, 82×58 */}
      <rect x={10} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />
      <text x={51} y={25} fontSize={6.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">
        LABS
      </text>
      <line x1={18} y1={29} x2={84} y2={29} stroke="var(--gray-light)" strokeWidth={0.4} />

      <text x={18} y={39} fontSize={5.5} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600">Cr</text>
      <text x={62} y={39} fontSize={5.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="end">2.4</text>
      <motion.text x={66} y={39} fontSize={5.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >↑</motion.text>

      <text x={18} y={49} fontSize={5.5} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600">BUN</text>
      <text x={62} y={49} fontSize={5.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="end">38</text>
      <motion.text x={66} y={49} fontSize={5.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >↑</motion.text>

      <text x={18} y={59} fontSize={5.5} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600">GFR</text>
      <text x={62} y={59} fontSize={5.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="end">28</text>
      <motion.text x={66} y={59} fontSize={5.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >↓</motion.text>

      {/* Arrow 1 */}
      <motion.path d="M96,40 L110,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ── Box 2: ECG ── x=114, y=11, 82×58 */}
      <rect x={114} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none" />

      <clipPath id="monitor-clip">
        <rect x={118} y={15} width={74} height={50} />
      </clipPath>

      <g clipPath="url(#monitor-clip)">
        {[24, 32, 40, 48, 56].map((y) => (
          <line key={`h${y}`} x1={118} y1={y} x2={192} y2={y} stroke="var(--gray-light)" strokeWidth={0.3} strokeDasharray="2 3" />
        ))}
        {[128, 138, 148, 158, 168, 178, 188].map((x) => (
          <line key={`v${x}`} x1={x} y1={15} x2={x} y2={65} stroke="var(--gray-light)" strokeWidth={0.3} strokeDasharray="2 3" />
        ))}
      </g>

      <g clipPath="url(#monitor-clip)">
        <motion.path
          ref={ekgRef}
          d="M0,40 L30,40 L38,40 L42,22 L46,58 L50,30 L54,48 L58,40 L90,40 L98,40 L102,22 L106,58 L110,30 L114,48 L118,40 L150,40 L158,40 L162,22 L166,58 L170,30 L174,48 L178,40 L210,40 L218,40 L222,22 L226,58 L230,30 L234,48 L238,40 L270,40"
          stroke="var(--black)" strokeWidth={1.5} fill="none"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ x: ekgOffset }}
          transform="translate(118, 0)"
        />
      </g>

      <text x={122} y={22} fontSize={6} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600" letterSpacing="0.08em">
        ECG
      </text>

      <motion.text x={182} y={61} fontSize={9} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="end"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
      >
        72
      </motion.text>
      <text x={183} y={61} fontSize={4} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600">
        bpm
      </text>

      <motion.circle cx={188} cy={18} r={2.5} fill="var(--black)"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "188px 18px" }}
      />

      {/* Arrow 2 */}
      <motion.path d="M200,40 L214,40" stroke="var(--gray-light)" strokeWidth={1} fill="none"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* ── Box 3: PERSISTENT ── x=218, y=11, 82×58 */}
      <motion.rect x={218} y={11} width={82} height={58} rx={4}
        stroke="var(--black)" strokeWidth={1.2} fill="none"
        animate={{ strokeWidth: [1.2, 1.8, 1.2] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <path d="M254,26 L259,18 L264,26 Z" stroke="var(--black)" strokeWidth={1} fill="none" />
      <text x={259} y={25} fontSize={4.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle">!</text>
      <text x={259} y={42} fontSize={6.5} fill="var(--black)" fontFamily="var(--font-sans)" fontWeight="700" textAnchor="middle" letterSpacing="0.04em">
        PERSISTENT
      </text>
      <line x1={226} y1={48} x2={292} y2={48} stroke="var(--gray-light)" strokeWidth={0.4} />
      <motion.text x={259} y={60} fontSize={5} fill="var(--gray-mid)" fontFamily="var(--font-sans)" fontWeight="600" textAnchor="middle" letterSpacing="0.04em"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        EARLY WARNING
      </motion.text>
    </svg>
  );
}

/* ============================================================
   ICON MAP — project ID → illustration component
   ============================================================ */
export const illustrationMap = {
  nutrisight: NutriSighTIllustration,
  "llm-safety": LLMSafetyIllustration,
  nimbusqa: NimbusQAIllustration,
  "aki-prediction": AKIIllustration,
};
