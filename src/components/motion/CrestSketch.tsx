"use client";
import { motion } from "framer-motion";

// Gold line drawing of the school crest, listed in the order it is drawn.
const half = [
  // laurel stem and leaves
  "M84 166C50 156 30 122 40 72",
  "M40 82q-10-6-8-18q10 6 8 18M39 102q-13-2-15-14q13 1 15 14M43 122q-13 2-19-9q14-3 19 9M52 140q-12 6-21-3q12-7 21 3M67 156q-9 10-21 5q8-11 21-5",
];
const paths = [
  "M62 66H138V118Q136 148 100 166Q64 148 62 118Z", // shield
  "M100 30L140 44L100 58L60 44ZM78 51V64Q100 72 122 64V51M140 44V66l-3 10h6l-3-10", // cap
  "M100 72C86 86 92 97 100 100C110 97 113 86 105 80Q105 89 100 89Q96 82 100 72Z", // flame
  "M91 102H109L104 110L102 126H98L96 110Z", // torch
  "M100 130Q86 120 70 126V146Q86 141 100 150Q114 141 130 146V126Q114 120 100 130V150", // book
  "M76 133q10-2 18 3M76 139q10-2 18 3M106 136q6-4 12-4M108 144L128 116l5 3L113 147l-7 3Z", // lines and pen
  "M58 162Q100 190 142 162l4 12Q100 204 54 174Z", // ribbon
];

export default function CrestSketch({ still }: { still: boolean }) {
  const all = [...half.map((d) => ({ d, flip: false })), ...half.map((d) => ({ d, flip: true })), ...paths.map((d) => ({ d, flip: false }))];
  return (
    <svg viewBox="0 0 200 210" fill="none" stroke="#c9a24b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-52 w-52 md:h-60 md:w-60" aria-hidden>
      {all.map(({ d, flip }, i) => (
        <motion.path
          key={i}
          d={d}
          transform={flip ? "matrix(-1 0 0 1 200 0)" : undefined}
          initial={still ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: still ? 0 : 0.35 + (i < 4 ? i % 2 : i - 3) * 0.18, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}
