import type { Metadata } from "next";
import AboutContent from "./AboutContent";


export const metadata: Metadata = {

  title:
    "About JovianeX Technologies | AI-First Digital Ecosystem Company",

  description:
    "Learn about JovianeX Technologies, a UAE-based technology company building AI-powered digital platforms, enterprise solutions, intelligent automation, and connected digital ecosystems.",

  keywords: [
    "About JovianeX Technologies",
    "UAE Technology Company",
    "AI Company Dubai",
    "Enterprise Software Solutions",
    "Artificial Intelligence UAE",
    "Digital Transformation UAE",
  ],

  alternates: {
    canonical: "/about",
  },

  openGraph: {

    type: "website",

    title:
      "About JovianeX Technologies | AI-First Digital Ecosystem Company",

    description:
      "Discover JovianeX vision, innovation journey, technology ecosystem, and enterprise solutions built from UAE.",

    url:
      "https://jovianex.com/about",

    images: [
      {
        url:
          "/images/og-image.webp",

        width:
          1200,

        height:
          630,

        alt:
          "About JovianeX Technologies",
      },
    ],
  },


  twitter: {

    card:
      "summary_large_image",

    title:
      "About JovianeX Technologies | AI-First Digital Ecosystem Company",

    description:
      "Discover JovianeX technology vision, innovation, and enterprise solutions.",

    images: [
      "/images/og-image.webp",
    ],
  },

};


export default function AboutPage() {

  return (
    <AboutContent />
  );

}