import type { Metadata } from "next";
import InvestorsContent from "./InvestorsContent";

export const metadata: Metadata = {
  title:
    "Investors & Governance | JovianeX Technologies",

  description:
    "Explore JovianeX Technologies investor relations, corporate governance, financial highlights, strategic growth initiatives, and technology investment opportunities.",

  keywords: [
    "JovianeX Investors",
    "Investor Relations UAE",
    "Technology Investment",
    "Enterprise AI Company",
    "Corporate Governance",
    "AI Infrastructure Investment",
    "Digital Transformation Company",
  ],

  alternates: {
    canonical: "/investors",
  },

  openGraph: {
    type: "website",

    title:
      "Investors & Governance | JovianeX Technologies",

    description:
      "Discover JovianeX Technologies growth strategy, governance framework, financial information, and enterprise technology vision.",

    url:
      "https://jovianex.com/investors",

    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "JovianeX Technologies Investors & Governance",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Investors & Governance | JovianeX Technologies",

    description:
      "Explore JovianeX Technologies corporate governance, financial insights, and investment opportunities.",

    images: [
      "/images/og-image.webp",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function InvestorsPage() {
  return <InvestorsContent />;
}