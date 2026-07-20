"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Award,
  Lightbulb,
  Users,
  Leaf,
  ShieldAlert,
} from "lucide-react";
import VisionMission from "@/components/sections/VisionMission";
export default function AboutContent() {
  const [activeMilestone, setActiveMilestone] = useState(3);

  const milestones = [
    {
      year: "2020",
      title: "Foundation & Inception",
      subhead: "",
      detail:
        "JovianeX was founded with the core goal to solve fragmented enterprise systems. We designed our first relational master profile database, laying the groundwork for a unified digital intelligence standard.",
      stat: "1 Master Database",
      metric: "Zero database duplication",
    },
    {
      year: "2022",
      title: "Logistics Mesh Rollout",
      subhead: "",
      detail:
        "Launched our AI-first logistics routing engine, connecting merchant fleets and regional carriers dynamically to automate transport routes and billing operations.",
      stat: "100K+ Couriers Enabled",
      metric: "18% average shipping savings",
    },
    {
      year: "2024",
      title: "Unified Ecosystem Launch",
      subhead: "",
      detail:
        "Integrated Food Delivery, CRM, and Talent Acquisition onto a singular, secure data backplane. All apps share authentication and OIDC registries.",
      stat: "10M+ Daily Invocations",
      metric: "Seamless cross-platform workflows",
    },
    {
      year: "2026",
      title: "2026 — Sovereign Edge Computing",
      subhead: "Building Secure, Data-Sovereign Cloud Infrastructure",
      detail:
        "JovianeX Technologies advanced its cloud capabilities by deploying sovereign edge computing environments designed to support localized data processing, regional compliance requirements, and enhanced enterprise data control.",
      stat: "12+ Sovereign Regions",
      metric: "SOC2 & ISO 27001 Certified",
    },
  ];

  const coreValues = [
    {
      icon: Award,
      title: "Unyielding Integrity",
      description:
        "JovianeX Technologies operates with transparency, precision, and a commitment to responsible technology development. We design secure digital platforms that prioritize user privacy, data protection, and reliable information management.",
    },
    {
      icon: Lightbulb,
      title: "AI-First Innovation",
      description:
        "We develop modern digital architectures with intelligence at the core. By integrating advanced technologies into our platforms, we create scalable solutions that improve automation, efficiency, and business decision-making.",
    },
    {
      icon: Users,
      title: "Connected Ecosystems",
      description:
        "Our solutions are designed as connected digital ecosystems that enable seamless collaboration between platforms and services. Through integrated technology frameworks, organizations can optimize workflows, improve operational efficiency, and unlock greater business value.",
    },
  ];

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 h-87.5 w-87.5 rounded-full bg-blue-400/5 dark:bg-brand-blue/5 blur-[80px] pointer-events-none" />

      {/* Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-24"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
          <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
          Corporate Profile
        </div>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          About <span className="reveal-text">JovianeX Technologies</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          JovianeX Technologies is building a unified digital intelligence
          standard for modern enterprises. We develop scalable technology
          platforms that power commerce, transportation, and enterprise
          workflows through intelligent software, advanced automation, and
          connected digital ecosystems.
        </p>
      </motion.div>

      {/* Company Story */}
      <section className="grid grid-cols-1 lg:grid-cols-1 gap-12 items-center mb-20 ">
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Our <span className="reveal-text">Story & Legacy</span>
          </h2>
          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            Founded with the vision of simplifying fragmented technology
            environments, JovianeX Technologies has evolved into a
            technology-driven organization focused on building intelligent,
            scalable, and secure digital platforms.
          </p>
          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            We recognized that modern businesses often operate across
            disconnected systems, isolated data sources, and complex workflows.
            To address these challenges, we developed a unified digital
            foundation that enables seamless integration, improved operational
            efficiency, and smarter decision-making.
          </p>
          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            Today, JovianeX delivers next-generation software solutions,
            intelligent automation capabilities, predictive analytics, and
            enterprise-grade platforms that help organizations optimize
            processes, enhance connectivity, and accelerate digital
            transformation.
          </p>
        </div>
      </section>

      <VisionMission />

      {/* Interactive Milestones Timeline */}
      <section className="mb-20 scroll-mt-28">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-x-2 rounded-full px-3.5 py-1 uppercase text-xs font-semibold leading-6 text-brand-blue dark:text-brand-sky bg-brand-blue/5 border border-brand-blue/10 mb-8 dark:bg-brand-sky/5 dark:border-brand-sky/10">
            <span className="h-2.5 w-2.5 rounded-full bg-current shrink-0"></span>
            Our Journey
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
            Ecosystem <span className="reveal-text">Innovation Milestones</span>
          </h2>
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-navy-200 dark:border-navy-800 bg-white/50 dark:bg-navy-900/40">
          {/* Horizontal Year Selector */}
          <div className="relative flex justify-between items-center max-w-xl mx-auto mb-12">
            {/* Background line */}
            <div className="absolute left-0 right-0 h-0.5 bg-navy-200 dark:bg-navy-800 z-0" />
            {/* Active animated line */}
            <div
              className="absolute left-0 h-0.5 bg-brand-blue dark:bg-brand-sky z-0 transition-all duration-300"
              style={{
                width: `${(activeMilestone / (milestones.length - 1)) * 100}%`,
              }}
            />

            {milestones.map((milestone, idx) => (
              <button
                key={milestone.year}
                onClick={() => setActiveMilestone(idx)}
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold font-mono transition-all duration-205 cursor-pointer ${
                  activeMilestone === idx
                    ? "bg-brand-blue border-brand-blue text-white dark:bg-brand-sky dark:border-brand-sky dark:text-navy-950 shadow-md shadow-brand-blue/20"
                    : "bg-white border-navy-200 text-navy-500 dark:bg-navy-900 dark:border-navy-800 dark:text-navy-400 hover:border-brand-blue dark:hover:border-brand-sky"
                }`}
              >
                {milestone.year}
              </button>
            ))}
          </div>

          {/* Active Milestone Card */}
          <motion.div
            key={activeMilestone}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-12 space-y-4">
              <span className="text-2xs font-bold uppercase tracking-wider text-brand-blue dark:text-brand-sky">
                {milestones[activeMilestone].title}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-navy-900 dark:text-white mt-6">
                {milestones[activeMilestone].subhead}
              </h3>
              <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
                {milestones[activeMilestone].detail}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mb-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white text-center mb-12">
          Our <span className="reveal-text">Operational Pillars</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative glass-card-standard flex flex-col justify-between"
            >
              <val.icon className="h-6 w-6 text-brand-blue dark:text-brand-sky mb-6" />
              <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                {val.title}
              </h3>
              <p className="text-xs sm:text-sm text-navy-500 dark:text-navy-400 leading-relaxed">
                {val.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership & Cultural Philosophy */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        <div className="glass-card rounded-2xl p-8 border border-navy-200 dark:border-navy-800">
          <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-4">
            <span className="reveal-text">Innovation Culture</span>
          </h3>

          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed mb-4">
            At JovianeX Technologies, we encourage a culture of innovation,
            collaboration, and continuous learning. Our engineering teams
            explore emerging technologies and develop scalable solutions that
            address complex business challenges.
          </p>

          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed mb-4">
            By focusing on strong technical foundations, modern architectures,
            and research-driven development, we create future-ready digital
            platforms that adapt to evolving technology landscapes.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8 border border-navy-200 dark:border-navy-800">
          <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-4">
            <span className="reveal-text">Leadership Philosophy</span>
          </h3>

          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed mb-4">
            Leadership at JovianeX Technologies is guided by innovation,
            responsibility, and a commitment to building reliable digital
            solutions. We believe technology should create meaningful value
            while supporting trust, security, and long-term growth.
          </p>

          <p className="text-sm text-navy-600 dark:text-navy-400 leading-relaxed mb-4">
            Our approach combines strategic vision, engineering excellence, and
            collaborative decision-making to deliver secure, scalable, and
            enterprise-ready technology platforms.
          </p>
        </div>
      </section>

      {/* Corporate Responsibility */}
      <section className="glass-card rounded-3xl p-8 sm:p-12 border border-navy-200 dark:border-navy-800 bg-navy-50/10 dark:bg-navy-900/5">
        <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-8 text-center">
          Corporate & <span className="reveal-text">Environmental Stewardship</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <Leaf className="h-6 w-6 text-brand-blue dark:text-brand-sky shrink-0" />

            <div>
              <h4 className="font-bold text-navy-900 dark:text-white mb-2">
                Sustainable Technology Practices
              </h4>

              <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
                We are committed to developing efficient and responsible
                technology solutions by considering resource optimization,
                scalable infrastructure, and sustainable digital practices
                across our platforms.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <ShieldAlert className="h-6 w-6 text-brand-blue dark:text-brand-sky shrink-0" />

            <div>
              <h4 className="font-bold text-navy-900 dark:text-white mb-2">
                Responsible AI & Technology Governance
              </h4>

              <p className="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
                Our approach to intelligent technology focuses on transparency,
                security, privacy, and responsible development practices to
                create trusted AI-enabled solutions for modern enterprises.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
