import type { Metadata } from "next";
import SecurityContent from "./SecurityContent";

export const metadata: Metadata = {
  title: "Security Policy | Cybersecurity & Data Protection | JovianeX",

  description:
    "Explore JovianeX Technologies security policy, including cybersecurity practices, compliance standards, infrastructure protection, vulnerability management, and enterprise data security measures.",

  keywords: [
    "JovianeX security policy",
    "cybersecurity",
    "enterprise security",
    "data protection",
    "cloud security",
    "ISO 27001 security",
    "SOC 2 compliance",
    "vulnerability management",
    "secure digital platforms",
  ],

  openGraph: {
    title: "Security Policy | JovianeX Technologies",
    description:
      "Learn how JovianeX protects enterprise platforms through cybersecurity frameworks, secure infrastructure, compliance practices, and continuous security monitoring.",
    url: "https://jovianex.com/security",
    siteName: "JovianeX Technologies",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Security Policy | JovianeX Technologies",
    description:
      "JovianeX cybersecurity standards, compliance approach, and enterprise data protection practices.",
  },

  alternates: {
    canonical: "https://jovianex.com/security",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function SecurityPage() {
  return <SecurityContent />;
}