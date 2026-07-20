import type { Metadata } from "next";

import HomeContent from "@/components/HomeContent";


export const metadata: Metadata = {

  title:
    "JovianeX Technologies | AI-First Enterprise Digital Ecosystem",


  description:
    "JovianeX Technologies builds AI-powered digital platforms, enterprise solutions, logistics engines, and intelligent technology ecosystems from the UAE.",


  keywords: [
    "AI Solutions UAE",
    "Enterprise AI Platform",
    "Digital Transformation UAE",
    "Artificial Intelligence Company Dubai",
    "JovianeX Technologies",
  ],


  alternates: {
    canonical: "/",
  },


  openGraph: {

    title:
      "JovianeX Technologies | AI-First Enterprise Digital Ecosystem",

    description:
      "Building intelligent AI-powered digital platforms and enterprise solutions from UAE.",

    url:
      "https://jovianex.com",

    images: [
      {
        url:
          "/images/og-image.webp",

        width:
          1200,

        height:
          630,

        alt:
          "JovianeX Technologies",
      },
    ],

  },


  twitter: {

    card:
      "summary_large_image",

    title:
      "JovianeX Technologies | AI-First Enterprise Digital Ecosystem",

    description:
      "AI-powered enterprise solutions and digital ecosystems.",

    images:[
      "/images/og-image.webp"
    ],

  },

};



export default function HomePage(){

  return <HomeContent />;

}