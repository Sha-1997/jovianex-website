"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Settings,
  Cloud,
  Network,
  HelpCircle,
  Workflow,
  Cpu,
  Layers,
  ArrowRight,
  Smartphone,
  Globe,
  
} from "lucide-react";
import Link from "next/link";

export default function Solutionscontent() {
  const solutionsList = [
    {
      id: "ai-ml-development",
      icon: Cpu,
      title: "AI & Intelligent Solutions",
      description:
        "Delivering intelligent technology solutions that help businesses automate processes, improve decision-making, and enhance operational efficiency through advanced digital capabilities.",
      link: "",
    },
    {
      id: "software-engineering",
      icon: Terminal,
      title: "Enterprise Software Development",
      description:
        "Building secure, scalable software platforms and enterprise applications that support complex business operations and long-term growth.",
      link:"/contact",
    },
        {
      id: "mobile-development",
      icon: Smartphone,
      title: "Mobile Application Development",
      description:
        "Creating responsive mobile experiences for iOS and Android with seamless functionality, user-friendly interfaces, and business-focused solutions.",
      link:"/contact",
    },
        {
      id: "web-development",
      icon: Globe,
      title: "Web Application Development",
      description:
        "Developing secure, scalable web platforms and modern digital experiences that help businesses improve customer engagement and operational performance",
      link:"/contact",
    },

    {
      id: "cloud-devops",
      icon: Cloud,
      title: "Cloud & Infrastructure Solutions",
      description:
        "Designing secure and scalable cloud environments that improve reliability, performance, and business continuity..",
      link:"/contact",
    },
    {
      id: "digital-transformation",
      icon: Workflow,
      title: "Digital Transformation",
      description:
        "Helping organizations modernize legacy processes through digital solutions, workflow optimization, and technology-driven improvements.",

      link:"/contact",
    },
    {
      id: "api-integrations",
      icon: Network,
      title: "Enterprise Integration Solutions",
      description:
        "Seamlessly connect business applications, platforms, and data systems through secure APIs, middleware solutions, and scalable integration frameworks that improve operational efficiency and digital connectivity.",
      link:"/contact",
    },
    {
      id: "strategic-technology",
      icon: HelpCircle,
      title: "Technology Strategy & Consulting",
      description:
        "Enable smarter technology decisions with expert consulting, digital transformation strategies, architecture planning, and scalable solutions aligned with long-term business objectives.",
      link:"/contact",
    },
  ];

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Ambient background decoration */}
      <div className="absolute top-0 right-1/4 h-87.5 w-87.5 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
          <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
          Professional services
        </div>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Enterprise <span className="reveal-text">Solutions</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          We deliver state-of-the-art engineering and technology advisory
          solutions that help global enterprises integrate predictive workflows,
          optimize operations, and build scalable digital ecosystems for
          long-term growth.
        </p>
      </motion.div>

      {/* Solutions Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
         {solutionsList.map((sol,idx) => (
          <motion.div
                      key={sol.title}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className=" group relative glass-card-standard flex flex-col justify-between bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 rounded-2xl p-6 hover:shadow-lg transition-all"
                    >
          
            <div className="h-12 w-12 rounded-xl bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center mb-4">
              <sol.icon className="h-6 w-6 text-brand-blue dark:text-brand-sky" />
            </div>
            <h3 className="text-sm font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
              {sol.title}
            </h3>
            <p className="text-2xs sm:text-xs text-navy-600 dark:text-navy-450 leading-relaxed ">
              {sol.description}
            </p>
            <Link
              href={sol.link}
              className="mt-4 inline-flex items-center text-xs font-semibold text-navy-600 dark:text-navy-450 leading-relaxed hover:text-brand-blue dark:hover:text-brand-sky transition-colors"
            >
              Request a Consultation{" "}
              <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          

          </motion.div>
        ))}
      </section>

      {/* Case Study Summary */}
      <section className="glass-card-standard rounded-3xl p-8 sm:p-12 border border-navy-200 dark:border-navy-800 bg-navy-50/10 dark:bg-navy-900/5">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
            <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
            Transformation Highlight
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            AI-Powered Global Logistics Transformation
          </h2>
          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            Integrated a custom AI Logistics Engine with legacy ERP systems to
            unify operations across 1,200+ shipping centers, reducing freight
            transit costs by 18% while enabling real-time, ISO-compliant
            logistics intelligence.
          </p>
        </div>
      </section>
    </div>
  );
}
