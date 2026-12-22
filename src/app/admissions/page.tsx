import type { Metadata } from "next";
import Link from "next/link";
import AdmissionsSteps from "@/components/motion/AdmissionsSteps";
import { Reveal, SplitHeading } from "@/components/motion/primitives";
import RequirementsTabs from "@/components/RequirementsTabs";
import { admissionSteps, school } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "Admissions",
  description: "How to apply to Temidire Group of Schools, Ondo City — Nursery, Primary and College admission, requirements and the online application.",
};

export default function AdmissionsPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-4xl px-6 pb-10 pt-20 text-center">
        <Reveal>
          <p className="text-sm tracking-wide text-gold-500">Admissions {school.session}</p>
          <SplitHeading text="Applying to Temidire" className="mt-3 font-serif text-4xl md:text-6xl" />
          <p className="mx-auto mt-6 max-w-2xl text-ivory-100/70">
            Admission is in progress for the {school.session} session. Applications are welcome for
            Nursery, Primary and College (JSS 1 – SSS 3).
          </p>
        </Reveal>
      </section>

      <AdmissionsSteps steps={admissionSteps} />

      {/* Requirements */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <Reveal>
          <h2 className="font-serif text-3xl">What you&apos;ll need</h2>
          <p className="mt-2 text-ivory-100/70">
            General document guide by level — confirm the current list with the school office, and bring originals when you visit.
          </p>
        </Reveal>
        <div className="mt-8">
          <RequirementsTabs />
        </div>
      </section>

      {/* Fees */}
      <section className="bg-ivory-100 py-24 text-navy-950">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl">Fees</h2>
            <p className="mt-3 max-w-2xl opacity-75">
              The current fee schedule is available from the school office or the bursary. Please contact the
              school for confirmed amounts before payment.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={`tel:${school.phone.replace(/[^\d+]/g, "")}`} className="rounded-full bg-navy-950 px-6 py-3 text-sm font-semibold text-ivory-100">
                Call {school.phone}
              </a>
              <a href={`mailto:${school.emails.info}`} className="rounded-full border-2 border-navy-950 px-6 py-3 text-sm font-semibold">
                Email the office
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <Reveal>
          <h2 className="font-serif text-3xl">Ready to apply?</h2>
          <p className="mx-auto mt-3 max-w-xl opacity-70">
            The online form takes about five minutes. You can stop and continue later — your answers save themselves.
          </p>
          <Link
            href="/admissions/apply"
            className="mt-8 inline-block rounded-full bg-gold-500 px-8 py-4 font-semibold text-navy-950 transition hover:brightness-110"
          >
            Start an application
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
