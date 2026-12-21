import type { Metadata } from "next";
import { Reveal, SplitHeading, ImageReveal } from "@/components/motion/primitives";
import { Section, Item } from "@/components/motion/SmoothReveal";

export const metadata: Metadata = {
  title: "Student life",
  description: "Campus life at Temidire Group of Schools, Ondo City — assembly, school buses, facilities and activities.",
};

export default function StudentLifePage() {
  return (
    <main className="pt-16">
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-20 text-center">
        <Reveal>
          <p className="text-sm tracking-wide text-gold-500">Student life</p>
          <SplitHeading text="School is also what happens between lessons" className="mt-3 font-serif text-3xl md:text-5xl" />
          <p className="mx-auto mt-6 max-w-2xl text-ivory-100/70">
            Pupils at Temidire learn within a structured school day that includes assembly, lessons, practical work
            and time to grow in character.
          </p>
        </Reveal>
      </section>

      <Section className="bg-navy-900 py-24" parallax={0}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
          <Item>
            <ImageReveal src="/images/assembly.webp" alt="Pupils at morning assembly in the school courtyard" className="aspect-[16/9] w-full" />
          </Item>
          <Reveal>
            <h2 className="font-serif text-3xl">Morning assembly</h2>
            <p className="mt-4 text-ivory-100/75">
              The school day begins together in the courtyard with assembly, where pupils gather in uniform before lessons.
            </p>
          </Reveal>
        </div>
      </Section>

      <section className="bg-ivory-100 py-24 text-navy-950">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl">Practical learning and school buses</h2>
            <p className="mt-4 opacity-75">
              Pupils use the school&apos;s laboratories, computer room and library for practical learning. Yellow school
              buses are available for pupils who need transport.
            </p>
          </Reveal>
          <ImageReveal src="/images/school-bus.webp" alt="Yellow school buses parked in front of the school building" className="aspect-[16/9] w-full" />
        </div>
      </section>
    </main>
  );
}
