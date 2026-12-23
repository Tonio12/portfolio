"use client";

import { motion, useReducedMotion } from "framer-motion";

// A drawn heart sound. Each beat has a strong first sound and a softer second
// one, which is the signal my final year project learned to classify.
function buildPath(width: number, height: number, beats: number) {
  const mid = height / 2;
  const points: string[] = [];
  const steps = 900;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width;
    const phase = ((i / steps) * beats) % 1;
    // Two bursts in every beat, at 12% and 45% of the cycle.
    const first = Math.exp(-Math.pow((phase - 0.12) / 0.035, 2));
    const second = Math.exp(-Math.pow((phase - 0.45) / 0.028, 2));
    const envelope = first * 1 + second * 0.55;
    const carrier = Math.sin(phase * Math.PI * 2 * 34);
    const murmur = Math.sin(phase * Math.PI * 2 * 9) * 0.02;
    const y = mid - (envelope * carrier + murmur) * (height * 0.42);
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(" ");
}

const WIDTH = 1200;
const HEIGHT = 180;
const PATH = buildPath(WIDTH, HEIGHT, 5);

export function HeartTrace() {
  const still = useReducedMotion();

  return (
    <figure className="w-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-auto text-[#b69121] dark:text-[#edc531]"
        role="img"
        aria-label="A recorded heart sound, drawn as a waveform with five beats"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          x2={WIDTH}
          y1={HEIGHT / 2}
          y2={HEIGHT / 2}
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <motion.path
          d={PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={still ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: 0.2 }}
        />
      </svg>
      <figcaption className="mt-3 text-sm text-muted-foreground max-w-xl">
        A heart sound. My final year project was a low-cost stethoscope that
        records this signal and flags the abnormal ones.
      </figcaption>
    </figure>
  );
}
