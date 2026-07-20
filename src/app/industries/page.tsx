import type { Metadata } from "next";
import IndustriesContent from "./IndustriesContent";

export const metadata: Metadata = {
  title:
    "Industries We Serve | AI & Enterprise Technology Solutions | JovianeX",

  description:
    "Explore industries supported by JovianeX Technologies including healthcare, finance, retail, education, hospitality, logistics, government, and enterprise sectors with AI-driven digital solutions.",

  keywords: [
    "Industries We Serve",
    "AI Solutions UAE",
    "Enterprise Technology Solutions",
    "Healthcare AI Solutions",
    "Retail Automation",
    "Smart City Technology",
    "Digital Transformation UAE",
    "Enterprise AI Platform",
  ],

  alternates: {
    canonical: "/industries",
  },

  openGraph: {
    type: "website",

    title:
      "Industries We Serve | AI & Enterprise Technology Solutions | JovianeX",

    description:
      "JovianeX delivers intelligent technology solutions across healthcare, finance, retail, education, logistics, hospitality, government, and enterprise industries.",

    url:
      "https://jovianex.com/industries",

    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "JovianeX Industries We Serve",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Industries We Serve | JovianeX Technologies",

    description:
      "AI-powered enterprise solutions designed for multiple industries including healthcare, finance, retail, logistics, and public infrastructure.",

    images: [
      "/images/og-image.webp",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function IndustriesPage() {
  return <IndustriesContent />;
}