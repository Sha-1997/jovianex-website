import type { Metadata } from "next";
import ForbiddenContent from "./ForbiddenContent";

export const metadata: Metadata = {
  title: "403 Access Denied | JovianeX Technologies",

  description:
    "You do not have permission to access this resource. Return to JovianeX Technologies homepage or contact support for assistance.",

  keywords: [
    "403 Forbidden",
    "Access Denied",
    "JovianeX Technologies",
    "Website Security",
  ],

  alternates: {
    canonical: "/forbidden",
  },

  robots: {
    index: false,
    follow: false,
  },

  openGraph: {
    type: "website",

    title: "403 Access Denied | JovianeX Technologies",

    description:
      "Access to this resource is restricted. Visit JovianeX Technologies homepage for more information.",

    url: "https://jovianex.com/forbidden",

    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "JovianeX Technologies",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "403 Access Denied | JovianeX Technologies",

    description:
      "Restricted resource access page for JovianeX Technologies.",

    images: [
      "/images/og-image.webp",
    ],
  },
};

export default function ForbiddenPage() {
  return <ForbiddenContent />;
}