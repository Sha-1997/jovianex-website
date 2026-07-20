import type { Metadata } from "next";
import ContactContent from "./ContactContent";


export const metadata: Metadata = {

  title:
    "Contact JovianeX Technologies | AI & Enterprise Technology Solutions",

  description:
    "Contact JovianeX Technologies for AI solutions, enterprise software development, digital platforms, automation services, partnerships, and technology enquiries from UAE.",


  keywords: [
    "Contact JovianeX Technologies",
    "AI Solutions UAE",
    "Enterprise Technology UAE",
    "Software Development Dubai",
    "Digital Transformation Company UAE",
    "Technology Partnership",
  ],


  alternates: {
    canonical: "/contact",
  },


  openGraph: {

    type: "website",

    title:
      "Contact JovianeX Technologies | AI & Enterprise Technology Solutions",

    description:
      "Connect with JovianeX Technologies for AI-powered platforms, enterprise solutions, partnerships, and technical enquiries.",

    url:
      "https://jovianex.com/contact",


    images: [
      {
        url:
          "/images/og-image.webp",

        width:
          1200,

        height:
          630,

        alt:
          "Contact JovianeX Technologies",
      },
    ],
  },


  twitter: {

    card:
      "summary_large_image",

    title:
      "Contact JovianeX Technologies | AI & Enterprise Technology Solutions",

    description:
      "Get in touch with JovianeX Technologies for enterprise AI and digital ecosystem solutions.",

    images: [
      "/images/og-image.webp",
    ],

  },


  robots: {
    index: true,
    follow: true,
  },

};


export default function ContactPage() {

  return (
    <ContactContent />
  );

}