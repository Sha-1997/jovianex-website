import { Metadata } from "next";
import WhyJovianeXContent from "./WhyJovianeXContent";

export const metadata: Metadata = {
  title: "Why Choose JovianeX | Enterprise Technology Partner",

  description:
    "Discover why enterprises choose JovianeX for AI-first architecture, secure technology solutions, scalable cloud platforms, global infrastructure, and dedicated enterprise support.",

  keywords: [
    "why choose JovianeX",
    "enterprise technology partner",
    "AI-first architecture",
    "secure software solutions",
    "cloud technology partner",
    "digital transformation partner",
    "enterprise AI solutions",
  ],

  alternates: {
    canonical: "https://jovianex.com/why-jovianex",
  },

  openGraph: {
    title: "Why Corporate Leaders Choose JovianeX",
    description:
      "Explore JovianeX advantages including AI-native platforms, enterprise security, global scalability, and technology expertise.",

    url: "https://jovianex.com/why-jovianex",
    siteName: "JovianeX Technologies",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Why Choose JovianeX | Enterprise Technology Partner",
    description:
      "AI-powered, secure, and scalable technology solutions built for modern enterprises.",
  },
};

export default function WhyJovianeXPage() {
  return <WhyJovianeXContent />;
}