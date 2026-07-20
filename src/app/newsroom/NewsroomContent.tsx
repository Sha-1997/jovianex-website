"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Newspaper,
  Calendar,
  ArrowRight,
  Download,
  Image,
  FileText,
} from "lucide-react";

export default function NewsroomContent() {
  const newsCategories = [
    {
      category: "Company Announcement",
      articles: [
        {
          date: "June 24, 2026",
          title:
            "JovianeX Technologies Expands Global Digital Engineering Operations",
          summary:
            "JovianeX announces the expansion of its technology services, delivering enterprise software solutions, secure platforms, and scalable digital transformation capabilities.",
          link: "#",
        },
        {
          date: "April 15, 2026",
          title:
            "JovianeX Celebrates New Milestones in Enterprise Technology Growth",
          summary:
            "The company reaches significant milestones by strengthening engineering capabilities and supporting global technology initiatives.",
          link: "#",
        },
        {
          date: "January 20, 2026",
          title: "JovianeX Launches New Corporate Technology Initiatives",
          summary:
            "JovianeX introduces strategic initiatives focused on innovation, operational excellence, and enterprise technology solutions.",
          link: "#",
        },
      ],
    },

    {
      category: "Technology Update",
      articles: [
        {
          date: "May 12, 2026",
          title:
            "JovianeX Enhances Cloud and Software Engineering Capabilities",
          summary:
            "New technology improvements strengthen application scalability, performance, and reliability through modern engineering practices.",
          link: "#",
        },
        {
          date: "March 18, 2026",
          title:
            "JovianeX Adopts Modern Development Frameworks for Enterprise Applications",
          summary:
            "The company adopts advanced development approaches to build secure, high-performance digital applications.",
          link: "#",
        },
        {
          date: "February 05, 2026",
          title: "JovianeX Introduces Advanced Software Architecture Practices",
          summary:
            "New engineering methodologies improve system reliability, maintainability, and scalability.",
          link: "#",
        },
      ],
    },

    {
      category: "AI & Innovation",
      articles: [
        {
          date: "April 28, 2026",
          title:
            "JovianeX Advances AI-Driven Solutions for Enterprise Transformation",
          summary:
            "JovianeX explores artificial intelligence technologies to create intelligent systems that improve business efficiency.",
          link: "#",
        },
        {
          date: "March 10, 2026",
          title:
            "JovianeX Research Team Explores Next-Generation Machine Learning Applications",
          summary:
            "Innovation efforts focus on machine learning, automation, and intelligent technology solutions.",
          link: "#",
        },
        {
          date: "January 12, 2026",
          title: "JovianeX Strengthens AI Innovation Strategy",
          summary:
            "The company continues investing in AI research and intelligent solutions for future digital ecosystems.",
          link: "#",
        },
      ],
    },

    {
      category: "Cloud & Infrastructure",
      articles: [
        {
          date: "June 02, 2026",
          title: "JovianeX Delivers Scalable Cloud Infrastructure Solutions",
          summary:
            "JovianeX helps enterprises build secure, scalable, and reliable cloud environments.",
          link: "#",
        },
        {
          date: "March 22, 2026",
          title:
            "JovianeX Improves Enterprise Cloud Performance with Modern Infrastructure",
          summary:
            "Enhanced infrastructure strategies enable faster deployments and optimized digital operations.",
          link: "#",
        },
        {
          date: "February 16, 2026",
          title: "JovianeX Expands Cloud-Native Engineering Capabilities",
          summary:
            "Cloud-native approaches support flexible and highly scalable enterprise applications.",
          link: "#",
        },
      ],
    },

    {
      category: "Partnership & Collaboration",
      articles: [
        {
          date: "May 25, 2026",
          title:
            "JovianeX Forms Strategic Technology Partnerships for Digital Growth",
          summary:
            "New collaborations help organizations accelerate innovation and adopt advanced technology solutions.",
          link: "#",
        },
        {
          date: "February 28, 2026",
          title:
            "JovianeX Collaborates with Industry Leaders to Build Future Solutions",
          summary:
            "Strategic partnerships strengthen technology ecosystems and enterprise innovation.",
          link: "#",
        },
        {
          date: "December 18, 2025",
          title: "JovianeX Expands Global Technology Collaboration Network",
          summary:
            "The company continues building relationships to deliver impactful digital transformation solutions.",
          link: "#",
        },
      ],
    },

    {
      category: "Security & Compliance",
      articles: [
        {
          date: "May 05, 2026",
          title: "JovianeX Strengthens Enterprise Cybersecurity Framework",
          summary:
            "Enhanced security practices improve data protection, application security, and technology resilience.",
          link: "#",
        },
        {
          date: "March 05, 2026",
          title: "JovianeX Implements Advanced Data Protection Standards",
          summary:
            "The company reinforces compliance-focused practices for secure technology development.",
          link: "#",
        },
        {
          date: "January 30, 2026",
          title:
            "JovianeX Enhances Security Practices Across Digital Platforms",
          summary:
            "Continuous improvements help protect enterprise applications, infrastructure, and business data.",
          link: "#",
        },
      ],
    },

    {
      category: "Press Release",
      articles: [
        {
          date: "April 08, 2026",
          title:
            "JovianeX Announces New Enterprise Technology Solutions Portfolio",
          summary:
            "JovianeX introduces expanded technology services designed to support digital transformation goals.",
          link: "#",
        },
        {
          date: "February 12, 2026",
          title: "JovianeX Releases Latest Digital Innovation Updates",
          summary:
            "The company shares updates on technology advancements and business solutions.",
          link: "#",
        },
        {
          date: "December 05, 2025",
          title: "JovianeX Publishes Annual Technology Innovation Report",
          summary:
            "The report highlights achievements, technology progress, and future innovation strategies.",
          link: "#",
        },
      ],
    },
  ];

  const mediaKitAssets = [
    {
      name: "JovianeX Brand Logo Guidelines (Vector SVGs)",
      size: "2.1 MB",
      icon: Image,
    },
    {
      name: "Executive Leadership Headshots & Bios",
      size: "12.4 MB",
      icon: FileText,
    },
    { name: "Corporate Identity Media Guide", size: "4.8 MB", icon: FileText },
  ];

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background decoration */}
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
          Corporate News
        </div>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          JovianeX <span className="reveal-text">Newsroom</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          Stay updated with the latest JovianeX news, company announcements,
          technology developments, strategic partnerships, compliance
          initiatives, and digital innovation updates. Explore official press
          releases, media resources, and insights from our technology ecosystem.
        </p>
      </motion.div>

      {/* News list */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        {/* Articles list */}
        <div className="lg:col-span-8 space-y-12">
          {newsCategories.map((section) => (
            <div key={section.category} className="space-y-8">
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
                {section.category}
              </h2>

              <div className="space-y-6">
                {section.articles.map((article, idx) => (
                  <div
                    key={idx}
                    className="group p-6 rounded-2xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-3 text-xs text-navy-500 mb-3">
                      <span className="font-semibold text-brand-blue dark:text-brand-sky uppercase tracking-wider">
                        {section.category}
                      </span>

                      <span>&bull;</span>

                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed mb-4">
                      {article.summary}
                    </p>

                    <a
                      href={article.link}
                      className="inline-flex items-center text-xs font-bold text-navy-700 dark:text-navy-300 group-hover:text-brand-blue dark:group-hover:text-brand-sky"
                    >
                      Read full story
                      <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Media Kit sidebar */}
        <div className="lg:col-span-4 space-y-6 lg:pl-6">
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
            Media Kit
          </h2>

          <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            Download approved corporate brand assets, logo guidelines, vector
            graphics, and leadership bios for editorial use.
          </p>

          <div className="space-y-3">
            {mediaKitAssets.map((asset, idx) => (
              <div
                key={idx}
                className="group flex items-center justify-between p-4 rounded-xl bg-white/50 dark:bg-navy-900/50 border border-navy-200 dark:border-navy-800 hover:border-brand-blue dark:hover:border-brand-sky transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-navy-50 dark:bg-navy-850 flex items-center justify-center text-navy-500">
                    <asset.icon className="h-4 w-4" />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors leading-tight">
                      {asset.name}
                    </h4>

                    <p className="text-2xs text-navy-550 mt-0.5">
                      {asset.size}
                    </p>
                  </div>
                </div>

                <Download className="h-4 w-4 text-navy-450 group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
