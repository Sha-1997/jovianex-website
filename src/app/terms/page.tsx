import { Metadata } from "next";
import TermsContent from "./TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service | JovianeX Technologies",

  description:
    "Review JovianeX Technologies Terms of Service covering website usage, enterprise platform access, API services, cloud ecosystem usage, and client responsibilities.",

  keywords: [
    "JovianeX terms of service",
    "technology service agreement",
    "enterprise software terms",
    "API usage policy",
    "cloud platform terms",
  ],

  alternates: {
    canonical: "https://jovianex.com/terms",
  },

  openGraph: {
    title: "Terms of Service | JovianeX Technologies",
    description:
      "Understand the terms governing access and usage of JovianeX websites, APIs, and digital technology platforms.",
    url: "https://jovianex.com/terms",
    siteName: "JovianeX Technologies",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | JovianeX Technologies",
    description:
      "Terms and conditions for using JovianeX enterprise technology platforms and services.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return <TermsContent />;
}