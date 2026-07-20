import React from "react";
import dynamic from "next/dynamic";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Highlights from "@/components/sections/Highlights";
import VisionMission from "@/components/sections/VisionMission";
import CoreValues from "@/components/sections/CoreValues";
import Ecosystem from "@/components/sections/Ecosystem";
import Solutions from "@/components/sections/Solutions";

// Lazy load below-the-fold sections
const Industries = dynamic(
  () => import("@/components/sections/Industries")
);

const TechStack = dynamic(
  () => import("@/components/sections/TechStack")
);

const WhyChoose = dynamic(
  () => import("@/components/sections/WhyChoose")
);

const Careers = dynamic(
  () => import("@/components/sections/Careers")
);

const Contact = dynamic(
  () => import("@/components/sections/Contact")
);


export default function HomeContent() {
  return (
    <div className="relative isolate overflow-hidden min-h-screen">

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-slate-50 dark:bg-navy-950"
      >

        <div
          className="
          absolute 
          top-0 
          left-1/4 
          h-125 
          w-125 
          rounded-full 
          bg-blue-400/10 
          dark:bg-brand-blue/10 
          blur-[100px]"
        />

        <div
          className="
          absolute 
          top-150 
          right-1/4 
          h-125 
          w-125 
          rounded-full 
          bg-indigo-400/10 
          dark:bg-brand-indigo/10 
          blur-[120px]"
        />


        <div
          className="
          absolute 
          inset-0 
          bg-cover 
          bg-center 
          opacity-[0.03] 
          dark:opacity-[0.07] 
          mix-blend-overlay"
          style={{
            backgroundImage:
              "url('/images/hero_mesh.webp')",
          }}
        />

      </div>


      {/* Above Fold */}
      <section id="home" className="scroll-mt-20">
        <Hero />
      </section>


      <section id="about" className="scroll-mt-20">
        <About />
      </section>


      <Highlights />

      <VisionMission />

      <CoreValues />


      <section
        id="ecosystem"
        className="scroll-mt-20"
      >
        <Ecosystem />
      </section>


      <section
        id="solutions"
        className="scroll-mt-20"
      >
        <Solutions />
      </section>


      {/* Lazy Loaded */}
      <Industries />

      <TechStack />

      <WhyChoose />


      <section
        id="careers"
        className="scroll-mt-20"
      >
        <Careers />
      </section>


      <section
        id="contact"
        className="scroll-mt-20"
      >
        <Contact />
      </section>

    </div>
  );
}