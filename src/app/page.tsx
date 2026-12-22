import Hero from "@/components/Hero";
import SchoolSpines from "@/components/SchoolSpines";
import WhyRibbon from "@/components/WhyRibbon";
import Testimonials from "@/components/motion/Testimonials";
import Timeline from "@/components/motion/Timeline";
import { Marquee, CountUp, Gallery } from "@/components/motion/Extras";
import { Section, Item } from "@/components/motion/SmoothReveal";
import { Reveal, SplitHeading } from "@/components/motion/primitives";
import { TransitionLink } from "@/components/motion/PageTransition";
import { stats, testimonials, galleryImages, school, history } from "@/content/siteContent";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getNews() {
  try {
    const rows = await prisma.newsPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 4,
    });
    return rows;
  } catch {
    return [];
  }
}

async function getEvents() {
  try {
    return await prisma.event.findMany({
      where: { published: true, date: { gte: new Date() } },
      orderBy: { date: "asc" },
      take: 3,
    });
  } catch {
    return [];
  }
}

const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" });

export default async function HomePage() {
  const [news, events] = await Promise.all([getNews(), getEvents()]);
  const [featured, ...rest] = news;

  return (
    <main>
      <Hero />

      {/* Admissions marquee */}
      <div className="border-y border-gold-500/20 bg-navy-950">
        <Marquee items={[`Admissions open: ${school.session}`, "Nursery · Primary · College", "Oka, Ondo City, Ondo State"]} />
      </div>

      {/* Our schools — book spines */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="text-sm tracking-wide text-gold-500">Nursery · Primary · College</p>
          <SplitHeading text="One school for the whole journey" className="mt-2 font-serif text-3xl md:text-5xl" />
        </Reveal>
        <div className="mt-12">
          <SchoolSpines />
        </div>
      </section>

      {/* Why Temidire — ivory */}
      <section className="bg-ivory-100 py-24 text-navy-950">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-sm tracking-wide text-navy-700">Why Temidire</p>
            <h2 className="mt-2 font-serif text-3xl md:text-5xl">What we stand for</h2>
          </Reveal>
          <div className="mt-14">
            <WhyRibbon />
          </div>
        </div>
      </section>

      {/* Numbers band — original first-version section from 6b91bc0 */}
      <Section className="bg-navy-800 py-24" parallax={0}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4">
          {stats.map((s) => (
            <Item key={s.label} className="text-center">
              <p className="font-serif text-5xl text-gold-500 md:text-6xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-ivory-100/70">{s.label}</p>
            </Item>
          ))}
        </div>
      </Section>

      {/* History — verified milestones only */}
      <section className="bg-navy-900 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="text-sm tracking-wide text-gold-500">Our history</p>
            <SplitHeading text="Rooted in 1980" className="mt-2 font-serif text-3xl md:text-5xl" />
            <p className="mx-auto mt-4 max-w-2xl text-ivory-100/70">
              The Primary School was established in 1980. In 2016, the school was bought by Pastor Dayo
              and Sike Babatunde.
            </p>
          </Reveal>
        </div>
        <Timeline items={history} />
        <div className="text-center">
          <TransitionLink
            href="/about"
            className="inline-block rounded-full border border-gold-500/50 px-6 py-2.5 text-sm font-semibold text-gold-500 transition hover:bg-gold-500/10"
          >
            Read our story →
          </TransitionLink>
        </div>
      </section>

      {/* News + events — ivory */}
      <section className="bg-ivory-100 py-24 text-navy-950">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <div className="flex items-end justify-between">
                <h2 className="font-serif text-3xl md:text-4xl">Latest news</h2>
                <TransitionLink href="/news" className="text-sm font-semibold text-navy-700 hover:text-gold-600">
                  All news →
                </TransitionLink>
              </div>
            </Reveal>
            {featured ? (
              <Reveal delay={0.1}>
                <TransitionLink href={`/news/${featured.slug}`} className="mt-8 block rounded-2xl border border-navy-950/10 bg-white/60 p-8 transition hover:border-gold-500">
                  <p className="text-sm text-navy-700">{fmtDate(new Date(featured.createdAt))}</p>
                  <h3 className="mt-2 font-serif text-2xl md:text-3xl">{featured.title}</h3>
                  <p className="mt-3 opacity-75">{featured.excerpt}</p>
                </TransitionLink>
              </Reveal>
            ) : (
              <p className="mt-8 rounded-2xl border border-navy-950/10 bg-white/60 p-6 opacity-75">
                School news and announcements will appear here once they are published by the school office.
              </p>
            )}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {rest.map((n, i) => (
                <Reveal key={n.id} delay={0.1 + i * 0.08}>
                  <TransitionLink href={`/news/${n.slug}`} className="block h-full rounded-2xl border border-navy-950/10 bg-white/60 p-5 transition hover:border-gold-500">
                    <p className="text-xs text-navy-700">{fmtDate(new Date(n.createdAt))}</p>
                    <h4 className="mt-1 font-semibold leading-snug">{n.title}</h4>
                    <p className="mt-2 line-clamp-3 text-sm opacity-70">{n.excerpt}</p>
                  </TransitionLink>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Reveal>
              <h2 className="font-serif text-2xl">Coming up</h2>
              {events.length > 0 ? (
                <ul className="mt-6 space-y-4">
                  {events.map((e) => (
                    <li key={e.id} className="flex gap-4 rounded-2xl border border-navy-950/10 bg-white/60 p-4">
                      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-navy-950 text-center text-ivory-100">
                        <span className="text-[10px] uppercase">{new Date(e.date).toLocaleString("en-NG", { month: "short" })}</span>
                        <span className="font-serif text-xl leading-none">{new Date(e.date).getDate()}</span>
                      </div>
                      <div>
                        <p className="font-semibold">{e.title}</p>
                        {e.where && <p className="text-sm opacity-70">{e.where}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 rounded-2xl border border-navy-950/10 bg-white/60 p-4 text-sm opacity-75">
                  Upcoming events will be listed here once the school publishes them.
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials — approved quotes, or clearly marked quote slots until supplied */}
      <section className={`bg-navy-950 ${testimonials.length > 0 ? "py-12" : "py-24"}`}>
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="text-center">
              <p className="text-sm tracking-wide text-gold-500">In their words</p>
              <SplitHeading text="Voices from our school" className="mt-2 font-serif text-3xl md:text-5xl" />
            </div>
          </Reveal>
          {testimonials.length > 0 ? (
            <Testimonials items={testimonials} />
          ) : (
            <>
              <Reveal delay={0.1}>
                <p className="mx-auto mt-4 max-w-2xl text-center text-ivory-100/70">
                  Approved quotes from our community. The parent card stays reserved until an approved
                  parent testimonial is supplied.
                </p>
              </Reveal>
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {[
                  {
                    quote:
                      "Aspire to acquire what you desire, do not retire, but refire until you attain your desire and never forget the Messiah.",
                    name: "Mr. Victor Tolulope Alabi (Mr. Vota)",
                    role: "Physics Teacher",
                    category: "Teacher",
                    anonymous: false,
                  },
                  {
                    quote:
                      "I don't chase recognition; I build excellence until recognition has no choice but to find me.",
                    name: "Adeoye Ademola Daniel",
                    role: "Temidire Alumnus",
                    category: "Alumnus",
                    anonymous: false,
                  },
                  {
                    // INTERNAL NOTE: placeholder only. Replace with an approved parent quote when available.
                    quote: "Awaiting an approved parent testimonial.",
                    name: "A Temidire Parent",
                    role: "ANONYMOUS PARENT",
                    category: "Parent",
                    anonymous: true,
                    placeholder: true,
                  },
                ].map((card, i) => (
                  <Reveal key={card.category} delay={0.1 + i * 0.1} className="h-full">
                    <figure className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold-500/20 bg-navy-800/70 p-8">
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -right-2 -top-8 font-serif text-[7rem] leading-none text-gold-500/15"
                      >
                        &rdquo;
                      </span>
                      <span aria-hidden className="font-serif text-5xl leading-none text-gold-500/60">
                        &ldquo;
                      </span>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold-500/80">
                        {card.category}
                      </p>
                      <blockquote
                        className={`mt-4 flex-1 font-serif text-xl leading-relaxed ${
                          card.placeholder ? "text-ivory-100/45 italic" : "text-ivory-100/80"
                        }`}
                      >
                        {card.quote}
                      </blockquote>
                      <figcaption className="mt-6 border-t border-ivory-100/10 pt-4 text-sm">
                        <span className="flex items-center gap-2 font-semibold text-gold-500">
                          {card.anonymous && (
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                              <path d="M3 3l18 18" />
                              <path d="M10.5 10.5a3 3 0 0 0 4 4" />
                              <path d="M9.9 4.2A10.9 10.9 0 0 1 12 4c5 0 9 3.5 10 8a11.8 11.8 0 0 1-3.2 5.1" />
                              <path d="M6.1 6.1A11.8 11.8 0 0 0 2 12c1 4.5 5 8 10 8 1.3 0 2.5-.2 3.7-.6" />
                            </svg>
                          )}
                          {card.name}
                        </span>
                        <span className="block text-ivory-100/55">{card.role}</span>
                        {card.anonymous && (
                          <span className="mt-1 block text-xs uppercase tracking-wider text-ivory-100/40">
                            Anonymous · awaiting approved parent testimonial
                          </span>
                        )}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Gallery strip */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm tracking-wide text-gold-500">Life at Temidire</p>
              <h2 className="mt-2 font-serif text-3xl md:text-5xl">Around our campus</h2>
            </div>
            <TransitionLink href="/gallery" className="text-sm font-semibold text-gold-500 hover:text-gold-300">
              See the full gallery →
            </TransitionLink>
          </div>
        </Reveal>
        <div className="mt-10">
          <Gallery images={galleryImages.slice(0, 6)} />
        </div>
      </section>

      {/* Closing CTA — gold */}
      <section className="bg-gold-500 py-20 text-navy-950">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl">Your child&apos;s place is waiting.</h2>
            <p className="mx-auto mt-4 max-w-xl opacity-80">
              Applications for the {school.session} session are open. Apply online in five minutes, or come and see us on an ordinary school day.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <TransitionLink
                href="/admissions/apply"
                className="rounded-full bg-navy-950 px-7 py-3 font-semibold text-ivory-100 transition hover:bg-navy-800"
              >
                Start an application
              </TransitionLink>
              <a
                href={`https://wa.me/${school.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-navy-950 px-7 py-3 font-semibold transition hover:bg-navy-950 hover:text-ivory-100"
              >
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
