import type { Metadata } from "next";
import NewsroomContent from "./NewsroomContent";


export const metadata: Metadata = {
  title:
    "JovianeX Newsroom | Latest Technology News, Press Releases & Insights",

  description:
    "Explore JovianeX Technologies news, company announcements, AI innovation updates, technology insights, partnerships, security initiatives, and official press releases.",

  keywords: [
    "JovianeX Newsroom",
    "JovianeX Press Release",
    "Technology News UAE",
    "AI Innovation Updates",
    "Enterprise Technology News",
    "Digital Transformation Insights",
    "Cloud Technology Updates",
  ],

  alternates: {
    canonical: "/newsroom",
  },


  openGraph: {
    type: "website",

    title:
      "JovianeX Newsroom | Technology Updates & Press Releases",

    description:
      "Stay updated with JovianeX Technologies announcements, AI developments, partnerships, enterprise technology updates, and digital innovation insights.",

    url:
      "https://jovianex.com/newsroom",

    images: [
      {
        url:
          "/images/og-image.webp",

        width:
          1200,

        height:
          630,

        alt:
          "JovianeX Newsroom",
      },
    ],
  },


  twitter: {
    card:
      "summary_large_image",

    title:
      "JovianeX Newsroom | Technology Updates",

    description:
      "Latest JovianeX announcements, technology updates, AI innovation news, and corporate insights.",

    images: [
      "/images/og-image.webp",
    ],
  },


  robots: {
    index: true,
    follow: true,
  },
};


export default function NewsroomPage() {
  return (
    <NewsroomContent />
  );
}