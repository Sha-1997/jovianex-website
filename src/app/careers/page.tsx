import type { Metadata } from "next";
import CareersContent from "./CareersContent";


export const metadata: Metadata = {

  title:
    "Careers at JovianeX Technologies | Join Our Technology Team",

  description:
    "Explore career opportunities at JovianeX Technologies. Join our team building AI-powered platforms, enterprise software solutions, intelligent automation, and next-generation digital ecosystems.",


  keywords: [
    "JovianeX Careers",
    "Technology Jobs UAE",
    "AI Jobs Dubai",
    "Software Engineering Careers",
    "Enterprise Technology Jobs",
    "AI Company Careers",
  ],


  alternates: {
    canonical: "/careers",
  },


  openGraph: {

    type: "website",

    title:
      "Careers at JovianeX Technologies | Join Our Technology Team",

    description:
      "Discover opportunities to work with JovianeX Technologies on AI, software engineering, digital platforms, and enterprise solutions.",

    url:
      "https://jovianex.com/careers",

    images: [
      {
        url:
          "/images/og-image.webp",

        width:
          1200,

        height:
          630,

        alt:
          "JovianeX Technologies Careers",
      },
    ],

  },


  twitter: {

    card:
      "summary_large_image",

    title:
      "Careers at JovianeX Technologies | Join Our Technology Team",

    description:
      "Build the future of AI-powered digital ecosystems with JovianeX Technologies.",

    images: [
      "/images/og-image.webp",
    ],

  },


  robots: {
    index: true,
    follow: true,
  },

};


export default function CareersPage() {

  return (
    <CareersContent />
  );

}