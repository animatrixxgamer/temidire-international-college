import type { Metadata } from "next";
import { Reveal, SplitHeading } from "@/components/motion/primitives";
import { school } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "Alumni",
  description: "Alumni of Temidire Group of Schools and Temidire International College — stay in touch.",
};

export default function AlumniPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-20 text-center">
        <Reveal>
          <p className="text-sm tracking-wide text-gold-500">Alumni</p>
          <SplitHeading text="Once Temidire, always Temidire" className="mt-3 font-serif text-3xl md:text-5xl" />
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-20">
        <Reveal>
          <div className="rounded-2xl border border-ivory-100/12 bg-navy-800/60 p-8 text-center">
            <h2 className="font-serif text-2xl">Alumni register</h2>
            <p className="mx-auto mt-3 max-w-xl text-ivory-100/70">
              We are building the Temidire alumni register. Alumni names, sets and profiles will be published here
              only after they are confirmed and approved.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-ivory-100 py-20 text-navy-950">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <h2 className="font-serif text-3xl">Are you a Temidire graduate?</h2>
            <p className="mx-auto mt-3 max-w-xl opacity-70">
              Send your name, set and what you do now, and we&apos;ll keep you in the loop for reunions and mentorship.
            </p>
            <a
              href={`mailto:${school.emails.info}?subject=Alumni%20register`}
              className="mt-8 inline-block rounded-full bg-navy-950 px-7 py-3 font-semibold text-ivory-100"
            >
              Join the alumni register
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
