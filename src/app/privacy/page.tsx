import type { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Data Protection & Security | JovianeX",

  description:
    "Read JovianeX Technologies privacy policy to understand how we protect, process, and secure enterprise data across our digital platforms and technology ecosystems.",

  keywords: [
    "JovianeX privacy policy",
    "data protection",
    "enterprise data security",
    "GDPR compliance",
    "CCPA compliance",
    "APPI compliance",
    "cybersecurity policy",
    "technology privacy",
  ],

  openGraph: {
    title: "Privacy Policy | JovianeX Technologies",
    description:
      "Learn how JovianeX protects client information, manages data security, and maintains privacy across intelligent digital ecosystems.",
    url: "https://jovianex.com/privacy",
    siteName: "JovianeX Technologies",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | JovianeX Technologies",
    description:
      "JovianeX privacy practices, data protection standards, and enterprise security commitments.",
  },

  alternates: {
    canonical: "https://jovianex.com/privacy",
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}