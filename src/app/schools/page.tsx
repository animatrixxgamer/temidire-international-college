import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, SplitHeading } from "@/components/motion/primitives";
import Crest from "@/components/motion/Crest";
import { schools } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "Our schools",
  description: "Nursery, Primary and College education at Temidire Group of Schools, Oka, Ondo City.",
};

const DETAIL: Record<string, string> = {
  nursery: "Early literacy, numeracy and social skills through guided play, stories and routines.",
  primary: "Established in 1980. Reading, writing, mathematics and science, taught with care and continuous assessment.",
  secondary:
    "Temidire International College offers junior and senior secondary education (JSS 1 – SSS 3), preparing pupils for BECE, WASSCE and NECO.",
};

export default function SchoolsPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-20 text-center">
        <Reveal>
          <p className="text-sm tracking-wide text-gold-500">Nursery · Primary · College</p>
          <SplitHeading text="The right start at every age" className="mt-3 font-serif text-3xl md:text-5xl" />
        </Reveal>
      </section>

      {schools.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`${i % 2 ? "bg-ivory-100 text-navy-950" : "bg-navy-950"} scroll-mt-20`}
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
            <Reveal className={i % 2 ? "md:order-2" : ""}>
              <p className="text-sm tracking-wide text-gold-500">{s.ages}</p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl">{s.name}</h2>
              <p className="mt-4 max-w-prose opacity-80">{s.line}</p>
              <p className="mt-4 max-w-prose text-sm opacity-60">{DETAIL[s.id]}</p>
              <p className="mt-6 text-sm opacity-60">
                For fees and admission requirements at this level, contact the school office.
              </p>
            </Reveal>
            <div className="flex items-center justify-center rounded-2xl border border-gold-500/25 bg-navy-900/40 p-10">
              <Crest className="h-48 w-48" />
            </div>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <Reveal>
          <h2 className="font-serif text-3xl">Not sure which class fits your child?</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-70">
            Send us the child&apos;s age and last school report — we&apos;ll advise the right entry point honestly.
          </p>
          <Link
            href="/admissions/apply"
            className="mt-8 inline-block rounded-full bg-gold-500 px-7 py-3 font-semibold text-navy-950 transition hover:brightness-110"
          >
            Start an application
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
