import type { Metadata } from "next";
import "./globals.css";
import RootClient from "@/components/RootClient";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://temidiregroupofschool.com.ng").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Temidire Group of Schools — Ondo City",
    template: "%s · Temidire Group of Schools",
  },
  description:
    "Temidire Group of Schools, Oka, Ondo City: Nursery, Primary and College education. Discipline, Hardwork, Excellence — Let Your Light Shine.",
  keywords: ["Temidire", "Temidire Group of Schools", "Temidire International College", "school", "Ondo City", "Ondo State", "Nigeria", "nursery", "primary", "college"],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  applicationName: "Temidire Group of Schools",
  appleWebApp: {
    capable: true,
    title: "Temidire",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "Temidire Group of Schools — Ondo City",
    description: "Nursery, Primary and College education in Oka, Ondo City. Let Your Light Shine.",
    siteName: "Temidire Group of Schools",
    url: SITE_URL,
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/school-emblem.png",
        width: 1024,
        height: 1024,
        alt: "Temidire Group of Schools emblem — Let Your Light Shine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Temidire Group of Schools — Ondo City",
    description: "Nursery, Primary and College education in Oka, Ondo City. Let Your Light Shine.",
    images: ["/images/school-emblem.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-navy-950 font-sans text-ivory-100">
        <RootClient>{children}</RootClient>
      </body>
    </html>
  );
}
