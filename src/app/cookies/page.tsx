import type { Metadata } from "next";
import CookiesContent from "./CookiesContent";

export const metadata: Metadata = {
  title: "Cookie Policy | JovianeX Technologies",
  description:
    "Learn how JovianeX Technologies uses cookies and telemetry identifiers to improve website performance, security, and user experience.",
  keywords: [
    "JovianeX cookie policy",
    "cookies policy",
    "website cookies",
    "privacy preferences",
    "data tracking",
  ],
  alternates: {
    canonical: "https://jovianex.com/cookies",
  },
  openGraph: {
    title: "Cookie Policy | JovianeX Technologies",
    description:
      "Understand how JovianeX Technologies uses cookies for security, analytics, and performance optimization.",
    url: "https://jovianex.com/cookies",
    siteName: "JovianeX Technologies",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CookiesPage() {
  return <CookiesContent />;
}