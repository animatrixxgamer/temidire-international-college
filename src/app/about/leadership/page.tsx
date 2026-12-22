import type { Metadata } from "next";
import { Reveal, SplitHeading } from "@/components/motion/primitives";
import { leadership } from "@/content/siteContent";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Leadership & staff",
  description: "School administration and staff directory of Temidire Group of Schools, Ondo City.",
};

export const dynamic = "force-dynamic";

type DirectoryEntry = {
  id: string;
  name: string;
  role: string;
  bio: string | null;
};

/** Titles come from /admin/staff. No invented fallback list. */
async function getStaffDirectory(): Promise<DirectoryEntry[]> {
  try {
    const profiles = await prisma.staffProfile.findMany({
      where: { user: { active: true } },
      select: {
        id: true,
        title: true,
        roleTitle: true,
        bio: true,
        user: { select: { name: true, role: true } },
        classTeacherOf: { select: { name: true } },
      },
      orderBy: { staffNo: "asc" },
    });
    return profiles.map((p) => ({
      id: p.id,
      name: p.title && !p.user.name.startsWith(p.title) ? `${p.title} ${p.user.name}` : p.user.name,
      role:
        p.roleTitle ??
        (p.classTeacherOf
          ? `Class Teacher, ${p.classTeacherOf.name}`
          : p.user.role.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())),
      bio: p.bio,
    }));
  } catch {
    return []; // DB unreachable
  }
}

/** "Dr. (Mrs.) Yetunde Dada" → "YD"; honorifics are skipped. */
function initials(name: string) {
  const parts = name.split(" ").filter((w) => w && !/^(mr|mrs|miss|ms|dr|prof)\.?$/i.test(w) && !/^\(.*\)$/.test(w));
  return (parts.length ? parts : name.split(" ")).map((w) => w[0]).slice(0, 2).join("");
}

export default async function LeadershipPage() {
  const people = await getStaffDirectory();

  return (
    <main className="pt-16">
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-20 text-center">
        <Reveal>
          <p className="text-sm tracking-wide text-gold-500">Leadership &amp; staff</p>
          <SplitHeading text="The people behind the school" className="mt-3 font-serif text-3xl md:text-5xl" />
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Reveal>
          <h2 className="font-serif text-2xl">School leadership</h2>
        </Reveal>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.07}>
              <div className="group">
                {p.photo ? (
                  <img
                    src={p.photo}
                    alt={`${p.name}, ${p.role}`}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-ivory-100/10 bg-navy-800 p-6 text-center">
                    <span className="grid h-24 w-24 place-items-center rounded-full border-2 border-gold-500 bg-navy-950 font-serif text-2xl text-gold-500" aria-hidden>
                      {initials(p.name)}
                    </span>
                    {p.role === "School Administrator" && (
                      <p className="mt-4 text-xs uppercase tracking-wider text-ivory-100/40">
                        Official photograph to be added
                      </p>
                    )}
                  </div>
                )}
                <h3 className="mt-4 font-serif text-xl">{p.name}</h3>
                <p className="text-sm text-gold-500">{p.role}</p>
                <p className="text-sm text-ivory-100/60">{p.institution}</p>
                {p.bio && <p className="mt-2 whitespace-pre-line text-sm text-ivory-100/70">{p.bio}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ivory-100 py-20 text-navy-950">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="font-serif text-3xl">Our staff &amp; class teachers</h2>
            <p className="mt-2 opacity-70">Staff profiles are added by the school administration.</p>
          </Reveal>
          {people.length > 0 ? (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {people.map((s, i) => (
                <Reveal key={s.id} delay={i * 0.05}>
                  <li className="flex items-center gap-4 rounded-xl border border-navy-950/10 bg-white/60 p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-950 font-serif text-lg text-gold-500">
                      {initials(s.name)}
                    </span>
                    <div>
                      <p className="font-semibold">{s.name}</p>
                      <p className="text-sm opacity-70">{s.role}</p>
                      {s.bio && <p className="mt-1 text-sm opacity-60">{s.bio}</p>}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="mt-6 rounded-xl border border-navy-950/10 bg-white/60 p-5 text-sm opacity-70">
              The staff directory will appear here as profiles are added by the school office.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
