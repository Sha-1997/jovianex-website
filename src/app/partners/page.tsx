import type { Metadata } from "next";
import PartnersContent from "./PartnersContent";

export const metadata: Metadata = {
  title: "Technology Partnerships | Strategic Alliances | JovianeX",
  description:
    "Partner with JovianeX to build secure technology ecosystems through strategic alliances, API integrations, cloud solutions, and enterprise digital partnerships.",

  keywords: [
    "JovianeX partnerships",
    "technology partnerships",
    "strategic alliances",
    "enterprise technology partner",
    "API integration partners",
    "cloud technology partnerships",
    "digital transformation partnerships",
  ],

  openGraph: {
    title: "Strategic Technology Partnerships | JovianeX",
    description:
      "Explore partnership opportunities with JovianeX through technology collaboration, enterprise integrations, and scalable digital solutions.",
    url: "https://jovianex.com/partners",
    siteName: "JovianeX Technologies",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Strategic Technology Partnerships | JovianeX",
    description:
      "Collaborate with JovianeX to create secure, scalable, and innovative technology solutions.",
  },

  alternates: {
    canonical: "https://jovianex.com/partners",
  },
};

export default function PartnersPage() {
  return <PartnersContent />;
}