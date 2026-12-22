import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to the Temidire Group of Schools admin dashboard or parent and student portal.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
