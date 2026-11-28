import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import ChangePassword from "@/components/account/ChangePassword";
import LogoutButton from "@/components/admin/LogoutButton";
import { getSession } from "@/lib/auth-server";
import { isStaff } from "@/lib/auth";

export const metadata: Metadata = { title: "My account" };
export const dynamic = "force-dynamic";

export default async function AccountPasswordPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/account/password");
  const home = isStaff(session.role) ? "/admin" : "/portal";

  return (
    <main className="pt-16">
      <section className="mx-auto max-w-xl px-6 pb-24 pt-20">
        <Link href={home} className="text-sm text-gold-500 hover:underline">
          ← Back to {isStaff(session.role) ? "the admin area" : "your portal"}
        </Link>
        <h1 className="mt-4 font-serif text-3xl md:text-4xl">My account</h1>
        <p className="mt-2 text-ivory-100/60">
          Signed in as {session.name} · {session.email} · {session.role.replace(/_/g, " ")}. Change your password below at any time.
        </p>
        <ChangePassword />
        <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-ivory-100/10 bg-navy-800/60 p-5">
          <p className="text-sm text-ivory-100/60">Done here?</p>
          <div className="w-32"><LogoutButton /></div>
        </div>
      </section>
    </main>
  );
}
