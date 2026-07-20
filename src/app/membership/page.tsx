import type { Metadata } from "next";
import MembershipContent from "./MembershipContent";


export const metadata: Metadata = {
  title:
    "Founding Membership | Join JovianeX Technologies AI Ecosystem",

  description:
    "Become a founding member of JovianeX Technologies and gain early access to AI-powered platforms, digital solutions, priority features, and exclusive ecosystem benefits.",

  keywords: [
    "JovianeX Founding Membership",
    "AI Platform Membership UAE",
    "Technology Membership Program",
    "AI Ecosystem UAE",
    "Digital Transformation Platform",
    "Enterprise AI Solutions",
  ],

  alternates: {
    canonical: "/membership",
  },

  openGraph: {
    type: "website",

    title:
      "Founding Membership | Join JovianeX Technologies AI Ecosystem",

    description:
      "Join the JovianeX founding community and access early AI solutions, platform benefits, and exclusive technology ecosystem opportunities.",

    url:
      "https://jovianex.com/membership",

    images: [
      {
        url:
          "/images/og-image.webp",

        width:
          1200,

        height:
          630,

        alt:
          "JovianeX Founding Membership",
      },
    ],
  },


  twitter: {
    card:
      "summary_large_image",

    title:
      "Founding Membership | JovianeX Technologies",

    description:
      "Become an early member of JovianeX Technologies and unlock exclusive AI ecosystem benefits.",

    images: [
      "/images/og-image.webp",
    ],
  },


  robots: {
    index: true,
    follow: true,
  },
};


export default function MembershipPage() {
  return (
    <MembershipContent />
  );
}