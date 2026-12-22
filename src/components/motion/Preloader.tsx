"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import CrestSketch from "./CrestSketch";

// Time the emblem stays before the curtain wipes away.
const ENTRY_HOLD_MS = 3200;
// Hard ceiling: if the intro has not finished by now (e.g. the tab was opened
// in the background and timers are throttled), we dismiss anyway. This is the
// guarantee that the overlay can never sit over the page and swallow clicks.
const ENTRY_CEILING_MS = 4000;
// Time we allow the exit wipe to play before unmounting outright.
const EXIT_MS = 900;

type Phase = "idle" | "play" | "closing" | "gone";

export default function Preloader({ onDone }: { onDone?: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const doneNotified = useRef(false);
  const decided = useRef(false);

  const notifyDone = useCallback(() => {
    if (doneNotified.current) return;
    doneNotified.current = true;
    onDone?.();
  }, [onDone]);

  // Start closing (either naturally or by click). A wall-clock timer — not an
  // animation callback — is what guarantees the overlay is finally removed.
  const close = useCallback(() => {
    setPhase((p) => (p === "play" || p === "idle" ? "closing" : p));
    window.setTimeout(() => {
      setPhase("gone");
      notifyDone();
    }, reduce ? 50 : EXIT_MS);
  }, [notifyDone, reduce]);

  // Decide once, on mount, whether to play the intro at all.
  useEffect(() => {
    if (decided.current) return; // survives StrictMode's double-invoke
    decided.current = true;
    // Skip the whole intro in a background tab.
    if (typeof document !== "undefined" && document.hidden) {
      setPhase("gone");
      notifyDone();
      return;
    }
    try {
      if (sessionStorage.getItem("tmd-preloaded")) {
        setPhase("gone");
        notifyDone();
        return;
      }
      sessionStorage.setItem("tmd-preloaded", "1");
    } catch {
      /* storage blocked (private mode) — show the intro once, it self-dismisses */
    }
    setPhase("play");
  }, [notifyDone]);

  // Hold the emblem briefly, then close. A ceiling timer backs this up so a
  // throttled tab (or a stuck animation) can never leave the overlay covering the page.
  useEffect(() => {
    if (phase !== "play") return;
    const natural = window.setTimeout(close, reduce ? 250 : ENTRY_HOLD_MS);
    const ceiling = window.setTimeout(close, reduce ? 300 : ENTRY_CEILING_MS);
    return () => {
      window.clearTimeout(natural);
      window.clearTimeout(ceiling);
    };
  }, [phase, close, reduce]);

  if (phase === "gone") return null;

  const closing = phase === "closing";

  return (
    <div
      className="fixed inset-0 z-[10000] grid cursor-pointer place-items-center bg-transparent"
      onClick={close}
      role="button"
      aria-label="Skip intro"
      // Never let the overlay intercept clicks once it is on its way out.
      style={{ pointerEvents: closing ? "none" : "auto" }}
    >
      {/* curtain wipe: two halves slide apart */}
      {[0, 1].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-y-0 w-1/2 bg-navy-950"
          style={{ left: i ? "50%" : 0 }}
          initial={{ y: 0 }}
          animate={closing ? { y: i ? "100%" : "-100%" } : { y: 0 }}
          transition={{
            duration: reduce ? 0.01 : 0.9,
            ease: [0.76, 0, 0.24, 1],
            delay: closing ? i * 0.08 : 0,
          }}
        />
      ))}

      <motion.div
        className="relative flex flex-col items-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: closing ? 0 : 1 }}
        transition={{ duration: reduce ? 0.01 : 0.35 }}
      >
        {/* warm gold glow behind the emblem */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/15 blur-3xl"
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0.01 : 1.4, ease: "easeOut" }}
        />

        <div className="relative grid place-items-center">
          {/* gold rings: solid outer ring draws in, dashed inner ring drifts */}
          <svg
            aria-hidden
            viewBox="0 0 260 260"
            className="absolute h-72 w-72 md:h-80 md:w-80"
          >
            <motion.circle
              cx="130"
              cy="130"
              r="118"
              fill="none"
              stroke="#c9a24b"
              strokeOpacity="0.25"
              strokeWidth="1"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0.01 : 0.8 }}
            />
            <g transform="rotate(-90 130 130)">
              <motion.circle
                cx="130"
                cy="130"
                r="118"
                fill="none"
                stroke="#c9a24b"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduce ? 0.01 : 0.52, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </g>
            <motion.circle
              cx="130"
              cy="130"
              r="111"
              fill="none"
              stroke="#c9a24b"
              strokeWidth="1"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.52, delay: reduce ? 0 : 0.22, ease: "easeInOut" }}
            />
            <motion.circle
              cx="130"
              cy="130"
              r="104"
              fill="none"
              stroke="#c9a24b"
              strokeOpacity="0.55"
              strokeWidth="1"
              strokeLinecap="round"
              strokeDasharray="2 10"
              animate={reduce ? undefined : { strokeDashoffset: [0, -96] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          {/* official school emblem */}
          <motion.div
            className="relative"
            role="img"
            aria-label="Temidire Group of Schools emblem"
            initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduce ? 0.01 : 0.8, delay: 0, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <CrestSketch still={!!reduce} />
          </motion.div>
        </div>

        {!reduce &&
          [[4, 12], [92, 8], [-6, 52], [104, 46], [14, 80], [86, 76]].map(([x, y], i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute h-1 w-1 rounded-full bg-gold-500"
              style={{ left: `${x}%`, top: `${y}%` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0], y: -24 }}
              transition={{ duration: 2.2, delay: 0.3 + i * 0.15 }}
            />
          ))}

        {/* wordmark + motto fade up under the emblem */}
        <motion.div
          className="relative mt-14 text-center"
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0.01 : 0.8,
            delay: reduce ? 0 : 1.6,
            ease: [0.2, 0.7, 0.2, 1],
          }}
        >
          <p className="max-w-[18rem] px-2 font-serif text-lg leading-snug tracking-[0.18em] text-ivory-100/90 md:max-w-none">
            TEMIDIRE GROUP OF SCHOOLS
          </p>
          <p className="mt-2 text-[0.65rem] uppercase tracking-[0.3em] text-gold-500/90">
            Let Your Light Shine
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
