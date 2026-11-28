"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Crest from "@/components/motion/Crest";
import { readJson } from "@/lib/readJson";

const STUDENT_ROLES = ["STUDENT", "PARENT"];

/** Only ever send people back to a page on this site. */
function safeNext(value: string | null) {
  if (!value) return null;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return null;
  return value;
}

export default function LoginForm() {
  const reduce = useReducedMotion();
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const expired = params.get("expired") === "1";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [show, setShow] = useState(false);
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");
  const [fix, setFix] = useState("");
  // A database fault blocks the very session that Admin → System health needs,
  // so the page says what is wrong before anyone types a password.
  const [serverIssue, setServerIssue] = useState<{ message: string; fix?: string } | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/status", { cache: "no-store" })
      .then(async (res) => ({ ok: res.ok, data: await readJson(res) }))
      .then(({ ok, data }) => {
        if (!live || ok || typeof data.message !== "string") return;
        setServerIssue({ message: data.message, fix: typeof data.fix === "string" ? data.fix : undefined });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    setFix("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, remember }),
      });
      const data = await readJson(res);
      if (!res.ok) {
        const fromServer = typeof data.error === "string" && data.error ? data.error : "";
        setError(
          fromServer ||
            (res.status >= 500
              ? "Sign-in is having a problem right now. Please try again in a minute."
              : "Login failed")
        );
        setFix(typeof data.fix === "string" ? data.fix : "");
        setState("idle");
        return;
      }
      const role = typeof data.role === "string" ? data.role : "";
      const home = typeof data.redirect === "string" ? data.redirect : "/admin";
      const isPupil = STUDENT_ROLES.includes(role);
      const dest = next && !(isPupil && next.startsWith("/admin")) ? next : home;
      router.push(dest);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      setState("idle");
    }
  };

  return (
    <motion.main
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`grid min-h-screen place-items-center px-6 pt-16 ${error ? "motion-safe:animate-wiggle" : ""}`}
    >
      <div className="w-full max-w-sm rounded-3xl border border-ivory-100/10 bg-navy-800/60 p-8 backdrop-blur">
        <Crest className="mx-auto h-20 w-16" motto="" />
        <h1 className="mt-4 text-center font-serif text-2xl">Portal login</h1>
        <p className="mt-1 text-center text-sm text-ivory-100/60">Staff, students and parents</p>

        {serverIssue && (
          <div className="mt-5 rounded-md border border-ember-500/40 bg-ember-500/10 px-3 py-2 text-xs text-ember-500">
            <p className="font-semibold">Sign-in is not working right now.</p>
            <p className="mt-1">{serverIssue.message}</p>
            {serverIssue.fix && <p className="mt-1 opacity-80">{serverIssue.fix}</p>}
          </div>
        )}

        {expired && !error && (
          <p className="mt-5 rounded-md border border-gold-500/30 bg-gold-500/10 px-3 py-2 text-center text-xs text-gold-300">
            Your session has ended. Sign in again to pick up where you left off.
          </p>
        )}

        <form onSubmit={submit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium">Email</label>
            <input
              id="email" type="email" required autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium">Password</label>
            <div className="relative">
              <input
                id="password" type={show ? "text" : "password"} required autoComplete="current-password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 pr-16 focus:border-gold-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 mt-0.5 -translate-y-1/2 text-xs text-ivory-100/50 hover:text-gold-500"
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ivory-100/70">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-ivory-100/30 bg-navy-950 accent-gold-500"
            />
            Keep me signed in on this device
          </label>
          {error && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-sm text-ember-500">{error}</p>
              {fix && <p className="mt-1 text-xs text-ember-500/70">{fix}</p>}
            </motion.div>
          )}
          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full rounded-full bg-gold-500 py-3 font-semibold text-navy-950 disabled:opacity-60"
          >
            {state === "sending" ? "Checking…" : "Sign in"}
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-ivory-100/40">
          Students, parents and staff all sign in here — we take you to the right place.
        </p>
        <p className="mt-2 text-center text-xs text-ivory-100/40">
          Forgotten your password?{" "}
          <Link href="/contact" className="text-gold-500 hover:underline">
            Ask the school office
          </Link>{" "}
          — or sign in and change it under My account.
        </p>
      </div>
    </motion.main>
  );
}
