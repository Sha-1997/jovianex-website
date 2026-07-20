import type { Metadata, Viewport } from "next";
import "./globals.css";

import { ThemeProvider } from "@/components/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";


export const metadata: Metadata = {

  metadataBase: new URL("https://jovianex.com"),

  applicationName: "JovianeX Technologies",

  title: {
    default:
      "JovianeX Technologies | AI-First Enterprise Digital Ecosystem",
    template:
      "%s | JovianeX Technologies",
  },

  description:
    "Based in the UAE, JovianeX Technologies builds intelligent digital platforms, AI solutions, logistics engines, and customized enterprise technology ecosystems.",

  keywords: [
    "JovianeX Technologies",
    "UAE AI Company",
    "Dubai Technology Startup",
    "Enterprise AI Solutions",
    "Artificial Intelligence UAE",
    "Digital Transformation UAE",
  ],

  authors: [
    {
      name: "JovianeX Technologies",
    },
  ],

  creator: "JovianeX Technologies",

  category: "Technology",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jovianex.com",
    siteName: "JovianeX Technologies",

    title:
      "JovianeX Technologies | AI-First Enterprise Digital Ecosystem",

    description:
      "Building intelligent AI-powered digital platforms and enterprise solutions from the UAE.",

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

    title:
      "JovianeX Technologies | AI-First Enterprise Digital Ecosystem",

    description:
      "AI-powered enterprise solutions and digital ecosystems.",

    images: [
      "/images/og-image.webp",
      
    ],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

};


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth"
      suppressHydrationWarning
    >

      <head>
        <JsonLd />
      </head>


      <body
        className="
          min-h-full 
          flex 
          flex-col 
          bg-slate-50 
          text-slate-900 
          dark:bg-navy-950 
          dark:text-navy-50
        "
      >

        <ThemeProvider>

          <Navbar />

          <main className="grow">
            {children}
          </main>

          <Footer />

        </ThemeProvider>

      </body>

    </html>
  );
}