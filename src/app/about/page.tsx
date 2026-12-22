import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, SplitHeading, ImageReveal } from "@/components/motion/primitives";
import { Section, Item } from "@/components/motion/SmoothReveal";
import Crest from "@/components/motion/Crest";
import Timeline from "@/components/motion/Timeline";
import { school, leadership, history } from "@/content/siteContent";

export const metadata: Metadata = {
  title: "About us",
  description: "Temidire Group of Schools, Oka, Ondo City — our identity, motto, values, administration and campus.",
};

const FACILITIES = [
  { title: "Chemistry laboratory", text: "A dedicated chemistry laboratory with benches and apparatus for practical work.", src: "/images/science-lab.webp" },
  { title: "Physics laboratory", text: "A physics laboratory equipped for practical lessons.", src: "/images/physics-lab.webp" },
  { title: "Computer laboratory", text: "A computer laboratory where pupils learn digital skills.", src: "/images/computer-lab.webp" },
  { title: "Library", text: "A school library with shelves, reading desks and computers.", src: "/images/library.webp" },
  { title: "School buses", text: "Yellow school buses serving the school.", src: "/images/school-bus.webp" },
  { title: "School environment", text: "The school courtyard and assembly ground.", src: "/images/assembly.webp" },
];

export default function AboutPage() {
  const admin = leadership.find((p) => p.role === "School Administrator") ?? leadership[0];
  return (
    <main className="pt-16">
      {/* Intro */}
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-20 text-center">
        <Reveal>
          <Crest className="mx-auto h-36 w-36" />
          <p className="mt-6 text-sm tracking-wide text-gold-500">About us</p>
          <SplitHeading
            text="Temidire Group of Schools"
            className="mx-auto mt-3 max-w-2xl font-serif text-3xl md:text-5xl"
          />
          <p className="mx-auto mt-6 max-w-2xl text-ivory-100/70">
            Temidire Group of Schools is located at No. 6, Ola-Oluwa Street, Indico Junction, Oka, Ondo,
            Ondo State. The group provides Nursery, Primary and College education, with Temidire
            International College as the name of the college.
          </p>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-xl text-gold-500">“{school.motto}”</p>
        </Reveal>
      </section>

      {/* Motto, values and focus — ivory */}
      <section className="bg-ivory-100 py-24 text-navy-950">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
          <Reveal>
            <div className="border-l-2 border-gold-500 pl-6">
              <h2 className="font-serif text-2xl">Our motto</h2>
              <p className="mt-3 opacity-75">“{school.motto}”</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="border-l-2 border-gold-500 pl-6">
              <h2 className="font-serif text-2xl">Core values</h2>
              <p className="mt-3 opacity-75">{school.values.join(" · ")}</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="border-l-2 border-gold-500 pl-6">
              <h2 className="font-serif text-2xl">Our focus</h2>
              <p className="mt-3 opacity-75">{school.tagline}</p>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-14 max-w-4xl px-6">
          <p className="text-sm opacity-60">
            Our mission and vision statements will be published once management supplies and approves them.
            Please contact the school office for details.
          </p>
        </div>
      </section>

      {/* History — verified milestones only */}
      <section className="bg-navy-900 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="text-sm tracking-wide text-gold-500">Our history</p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">Primary School established in 1980</h2>
            <p className="mx-auto mt-4 max-w-2xl text-ivory-100/70">
              The Primary School was established in 1980. In 2016, the school was bought by Pastor Dayo and
              Sike Babatunde.
            </p>
          </Reveal>
        </div>
        <Timeline items={history} />
      </section>

      {/* School administration */}
      <Section className="bg-navy-950 py-24" parallax={0}>
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <p className="text-sm tracking-wide text-gold-500">School administration</p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">Administrative leadership</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-center gap-8 rounded-2xl border border-ivory-100/10 bg-navy-800/60 p-8 sm:flex-row sm:items-start">
              {admin.photo ? (
                <img
                  src={admin.photo}
                  alt={`${admin.name}, ${admin.role}`}
                  loading="lazy"
                  className="w-48 shrink-0 rounded-2xl object-cover object-top sm:w-56"
                  style={{ aspectRatio: "4 / 5" }}
                />
              ) : (
                <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full border-2 border-gold-500 bg-navy-950 font-serif text-3xl text-gold-500" aria-hidden>
                  DY
                </div>
              )}
              <div className="text-center sm:text-left">
                {!admin.photo && (
                  <p className="text-xs uppercase tracking-wider text-ivory-100/50">Official photograph to be added</p>
                )}
                <h3 className="mt-2 font-serif text-2xl">{admin.name}</h3>
                <p className="text-gold-500">{admin.role}</p>
                <p className="text-sm text-ivory-100/60">{admin.institution}</p>
                {admin.bio && (
                  <p className="mt-3 max-w-xl whitespace-pre-line text-sm text-ivory-100/75">{admin.bio}</p>
                )}
                <p className="mt-4 text-sm text-ivory-100/70">
                  Proprietor: Pastor Dayo Babatunde · Principal: Mr Femi Olayemi
                </p>
                <Link href="/about/leadership" className="mt-4 inline-block text-sm font-semibold text-gold-500 hover:text-gold-300">
                  Leadership &amp; staff →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Facilities — real photographs */}
      <section className="bg-navy-900 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-sm tracking-wide text-gold-500">School facilities</p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">Our campus</h2>
            <p className="mt-3 max-w-2xl text-ivory-100/70">
              Photographs of the school&apos;s laboratories, library, buses and courtyard.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((f, i) => (
              <Item key={f.title} className="overflow-hidden rounded-2xl border border-ivory-100/10 bg-navy-800">
                <ImageReveal src={f.src} alt={f.title} className="aspect-[4/3] w-full" />
                <div className="p-5">
                  <h3 className="font-serif text-xl text-gold-500">{f.title}</h3>
                  <p className="mt-2 text-sm text-ivory-100/70">{f.text}</p>
                </div>
              </Item>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
