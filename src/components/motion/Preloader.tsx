"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

// Time the emblem stays before the curtain wipes away.
const ENTRY_HOLD_MS = 1500;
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

      {/* official school emblem */}
      <motion.div
        className="relative"
        role="img"
        aria-label="Temidire Group of Schools emblem"
        initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
        animate={closing ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0.01 : 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Image
          src="/images/school-emblem.png"
          alt=""
          width={1024}
          height={1024}
          priority
          sizes="256px"
          className="h-56 w-56 object-contain md:h-64 md:w-64"
        />
      </motion.div>
    </div>
  );
}
