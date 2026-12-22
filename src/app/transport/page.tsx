import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, SplitHeading, ImageReveal } from "@/components/motion/primitives";
import { school, transport } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "School bus",
  description: "School bus service of Temidire Group of Schools, Ondo — buses across Ondo town to Igunsin–Bagbe.",
};

export default function TransportPage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-4xl px-6 pb-10 pt-20 text-center">
        <Reveal>
          <p className="text-sm tracking-wide text-gold-500">School bus service</p>
          <SplitHeading text="School buses at Temidire" className="mt-3 font-serif text-3xl md:text-5xl" />
          <p className="mx-auto mt-6 max-w-2xl text-ivory-100/70">
            The school runs yellow buses for pupils. {transport.coverage} Stops, pickup times and fees are confirmed by the school office.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 md:grid-cols-2">
        <ImageReveal src="/images/school-bus.webp" alt="Yellow school buses parked in front of the school building" className="aspect-[4/3] w-full rounded-2xl" />
        <Reveal>
          <div className="rounded-2xl border border-gold-500/25 bg-navy-800 p-6">
            <h2 className="font-serif text-2xl">Coverage and fees</h2>
            <p className="mt-3 text-sm text-ivory-100/70">
              School buses operate throughout Ondo town, extending to Igunsin–Bagbe. Individual route stops,
              pickup times and term fees are not yet published here. Please contact the school office and
              they will confirm the nearest stop to your home and the current fee.
            </p>
            <ul className="mt-5 space-y-1 text-sm text-ivory-100/80">
              {school.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/[^\d+]/g, "")}`} className="font-semibold text-ivory-100 hover:text-gold-500">
                    {p}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${school.emails.info}`} className="break-all font-semibold text-ivory-100 hover:text-gold-500">
                  {school.emails.info}
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="bg-ivory-100 py-20 text-navy-950">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <h2 className="font-serif text-3xl">Questions about transport?</h2>
            <p className="mx-auto mt-3 max-w-xl opacity-70">
              Call the office on {school.phones.join(" or ")} or message us on WhatsApp — we&apos;ll confirm the nearest stop to your home.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-full bg-navy-950 px-7 py-3 font-semibold text-ivory-100"
            >
              Contact the school
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
