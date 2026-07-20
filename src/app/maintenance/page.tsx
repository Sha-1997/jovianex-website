import type { Metadata } from "next";
import MaintenanceContent from "./MaintenanceContent";


export const metadata: Metadata = {
  title:
    "System Maintenance | JovianeX Technologies",

  description:
    "JovianeX Technologies platform is temporarily undergoing scheduled infrastructure upgrades. Our systems will be available shortly.",

  keywords: [
    "JovianeX Maintenance",
    "System Upgrade",
    "Infrastructure Maintenance",
    "Technology Platform Status",
  ],

  alternates: {
    canonical: "/maintenance",
  },

  openGraph: {
    type: "website",

    title:
      "System Maintenance | JovianeX Technologies",

    description:
      "Scheduled infrastructure maintenance update from JovianeX Technologies.",

    url:
      "https://jovianex.com/maintenance",

    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "JovianeX Technologies Maintenance",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "System Maintenance | JovianeX Technologies",

    description:
      "JovianeX Technologies is performing scheduled infrastructure upgrades.",

    images: [
      "/images/og-image.webp",
    ],
  },

  robots: {
    index: false,
    follow: false,
  },
};


export default function MaintenancePage() {
  return <MaintenanceContent />;
}