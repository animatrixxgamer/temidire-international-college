"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { readJson } from "@/lib/readJson";

export default function ChangePassword() {
  const router = useRouter();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setDone(false);
    if (next !== confirm) {
      setError("The two new passwords do not match");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/account/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      const data = await readJson(res);
      if (!res.ok) {
        const message = typeof data.error === "string" ? data.error : "Could not change the password";
        throw new Error(
          res.status >= 500 ? "Could not change the password right now. Please try again." : message
        );
      }
      setCurrent("");
      setNext("");
      setConfirm("");
      setDone(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not change the password");
    } finally {
      setState("idle");
    }
  };

  return (
    <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl border border-ivory-100/10 bg-navy-800/60 p-6">
      <div>
        <label htmlFor="current" className="block text-sm font-medium">Current password</label>
        <input
          id="current" type="password" required autoComplete="current-password" value={current}
          onChange={(e) => setCurrent(e.target.value)}
          className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="next" className="block text-sm font-medium">New password</label>
        <input
          id="next" type="password" required minLength={8} autoComplete="new-password" value={next}
          onChange={(e) => setNext(e.target.value)}
          className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
        />
        <p className="mt-1 text-xs text-ivory-100/40">At least 8 characters. Use something you have not used here before.</p>
      </div>
      <div>
        <label htmlFor="confirm" className="block text-sm font-medium">Type it again</label>
        <input
          id="confirm" type="password" required minLength={8} autoComplete="new-password" value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
        />
      </div>
      {error && <p className="text-sm text-ember-500">{error}</p>}
      {done && (
        <p className="rounded-md border border-emerald-600/40 bg-emerald-600/10 px-3 py-2 text-sm text-emerald-500">
          Password changed. You are signed out on every other device; this one stays signed in.
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full bg-gold-500 px-6 py-2.5 font-semibold text-navy-950 disabled:opacity-60"
      >
        {state === "sending" ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
