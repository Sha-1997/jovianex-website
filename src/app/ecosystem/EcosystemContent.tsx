import type { Metadata } from "next";
import EcosystemContent from "./EcosystemContent";


export const metadata: Metadata = {
  title:
    "Intelligent Ecosystem | AI Platforms & Enterprise Solutions | JovianeX Technologies",

  description:
    "Explore JovianeX Technologies intelligent ecosystem including AI-powered platforms, logistics solutions, recruitment technology, CRM systems, enterprise AI, and digital transformation solutions.",


  keywords: [
    "JovianeX Ecosystem",
    "AI Platforms UAE",
    "Enterprise AI Solutions",
    "AI Logistics Platform",
    "AI Recruitment Platform",
    "Digital Transformation UAE",
    "Intelligent Business Ecosystem",
  ],


  alternates: {
    canonical: "/ecosystem",
  },


  openGraph: {
    type: "website",

    title:
      "Intelligent Ecosystem | AI Platforms & Enterprise Solutions | JovianeX Technologies",

    description:
      "Discover JovianeX intelligent technology ecosystem powered by AI, automation, enterprise platforms, and connected digital solutions.",

    url:
      "https://jovianex.com/ecosystem",


    images: [
      {
        url:
          "/images/og-image.webp",

        width:
          1200,

        height:
          630,

        alt:
          "JovianeX Intelligent Ecosystem",
      },
    ],
  },


  twitter: {
    card:
      "summary_large_image",

    title:
      "Intelligent Ecosystem | AI Platforms & Enterprise Solutions | JovianeX Technologies",

    description:
      "Explore JovianeX AI-powered platforms and enterprise technology ecosystem.",

    images: [
      "/images/og-image.webp",
    ],
  },


  robots: {
    index: true,
    follow: true,
  },
};


export default function EcosystemPage() {
  return (
    <EcosystemContent />
  );
}