"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Clock,
  Gift,
  BookOpen,
  Compass,
  Users,
  ArrowRight,
  Smile,
} from "lucide-react";

export default function CareersContent() {
  const [appliedJob, setAppliedJob] = useState<string | null>(null);

  const openPositions = [
    {
      id: "ai-arch",
      title: "Senior AI Systems Architect",
      department: "Research & Development",
      location: "San Francisco, CA (Hybrid / Remote)",
      type: "Full-time",
      salary: "$220K - $280K",
    },
    {
      id: "rust-eng",
      title: "Staff Rust Engineer (Ecosystem Backplane)",
      department: "Core Engineering",
      location: "Remote (Global)",
      type: "Full-time",
      salary: "$180K - $240K",
    },
    {
      id: "sec-dir",
      title: "Director of Sovereign Infrastructure Security",
      department: "Security & Compliance",
      location: "Tokyo, Japan / Remote",
      type: "Full-time",
      salary: "$200K - $260K",
    },
    {
      id: "ux-lead",
      title: "Lead Frontend Architect & UX Specialist",
      department: "Product Design",
      location: "Remote (APAC / Europe)",
      type: "Full-time",
      salary: "$150K - $210K",
    },
  ];
  const hiringProcessSteps = [
    {
      step: "01",
      title: "Application Review",
      desc: "Our recruitment team reviews candidate experience, skills, and project background to identify alignment with available opportunities.",
    },
    {
      step: "02",
      title: "Technical Assessment",
      desc: "A practical evaluation designed to understand problem-solving skills, technical knowledge, and development capabilities.",
    },
    {
      step: "03",
      title: "Technical Discussion",
      desc: "A focused conversation with our technical team covering engineering experience, system design concepts, and project approaches.",
    },
    {
      step: "04",
      title: "Culture & Vision Discussion",
      desc: "A conversation about our values, collaboration approach, career goals, and how candidates can contribute to JovianeX Technologies.",
    },
  ];

  const benefits = [
    {
      icon: Gift,
      title: "Employee Well-Being",
      desc: "We are committed to creating a positive and supportive work environment that promotes employee well-being, work-life balance, and long-term professional success.",
    },
    {
      icon: BookOpen,
      title: "Learning & Professional Development",
      desc: "We encourage continuous learning through opportunities for skill development, knowledge sharing, technical training, and exposure to emerging technologies that help employees grow in their careers.",
    },
    {
      icon: Compass,
      title: "Flexible Work Environment",
      desc: "Our teams collaborate using modern tools and flexible work practices where appropriate, enabling productive teamwork while supporting different ways of working based on business needs.",
    },
    {
      icon: Users,
      title: "Career Growth Opportunities",
      desc: "We recognize individual contributions and provide opportunities for career advancement, leadership development, and participation in impactful technology projects that drive innovation.",
    },
  ];

  const handleApply = (title: string) => {
    setAppliedJob(title);
    setTimeout(() => {
      setAppliedJob(null);
    }, 4000);
  };

  return (
    <div className="relative isolate py-20 px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background glow */}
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
          Careers & Opportunities
        </div>
        <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white">
          Join <span className="reveal-text">JovianeX Technologies</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-navy-600 dark:text-navy-400 leading-relaxed">
          At JovianeX Technologies, we are building the next generation of
          secure, scalable, and intelligent technology solutions that support
          modern enterprises, transportation systems, logistics operations, and
          digital infrastructure.
        </p>
      </motion.div>

      {/* Application Success Toast */}
      {appliedJob && (
        <div className="fixed bottom-8 right-8 z-50 rounded-2xl bg-brand-blue p-4 shadow-xl border border-brand-blue/20 text-white flex items-center gap-3">
          <Smile className="h-5 w-5" />
          <div>
            <div className="text-sm font-bold">Application Received!</div>
            <div className="text-xs text-blue-100">
              Our team will review your profile for {appliedJob}.
            </div>
          </div>
        </div>
      )}

      {/* Culture & Philosophy */}
      <section className="grid grid-cols-1 lg:grid-cols-1 gap-12 items-center mb-24 ">
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
            Life & <span className="reveal-text">Innovation at JovianeX</span>
          </h2>
          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            At JovianeX Technologies, we foster a collaborative, inclusive, and
            innovation-driven workplace where talented professionals are
            empowered to create meaningful technology solutions. We encourage
            continuous learning, knowledge sharing, and creative problem-solving
            to help our teams grow alongside the technologies they build.
          </p>
          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            Our culture values open communication, cross-functional
            collaboration, and individual ownership. Engineers, designers, and
            business teams work together to develop secure, scalable, and
            future-ready digital platforms that address real-world business
            challenges.
          </p>
          <p className="text-sm sm:text-base text-navy-600 dark:text-navy-400 leading-relaxed">
            Whether working in the office, remotely, or in hybrid environments,
            we strive to provide a supportive workplace that promotes
            flexibility, professional development, and long-term career growth.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mb-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white text-center mb-12">
          Comprehensive{" "}
          <span className="reveal-text">Compensation & Benefits </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((ben, idx) => (
            <motion.div
              key={ben.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative glass-card-standard flex flex-col justify-between"
            >
              <div className="h-10 w-10 rounded-lg bg-brand-blue/10 dark:bg-brand-sky/10 flex items-center justify-center shrink-0 mb-6">
                <ben.icon className="h-5 w-5 text-brand-blue dark:text-brand-sky" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                  {ben.title}
                </h3>
                <p className="text-xs sm:text-sm text-navy-550 dark:text-navy-450 leading-relaxed">
                  {ben.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hiring Process */}
      <section className="mb-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white text-center mb-12">
          Our <span className="reveal-text">Hiring Process</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hiringProcessSteps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative glass-card-standard flex flex-col justify-between "
            >
              <span className="text-3xl font-bold text-brand-blue dark:text-brand-sky font-mono mb-6">
                {step.step}
              </span>
              <h3 className="text-base font-bold text-navy-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-sky transition-colors mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Active Listings */}
      <section>
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 text-center dark:text-white mb-8">
          Current <span className="reveal-text">Job Openings</span>
        </h2>
        <div className="space-y-4">
          {openPositions.map((job) => (
            <div
              key={job.id}
              className="group relative glass-card-standard flex flex-col justify-between group rounded-2xl bg-white dark:bg-navy-900 border border-navy-200 dark:border-navy-850 p-6 sm:flex-row sm:items-center sm:justify-between hover:shadow-lg transition-all"
            >
              <div className="space-y-3">
                <span className="text-xs font-semibold text-brand-blue dark:text-brand-sky uppercase tracking-wider">
                  {job.department}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-navy-900 dark:text-white mt-2">
                  {job.title}
                </h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy-500 dark:text-navy-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {job.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    {job.salary}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleApply(job.title)}
                className="mt-4 sm:mt-0 inline-flex items-center justify-center rounded-xl bg-brand-blue px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 hover:shadow-md hover:shadow-brand-blue/10 transition-all cursor-pointer"
              >
                Apply for Position
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
