import { Metadata } from "next";
import TechnologyContent from "./TechnologyContent";

export const metadata: Metadata = {
  title: "Technology Stack & Architecture | JovianeX Technologies",

  description:
    "Explore JovianeX technology stack including artificial intelligence, machine learning, cloud infrastructure, cybersecurity, DevOps, microservices, and intelligent data platforms.",

  keywords: [
    "AI technology solutions",
    "machine learning platforms",
    "cloud infrastructure",
    "zero trust cybersecurity",
    "DevOps automation",
    "microservices architecture",
    "data intelligence platform",
  ],

  alternates: {
    canonical: "https://jovianex.com/technology",
  },

  openGraph: {
    title: "Technology Stack & Architecture | JovianeX",
    description:
      "Advanced technology architecture powering secure, scalable, and intelligent enterprise platforms.",

    url: "https://jovianex.com/technology",
    siteName: "JovianeX Technologies",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Technology Stack & Architecture | JovianeX",
    description:
      "Discover the AI, cloud, cybersecurity, and infrastructure technologies powering JovianeX platforms.",
  },
};

export default function TechnologyPage() {
  return <TechnologyContent />;
}