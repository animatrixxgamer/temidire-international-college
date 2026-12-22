"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, SplitHeading } from "@/components/motion/primitives";
import { ContactFallback } from "@/components/ContactFallback";
import { school } from "@/content/siteContent";

const SUBJECTS = ["Admissions enquiry", "Fees and payments", "School bus", "Administration enquiry", "General enquiry"];

export default function ContactPage() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: SUBJECTS[0], message: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [mapMode, setMapMode] = useState<"map" | "satellite">("map");
  // Confirmed school location: https://maps.app.goo.gl/61A9sxd9u2r91oRH9
  const schoolLat = 7.0603889;
  const schoolLon = 4.8408889;
  const mapSrc =
    mapMode === "map"
      ? `https://www.openstreetmap.org/export/embed.html?bbox=${schoolLon - 0.012}%2C${schoolLat - 0.012}%2C${schoolLon + 0.012}%2C${schoolLat + 0.012}&layer=mapnik&marker=${schoolLat}%2C${schoolLon}`
      : `https://maps.google.com/maps?q=Temidire+Group+of+Schools@${schoolLat},${schoolLon}&t=k&z=17&ie=UTF8&iwloc=&output=embed`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Failed to send");
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <main className="pt-16">
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-20 text-center">
        <Reveal>
          <SplitHeading text="Contact Us" className="mt-3 font-serif text-3xl md:text-5xl" />
          <p className="mx-auto mt-4 max-w-2xl text-ivory-100/70">Come and see us on an ordinary day.</p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 lg:grid-cols-2">
        {/* Info + map */}
        <Reveal>
          <div className="space-y-5">
            <div className="rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-5">
              <p className="text-xs uppercase tracking-wider text-ivory-100/50">Address</p>
              <p className="mt-1 font-semibold">{school.address}</p>
            </div>
            <div className="rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-5">
              <p className="text-xs uppercase tracking-wider text-ivory-100/50">Working hours</p>
              <p className="mt-1 font-semibold">{school.hours}</p>
            </div>
            <div className="rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-5">
              <p className="text-xs uppercase tracking-wider text-ivory-100/50">Principal</p>
              <p className="mt-1 font-semibold">Mr Femi Olayemi — Principal</p>
              <a
                href={`tel:${school.principalPhone.replace(/[^\d+]/g, "")}`}
                className="mt-1 inline-block font-semibold hover:text-gold-500"
              >
                {school.principalPhone}
              </a>
            </div>
            <div className="rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-5">
              <p className="text-xs uppercase tracking-wider text-ivory-100/50">School Administrator</p>
              <p className="mt-1 font-semibold">School Administrator</p>
              <p className="text-sm text-ivory-100/60">Official WhatsApp</p>
              <a
                href={`https://wa.me/${school.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-navy-950"
              >
                Chat with School Administrator
              </a>
            </div>
            <div className="rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-5">
              <p className="text-xs uppercase tracking-wider text-ivory-100/50">Email</p>
              <p className="mt-1 text-sm text-ivory-100/60">General enquiries</p>
              <a href={`mailto:${school.emails.info}`} className="break-all font-semibold hover:text-gold-500">
                {school.emails.info}
              </a>
              <p className="mt-3 text-sm text-ivory-100/60">Administration</p>
              <a href={`mailto:${school.emails.admin}`} className="break-all font-semibold hover:text-gold-500">
                {school.emails.admin}
              </a>
            </div>
            <a
              href={`https://wa.me/${school.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-navy-950"
            >
              Chat on WhatsApp
            </a>
            {school.socials?.facebook && (
              <div className="rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-5">
                <p className="text-xs uppercase tracking-wider text-ivory-100/50">Facebook</p>
                <a
                  href={school.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 font-semibold hover:text-gold-500"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7h2.3l.35-2.7h-2.65V9.5c0-.78.2-1.3 1.35-1.3h1.4V5.8c-.24-.03-1.07-.1-2-.1-1.98 0-3.35 1.2-3.35 3.45V11.3H8.5V14h2.45v7h2.55z" />
                  </svg>
                  Follow us on Facebook
                </a>
              </div>
            )}
            {/* Map of Ondo — OpenStreetMap by default, with optional satellite view and map links */}
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div role="group" aria-label="Map view" className="inline-flex overflow-hidden rounded-full border border-ivory-100/20">
                  <button
                    type="button"
                    onClick={() => setMapMode("map")}
                    aria-pressed={mapMode === "map"}
                    className={`px-3 py-1.5 text-xs font-semibold transition ${
                      mapMode === "map" ? "bg-gold-500 text-navy-950" : "text-ivory-100/70 hover:text-gold-500"
                    }`}
                  >
                    Map
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapMode("satellite")}
                    aria-pressed={mapMode === "satellite"}
                    className={`px-3 py-1.5 text-xs font-semibold transition ${
                      mapMode === "satellite" ? "bg-gold-500 text-navy-950" : "text-ivory-100/70 hover:text-gold-500"
                    }`}
                  >
                    Satellite
                  </button>
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-semibold">
                  <a
                    href="https://maps.app.goo.gl/61A9sxd9u2r91oRH9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-500 hover:text-gold-300"
                  >
                    Open in Google Maps ↗
                  </a>
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${7.0603889}&mlon=${4.8408889}#map=17/${7.0603889}/${4.8408889}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-500 hover:text-gold-300"
                  >
                    Open in OpenStreetMap ↗
                  </a>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-ivory-100/12">
                <iframe
                  key={mapMode}
                  title={mapMode === "map" ? "Map of Temidire Group of Schools" : "Satellite map of Temidire Group of Schools"}
                  src={mapSrc}
                  className={`h-64 w-full ${mapMode === "map" ? "grayscale-[30%]" : ""}`}
                  loading="lazy"
                />
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 -ml-2 -mt-2 h-4 w-4 rounded-full bg-gold-500"
                  initial={reduce ? false : { y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.4 }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-9 rounded-full bg-navy-950/90 px-2 py-0.5 text-xs font-semibold text-gold-500"
                >
                  Temidire Group of Schools
                </span>
              </div>
            </div>
            <p className="text-xs text-ivory-100/40">
              School address: {school.address}. The map shows the confirmed school location. Use the links
              above for directions.
            </p>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1}>
          {state === "done" ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-gold-500/30 bg-navy-800/60 p-10 text-center">
              <motion.svg viewBox="0 0 100 100" className="h-20 w-20">
                <motion.circle
                  cx="50" cy="50" r="44" fill="none" stroke="#C9A24B" strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }}
                />
                <motion.path
                  d="M30 52 45 66 72 36" fill="none" stroke="#0E7C5B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
                  initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.45 }}
                />
              </motion.svg>
              <h2 className="mt-6 font-serif text-2xl">Message sent</h2>
              <p className="mt-2 text-ivory-100/70">Thank you — the school office will reply to you.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5 rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">Your name *</label>
                <input
                  id="name" required value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium">Email</label>
                  <input
                    id="email" type="email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium">Phone</label>
                  <input
                    id="phone" type="tel" value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium">Subject</label>
                <select
                  id="subject" value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-ivory-100/50">
                  General enquiries go to {school.emails.info}. Administration enquiries go to {school.emails.admin}.
                </p>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium">Message *</label>
                <textarea
                  id="message" required rows={5} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-ivory-100/20 bg-navy-950 px-3 py-2.5 focus:border-gold-500 focus:outline-none"
                />
              </div>
              {state === "error" && (
                <ContactFallback
                  draft={{ name: form.name, email: form.email, phone: form.phone, subject: form.subject, message: form.message }}
                />
              )}
              <button
                type="submit"
                disabled={state === "sending"}
                className="w-full rounded-full bg-gold-500 py-3 font-semibold text-navy-950 disabled:opacity-60"
              >
                {state === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </main>
  );
}
