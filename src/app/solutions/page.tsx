import type { Metadata } from "next";
import SolutionsContent from "./SolutionsContent";

export const metadata: Metadata = {
  title: "Enterprise Technology Solutions | AI, Cloud & Software Development | JovianeX",

  description:
    "Explore JovianeX enterprise technology solutions including AI development, software engineering, cloud infrastructure, mobile applications, digital transformation, API integrations, and technology consulting services.",

  keywords: [
    "JovianeX solutions",
    "enterprise software development",
    "AI solutions",
    "machine learning solutions",
    "cloud infrastructure services",
    "mobile application development",
    "web application development",
    "digital transformation services",
    "API integration solutions",
    "technology consulting",
  ],

  openGraph: {
    title: "Enterprise Technology Solutions | JovianeX Technologies",
    description:
      "Build scalable digital ecosystems with JovianeX through AI solutions, enterprise software development, cloud platforms, integrations, and technology consulting.",
    url: "https://jovianex.com/solutions",
    siteName: "JovianeX Technologies",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Enterprise Technology Solutions | JovianeX",
    description:
      "Discover JovianeX solutions for AI, cloud, software engineering, digital transformation, and enterprise technology modernization.",
  },

  alternates: {
    canonical: "https://jovianex.com/solutions",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}