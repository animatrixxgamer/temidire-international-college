import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth-server";
import { isStaff } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  // Already signed in? Go straight to your home page instead of a second login.
  const session = await getSession();
  if (session) redirect(isStaff(session.role) ? "/admin" : "/portal");

  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
